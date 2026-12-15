
/* Guided reveal: [data-rv] elements appear one after another, in reading order, as they scroll
   into view. Each element holds the next one back for a time scaled to how much it says
   (words and list items). Fast scrolling shortens the holds so nobody waits. */
window.bReveal = function (root) {
  root = root || document;
  var els = Array.prototype.slice.call(root.querySelectorAll('[data-rv]'));
  if (!els.length) return;
  var RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (RM || !('IntersectionObserver' in window)) { els.forEach(function (e) { e.classList.add('rv-in'); }); return; }
  document.documentElement.classList.add('rv-on');

  // Scroll velocity, smoothed, in px per ms; decays when the visitor stops.
  var v = 0, lastY = window.scrollY, lastT = performance.now();
  window.addEventListener('scroll', function () {
    var t = performance.now(), dt = Math.max(16, t - lastT), inst = Math.abs(window.scrollY - lastY) / dt;
    v = v * 0.6 + inst * 0.4; lastY = window.scrollY; lastT = t;
  }, { passive: true });
  function speed() { return v * Math.exp(-(performance.now() - lastT) / 260); }
  function pace() { var s = speed(); return s > 2.2 ? 0.18 : s > 1.1 ? 0.4 : s > 0.5 ? 0.7 : 1; }

  function info(el) {
    var words = (el.textContent || '').trim().split(/\s+/).filter(Boolean).length;
    var items = el.querySelectorAll('li').length;
    var line = el.getAttribute('data-rv') === 'line';
    return {
      hold: line ? 260 : Math.min(950, 160 + words * 13 + items * 70),
      dur: line ? 1100 : Math.min(1050, 640 + words * 5)
    };
  }

  // One queue per group, in DOM order.
  var groups = new Map();
  els.forEach(function (el) {
    var g = el.closest('[data-rv-group]') || root;
    if (!groups.has(g)) groups.set(g, { q: [], i: 0, next: 0, timer: null });
    groups.get(g).q.push(el);
    el._rvReady = false;
  });

  function pump(G) {
    clearTimeout(G.timer);
    var now = performance.now();
    while (G.i < G.q.length && G.q[G.i]._rvReady) {
      if (now < G.next) { G.timer = setTimeout(function () { pump(G); }, G.next - now + 4); return; }
      var el = G.q[G.i], m = info(el), f = el._rvPast ? 0 : pace();
      el.style.setProperty('--rv-d', Math.round(m.dur * Math.max(f, 0.45)) + 'ms');
      el.classList.add('rv-in');
      G.next = now + m.hold * f;
      G.i++;
    }
  }

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      var el = e.target;
      var above = e.boundingClientRect.bottom < 0;
      if (e.isIntersecting || above) {
        el._rvReady = true; el._rvPast = above; io.unobserve(el);
        groups.forEach(function (G) { if (G.q.indexOf(el) > -1) pump(G); });
      }
    });
  }, { rootMargin: '0px 0px -12% 0px', threshold: 0 });
  els.forEach(function (el) { io.observe(el); });
};

/* Timeline: bars draw in once and a counter runs to go-live. The whole chart then runs to the
   page edge (weeks keep going). The marker follows the pointer, jumps to a stage's start when its
   name is hovered, and as the visitor keeps scrolling it moves past go-live and counts the days live. */
window.bInit = function (root) {
  if (window.bReveal) { try { window.bReveal(root); } catch (_) {} }
  if (window.bSDE) { try { window.bSDE(root); } catch (_) {} }
  if (window.bGleams) { try { window.bGleams(root); } catch (_) {} }
  if (window.bNav) { try { window.bNav(root); } catch (_) {} }
  if (window.bMap) { try { window.bMap(root); } catch (_) {} }
  if (window.bFit) { try { window.bFit(root); } catch (_) {} }
  var g = (root || document).querySelector('#bGantt'); if (!g || g.dataset.done) return; g.dataset.done = '1';
  var day = g.querySelector('#bGDay'), grid = g.querySelector('.b-g-grid'), weeks = g.querySelector('.b-g-weeks');
  var rows = Array.prototype.slice.call(g.querySelectorAll('.b-g-row')), live = g.querySelector('.b-g-row--live');
  var RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches, END = 22, BASE = 28, DV = 28;
  var TL = 0, TW = 0, K = 0.075, cur = END, target = END, raf = null, ready = false, hover = false, scrollDay = END;
  var names = rows.map(function (r) { return (r.querySelector('.bk-card-title') || {}).textContent || ''; });

  function layout() {
    g.style.marginRight = ''; g.style.removeProperty('--rg');
    var gr = g.getBoundingClientRect(), rg = Math.max(0, window.innerWidth - gr.right);
    var tr = rows[0].querySelector('.b-g-track').getBoundingClientRect(), w0 = tr.width;
    g.style.marginRight = (-rg) + 'px'; g.style.setProperty('--rg', rg + 'px');
    var wk = Math.max(64, Math.min(130, w0 / 6));
    DV = 7 * (w0 + rg) / wk;
    g.style.setProperty('--days', DV.toFixed(3)); g.style.setProperty('--wk', wk + 'px');
    live.style.setProperty('--e', DV.toFixed(3)); live.setAttribute('data-e', DV.toFixed(3));
    var n = Math.ceil(DV / 7), html = '<span></span>';
    for (var i = 1; i <= n; i++) html += '<span' + (i > 4 ? ' class="b-g-more" style="opacity:' + Math.max(.22, .7 - (i - 5) * .15).toFixed(2) + '"' : '') + '>Week ' + i + '</span>';
    weeks.innerHTML = html; weeks.style.setProperty('--n', n);
    var grb = grid.getBoundingClientRect(), trb = rows[0].querySelector('.b-g-track').getBoundingClientRect();
    TL = trb.left - grb.left; TW = trb.width;
    setP(cur);
  }
  function setP(d) { g.style.setProperty('--p', (d / DV).toFixed(5)); if (TW) g.style.setProperty('--px', (TL + d / DV * TW).toFixed(2) + 'px'); }
  function label(d, i) {
    var n = Math.max(1, Math.ceil(d));
    if (d >= END) return 'Day ' + n + ' · Live' + (n - END > 0 ? ' for ' + (n - END) + (n - END === 1 ? ' day' : ' days') : '');
    return 'Day ' + n + (i > -1 ? ' · ' + names[i] : '');
  }
  function stageAt(d) { for (var i = 0; i < rows.length; i++) { var s = +rows[i].getAttribute('data-s'), e = +rows[i].getAttribute('data-e'); if (d >= s && d < Math.max(e, s + 1)) return i; } return -1; }
  function mark(i) { rows.forEach(function (r, k) { r.classList.toggle('is-on', k === i); }); g.classList.toggle('is-hover', i > -1 && hover); }
  function loop() {
    cur += (target - cur) * (RM ? 1 : K);
    if (Math.abs(target - cur) < 0.002) cur = target;
    setP(cur); raf = cur !== target ? requestAnimationFrame(loop) : null;
  }
  function go(d, k) { K = k || 0.075; target = d; if (!raf) raf = requestAnimationFrame(loop); }
  function rest() { hover = false; mark(-1); g.classList.remove('is-hover'); onScroll(); }
  function fin() { g.classList.add('is-run', 'is-done'); cur = END; setP(END); ready = true; onScroll(); }
  function run() {
    if (RM) { fin(); return; }
    g.classList.add('is-run'); var t0 = null, D = 3400;
    function f(t) { if (!t0) t0 = t; var k = Math.min(1, (t - t0) / D), e = 1 - Math.pow(1 - k, 3), d = e * END;
      setP(d); day.textContent = 'Day ' + Math.round(d); if (k < 1) requestAnimationFrame(f); else fin(); }
    requestAnimationFrame(f);
  }
  var STOPS = [0, 2, 21, 22];
  function onScroll() {
    if (!ready) return;
    var r = g.getBoundingClientRect(), vh = window.innerHeight;
    var k = Math.max(0, Math.min(1, (vh * 0.62 - r.top) / (r.height + vh * 0.1)));
    var i, d;
    if (k < 0.72) { i = Math.min(3, Math.floor(k / 0.72 * 4)); d = STOPS[i]; }
    else { i = 3; d = END + (k - 0.72) / 0.28 * (DV - 1.5 - END); }
    scrollDay = d;
    if (!hover) {
      go(d); rows.forEach(function (rw, n) { rw.classList.toggle('is-on', n === i); });
      g.classList.toggle('is-step', k > 0.02 && k < 0.999);
      day.textContent = i < 3 ? 'Day ' + Math.max(1, Math.ceil(d + 0.02)) + ' · ' + names[i] : label(d + 0.02, -1);
    }
  }
  window.addEventListener('pointermove', function (e) {
    if (!ready || e.pointerType === 'touch') return;
    var gb = grid.getBoundingClientRect();
    if (e.clientY < gb.top || e.clientY > gb.bottom) { if (hover) rest(); return; }
    var lab = e.target.closest && e.target.closest('.b-g-lab');
    hover = true;
    if (lab) {
      var i = rows.indexOf(lab.closest('.b-g-row')), s = +rows[i].getAttribute('data-s');
      go(s, 0.14); mark(i); day.textContent = 'Day ' + Math.max(1, Math.ceil(s + 0.02)) + ' · ' + names[i];
      return;
    }
    var tr = rows[0].querySelector('.b-g-track').getBoundingClientRect();
    var d = Math.max(0, Math.min(DV - 0.5, (e.clientX - tr.left) / tr.width * DV));
    go(d); var i2 = stageAt(d); mark(i2); day.textContent = label(d, i2);
  });
  document.addEventListener('pointerleave', function () { if (ready && hover) rest(); });
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', function () { layout(); onScroll(); });
  layout();
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { io.disconnect(); setTimeout(run, 250); } }); }, { threshold: .35 });
    io.observe(g);
  } else run();
};

/* Gleam timing: in each block, the second shimmer starts one second after the first ends. */
window.bGleams = function (root) {
  var CYCLE = 8, SWEEP = CYCLE * 0.38, GAP = 0.25;
  var blocks = new Map();
  (root || document).querySelectorAll('.bk-gleam').forEach(function (g) {
    var b = g.closest('h1,h2,h3,p') || g.parentNode;
    if (!blocks.has(b)) blocks.set(b, []);
    blocks.get(b).push(g);
  });
  blocks.forEach(function (list) {
    list.forEach(function (g, i) { g.style.setProperty('--g-cycle', CYCLE + 's'); g.style.setProperty('--g-delay', (1.2 + i * (SWEEP + GAP)).toFixed(2) + 's'); });
  });
};

/* Scroll-driven entrance. A scene marked data-sde-scene holds items marked data-sde="start end".
   The scene's progress (0 to 1) follows the scroll position; each item eases in across its own
   window, and reverses when the visitor scrolls back. With data-sde-pin the scene holds in place
   while the items enter, when it fits on screen; otherwise each item follows its own position. */
window.bSDE = function (root) {
  var scenes = Array.prototype.slice.call((root || document).querySelectorAll('[data-sde-scene]'));
  if (!scenes.length) return;
  var RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (RM) return;
  document.documentElement.classList.add('sde-on');
  function ease(t) { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); }
  /* Reading pace: a scene marked data-sde-read groups its items into beats (data-sde-beat).
     Each beat gets scroll room in proportion to the words it adds, about the time an average
     reader (around 240 words a minute) needs, so nothing new arrives before the last line is read. */
  function words(el) {
    var kind = el.getAttribute('data-sde-kind'), src = el;
    if (kind === 'frame') src = el.querySelector('.b-net-top, .b-net-glab') || el;
    return (src.textContent || '').trim().split(/\s+/).filter(Boolean).length;
  }
  function plan(sc) {
    var beats = {};
    sc.querySelectorAll('[data-sde-beat]').forEach(function (el) { var k = +el.getAttribute('data-sde-beat'); (beats[k] = beats[k] || []).push(el); });
    var keys = Object.keys(beats).map(Number).sort(function (a, b) { return a - b; });
    var segs = keys.map(function (k) { var w = 0; beats[k].forEach(function (el) { w += words(el); }); return 220 + w * 22; });
    var total = segs.reduce(function (a, b) { return a + b; }, 0), acc = 0;
    keys.forEach(function (k, n) {
      var els = beats[k], px = segs[n];
      /* The step on the left and the first piece of the drawing start together; the rest of the
         drawing follows within the first half of the beat; the remainder is reading time. */
      var lead = els.filter(function (el) { return el.hasAttribute('data-step') || !el.closest('[data-zone]'); });
      var draw = els.filter(function (el) { return lead.indexOf(el) < 0; });
      lead.forEach(function (el, i) { var a = (acc + px * (0.02 + 0.06 * i)) / total, b = a + px * 0.2 / total; el.setAttribute('data-sde', a.toFixed(4) + ' ' + Math.min(1, b).toFixed(4)); });
      draw.forEach(function (el, i) {
        var a = (acc + px * (0.04 + (draw.length > 1 ? 0.32 * i / (draw.length - 1) : 0))) / total, b = a + px * 0.2 / total;
        el.setAttribute('data-sde', a.toFixed(4) + ' ' + Math.min(1, b).toFixed(4));
      });
      acc += px;
    });
    sc._beats = keys.map(function (k, n) { return segs.slice(0, n + 1).reduce(function (a, b) { return a + b; }, 0) / total; });
    return total;
  }
  var S = scenes.map(function (sc) {
    var readPx = sc.hasAttribute('data-sde-read') ? plan(sc) : 0;
    var items = Array.prototype.slice.call(sc.querySelectorAll('[data-sde]')).map(function (el) {
      var w = (el.getAttribute('data-sde') || '0 1').split(/\s+/).map(Number); return { el: el, a: w[0], b: w[1] || 1, cur: 0 };
    });
    var wrap = null;
    if (sc.hasAttribute('data-sde-pin')) { wrap = document.createElement('div'); wrap.className = 'sde-pin'; sc.parentNode.insertBefore(wrap, sc); wrap.appendChild(sc); }
    return { sc: sc, wrap: wrap, items: items, pinned: false, p: 0, pt: 0, readPx: readPx, pick: -1, cur: -1 };
  });
  function layout() {
    var vh = window.innerHeight;
    S.forEach(function (o) {
      if (!o.wrap) return;
      var h = o.sc.offsetHeight, NAV = 76, fits = window.innerWidth > 1000 && h <= vh - NAV - 8;
      o.pinned = fits;
      if (fits) { var top = Math.max(NAV, (vh - h + NAV) / 2); o.top = top; o.sc.style.setProperty('--sde-top', top + 'px'); o.wrap.style.height = (h + (o.readPx || vh * 1.4)) + 'px'; }
      else { o.wrap.style.height = ''; o.sc.style.removeProperty('--sde-top'); }
    });
  }
  function target() {
    var vh = window.innerHeight;
    S.forEach(function (o) {
      if (o.pinned) {
        var r = o.wrap.getBoundingClientRect(), h = o.sc.offsetHeight, start = vh * 0.55;
        o.pt = Math.max(0, Math.min(1, (start - r.top) / (o.wrap.offsetHeight - h + start - o.top)));
      } else {
        o.items.forEach(function (it) { var r = it.el.getBoundingClientRect(); it.t = ease((vh * 0.96 - r.top) / (vh * 0.32)); });
      }
    });
  }
  function steps(o, force) {
    var cur = -1, list = [];
    o.items.forEach(function (it) { if (it.el.hasAttribute('data-step')) { list.push(it); if (it.e > 0.3) cur = +it.el.getAttribute('data-step'); } });
    if (!list.length || (o.cur === cur && !force)) return; o.cur = cur;
    if (o.pick > cur) o.pick = -1;
    var act = o.pick > -1 ? o.pick : cur;
    o.sc.setAttribute('data-cur', act); o.sc.toggleAttribute('data-pick', o.pick > -1);
    list.forEach(function (it) { var k = +it.el.getAttribute('data-step'), b = it.el.querySelector('button'); it.el.classList.toggle('is-cur', k === act); it.el.classList.toggle('is-past', k < cur && k !== act); if (b) b.setAttribute('aria-pressed', String(k === o.pick)); });
    var zs = Array.prototype.slice.call(o.sc.querySelectorAll('[data-zone]')), on = zs.filter(function (z) { return +z.getAttribute('data-zone') === act; });
    zs.forEach(function (z) { var k = +z.getAttribute('data-zone'), anc = on.some(function (x) { return z !== x && z.contains(x); });
      z.classList.toggle('is-focus', k === act); z.classList.toggle('is-dim', o.pick > -1 && k > 0 && k !== act && !anc); });
    glass(o, act);
  }
  function glass(o, act) {
    var ol = o.sc.querySelector('.b-ssteps'); if (!ol) return;
    var g = ol.querySelector('.b-ssteps-glass'); if (!g) { g = document.createElement('span'); g.className = 'b-ssteps-glass'; g.setAttribute('aria-hidden', 'true'); ol.insertBefore(g, ol.firstChild); }
    var li = act > -1 ? ol.querySelector('li[data-step="' + act + '"]') : null;
    if (!li) { g.style.opacity = '0'; return; }
    g.style.opacity = '1'; g.style.transform = 'translateY(' + li.offsetTop + 'px)'; g.style.height = li.offsetHeight + 'px';
    ol.setAttribute('data-z', li.getAttribute('data-z'));
  }
  function bindSteps(o) {
    o.items.forEach(function (it) {
      if (!it.el.hasAttribute('data-step')) return;
      var b = it.el.querySelector('button'); if (!b) return;
      b.addEventListener('click', function () {
        var k = +it.el.getAttribute('data-step');
        if (o.pick === k) { o.pick = -1; steps(o, true); return; }
        o.pick = k;
        if ((it.e || 0) < 0.5 && o.pinned && o.sc._beats) {
          var end = o.sc._beats[Math.min(o.sc._beats.length - 1, (+it.el.getAttribute('data-sde-beat')) || k + 1)] - 0.01;
          var h = o.sc.offsetHeight, start = window.innerHeight * 0.55, R = o.wrap.offsetHeight - h + start - o.top;
          var wt = o.wrap.getBoundingClientRect().top + window.scrollY;
          window.scrollTo({ top: wt - start + end * R, behavior: 'smooth' });
        }
        steps(o, true);
      });
    });
  }
  var raf = null;
  function frame() {
    var moving = false;
    S.forEach(function (o) {
      if (o.pinned) {
        o.p += (o.pt - o.p) * 0.09; if (Math.abs(o.pt - o.p) > 0.0008) moving = true; else o.p = o.pt;
        o.items.forEach(function (it) { it.e = ease((o.p - it.a) / (it.b - it.a)); it.el.style.setProperty('--e', it.e.toFixed(4)); });
        steps(o);
      } else {
        o.items.forEach(function (it) { var t = it.t || 0; it.cur += (t - it.cur) * 0.14; if (Math.abs(t - it.cur) > 0.001) moving = true; else it.cur = t; it.el.style.setProperty('--e', it.cur.toFixed(4)); it.e = it.cur; });
        steps(o);
      }
    });
    raf = moving ? requestAnimationFrame(frame) : null;
  }
  function kick() { target(); if (!raf) raf = requestAnimationFrame(frame); }
  layout(); S.forEach(bindSteps); kick();
  window.addEventListener('scroll', kick, { passive: true });
  window.addEventListener('resize', function () { layout(); kick(); });
};

/* Navigation: LATAM-style glass bar with a glide pill, current section, reading hairline and a phone sheet. */
window.bNav = function () {
  var nav = document.getElementById('bNav'); if (!nav) return;
  var box = document.getElementById('bLinks'), glide = document.getElementById('bGlide'), prog = document.getElementById('bProg');
  var links = Array.prototype.slice.call(box.querySelectorAll('a')), menu = document.getElementById('bMenu'), sheet = document.getElementById('bSheet');
  var secs = links.map(function (a) { return document.querySelector(a.getAttribute('href')); });
  links.forEach(function (a) { a.addEventListener('mouseenter', function () { glide.style.left = a.offsetLeft + 'px'; glide.style.width = a.offsetWidth + 'px'; glide.style.opacity = 1; }); });
  box.addEventListener('mouseleave', function () { glide.style.opacity = 0; });
  function setOpen(o) { document.documentElement.classList.toggle('b-open', o); menu.setAttribute('aria-expanded', String(o)); }
  menu.addEventListener('click', function () { setOpen(!document.documentElement.classList.contains('b-open')); });
  sheet.addEventListener('click', function (e) { if (e.target.closest('a')) setOpen(false); });
  var tick = false;
  function upd() {
    tick = false; var H = document.documentElement;
    nav.classList.toggle('is-stuck', window.scrollY > 24);
    prog.style.setProperty('--p', Math.min(1, window.scrollY / Math.max(1, H.scrollHeight - window.innerHeight)).toFixed(4));
    var on = -1; secs.forEach(function (s, i) { if (s && s.getBoundingClientRect().top <= 140) on = i; });
    links.forEach(function (a, i) { a.classList.toggle('is-on', i === on); });
  }
  window.addEventListener('scroll', function () { if (!tick) { tick = true; requestAnimationFrame(upd); } }, { passive: true }); upd();
};

/* Proven map: dots light up when the map enters, the counters run, the case story opens the the event story. */
window.bMap = function (root) {
  var map = (root || document).querySelector('#bMap'); if (!map) return;
  var mg = document.getElementById('bMG'), nola = document.getElementById('bNola');
  var RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function count() {
    map.querySelectorAll('[data-count]').forEach(function (el) {
      var to = +el.getAttribute('data-count'), suf = el.getAttribute('data-suffix') || '', t0 = null, D = 3400;
      if (RM) return;
      function f(t) { if (!t0) t0 = t; var k = Math.min(1, (t - t0) / D), e = 1 - Math.pow(1 - k, 3); el.textContent = Math.round(e * to) + suf; if (k < 1) requestAnimationFrame(f); }
      requestAnimationFrame(f);
    });
  }
  var art = map.querySelector('.b-map-art') || map;
  var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { io.disconnect(); setTimeout(function () { map.classList.add('is-in'); count(); }, 700); } }); }, { rootMargin: '0px 0px -38% 0px', threshold: 0 });
  io.observe(art);
  nola.addEventListener('click', function () {
    nola.setAttribute('aria-expanded', 'true'); mg.classList.add('is-lit');
    var y = mg.getBoundingClientRect().top + window.scrollY - 110; window.scrollTo({ top: y, behavior: RM ? 'auto' : 'smooth' });
    setTimeout(function () { mg.classList.remove('is-lit'); nola.setAttribute('aria-expanded', 'false'); }, 4200);
  });
  nola.addEventListener('mouseenter', function () { mg.classList.add('is-lit'); });
  nola.addEventListener('mouseleave', function () { if (nola.getAttribute('aria-expanded') !== 'true') mg.classList.remove('is-lit'); });
};

/* Quick fit check: three yes / not sure answers and a plain result. */
window.bFit = function (root) {
  var box = (root || document).querySelector('#bCheck'); if (!box) return;
  var res = document.getElementById('bRes'), bars = res.querySelectorAll('.b-meter i'), txt = res.querySelector('.b-res-t');
  var ans = [null, null, null], topics = ['the internet line', 'the Wi-Fi system', 'who manages the network'];
  box.querySelectorAll('.b-q').forEach(function (q) {
    var i = +q.getAttribute('data-q');
    q.querySelectorAll('.b-seg button').forEach(function (b) {
      b.addEventListener('click', function () {
        q.querySelectorAll('.b-seg button').forEach(function (x) { x.classList.toggle('on', x === b); });
        ans[i] = b.getAttribute('data-v') === '1'; q.classList.toggle('is-yes', ans[i]);
        var hp = document.getElementById('bHelp' + i); if (hp) hp.hidden = ans[i];
        var yes = ans.filter(function (a) { return a === true; }).length, done = ans.every(function (a) { return a !== null; });
        bars.forEach(function (bar, n) { bar.classList.toggle('on', n < yes); });
        var unsure = []; ans.forEach(function (a, n) { if (a === false) unsure.push(topics[n]); });
        if (yes === 3) txt.innerHTML = 'Looks like a strong fit. <a href="#contact">the reader can start the quick check.</a>';
        else if (unsure.length) {
          var body = 'Hello the reader,\n\nI went through the quick fit check for {{PRODUCT}} and I am not sure about ' + unsure.join(' and ') + '.\n\nVenue name:\nCity:\nWho looks after the Wi-Fi (if known):\n\nThank you.';
          var href = 'mailto:contact@example.com?subject=' + encodeURIComponent('{{PRODUCT}} quick fit check') + '&body=' + encodeURIComponent(body);
          txt.innerHTML = 'A few details to confirm, and each one has a quick answer above. <a href="' + href + '">Ask the reader to check ' + (unsure.length === 1 ? 'it' : 'them') + ' with you.</a>';
        } else txt.innerHTML = 'Answer the three questions to see the fit.';
      });
    });
  });
};
