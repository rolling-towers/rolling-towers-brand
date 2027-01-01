/* =====================================================================
   BRAND SYSTEM SCRIPT. No dependencies. Load at the end of <body>.
   Starts by itself. Call BK.init(element) again for content added later.
   Every moving color is read from the tokens, so a token change repaints.
   ===================================================================== */
(function (root) {
  'use strict';
  var doc = document, html = doc.documentElement;
  var still = root.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var all = function (q, el) { return [].slice.call((el || doc).querySelectorAll(q)); };
  var clamp = function (x) { return x < 0 ? 0 : x > 1 ? 1 : x; };
  var smooth = function (x) { x = clamp(x); return x * x * (3 - 2 * x); };
  var mix = function (a, b, t) { return a + (b - a) * t; };
  var dark = function (el) { return !!(el && el.closest('.bk-deep')) || html.getAttribute('data-theme') === 'dark'; };
  var BK = root.BK = { still: still };
  /* words that must never split across lines: add your product names, "Brand Name" */
  BK.keep = [];

  /* any CSS color or token, as [r, g, b] from 0 to 1 */
  var probe, pen;
  BK.color = function (value, el) {
    if (!pen) { var c = doc.createElement('canvas'); c.width = c.height = 1; pen = c.getContext('2d', { willReadFrequently: true }); }
    probe = probe || doc.createElement('i'); probe.style.cssText = 'display:none;color:' + value; (el || doc.body).appendChild(probe);
    pen.clearRect(0, 0, 1, 1); pen.fillStyle = '#888'; pen.fillStyle = getComputedStyle(probe).color; pen.fillRect(0, 0, 1, 1); probe.remove();
    var d = pen.getImageData(0, 0, 1, 1).data; return [d[0] / 255, d[1] / 255, d[2] / 255];
  };
  var css = function (c) { return 'rgb(' + c.map(function (x) { return Math.round(x * 255); }).join(',') + ')'; };
  var repaint = []; BK.repaint = function () { repaint.forEach(function (f) { f(); }); };
  new MutationObserver(function () { BK.repaint(); }).observe(html, { attributes: true, attributeFilter: ['data-theme', 'style'] });

  function visible(el, on, off, threshold) {
    new IntersectionObserver(function (e) { e[e.length - 1].isIntersecting ? on() : off && off(); }, { threshold: threshold || 0 }).observe(el);
  }
  function once(els, fn, opt) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { io.unobserve(e.target); fn(e.target); } }); }, opt || { threshold: .14, rootMargin: '0px 0px -12% 0px' });
    els.forEach(function (el) { io.observe(el); });
  }
  function bound(el, key) { key = '__bk' + key; if (el[key]) return true; el[key] = 1; return false; }

  /* @effect words */
  function splitWords(el) {
    if (bound(el, 'W')) return; var n = 0;
    (function walk(node) {
      [].slice.call(node.childNodes).forEach(function (c) {
        if (c.nodeType === 1) { if (c.classList.contains('bk-gleam')) { wrap(c, n++); } else walk(c); return; }
        if (c.nodeType !== 3) return;
        var text = c.textContent; BK.keep.forEach(function (k) { text = text.split(k).join(k.replace(/ /g, '\u00a0')); });
        var frag = doc.createDocumentFragment();
        text.split(/([ \n\t]+)/).forEach(function (w) {
          if (!w) return; if (!w.trim()) { frag.appendChild(doc.createTextNode(' ')); return; }
          var s = doc.createElement('span'); s.className = 'bk-w'; s.style.setProperty('--w', n++); s.textContent = w; frag.appendChild(s);
        });
        node.replaceChild(frag, c);
      });
    })(el);
    function wrap(g, i) { var s = doc.createElement('span'); s.className = 'bk-w'; s.style.setProperty('--w', i); g.replaceWith(s); s.appendChild(g); }
  }
  /* @end */

  /* @effect scan */
  function scan(el) {
    if (!el.__bkText) el.__bkText = el.textContent.trim();
    el.setAttribute('aria-label', el.__bkText); el.textContent = '';
    el.__bkText.split(' ').forEach(function (w, i) {
      if (i) el.appendChild(doc.createTextNode(' '));
      var word = doc.createElement('span'); word.setAttribute('aria-hidden', 'true'); word.style.cssText = 'display:inline-block;white-space:nowrap';
      w.split('').forEach(function (l) { var s = doc.createElement('span'); s.className = 'bk-l'; s.textContent = l; word.appendChild(s); }); el.appendChild(word);
    });
    if (still) return;
    var base = el.getBoundingClientRect(), lines = {}, letters = all('.bk-l', el), t = 120;
    letters.forEach(function (l) { var r = l.getBoundingClientRect(), k = Math.round(r.top); (lines[k] = lines[k] || []).push([l, r.left - base.left, r]); });
    Object.keys(lines).sort(function (a, b) { return a - b; }).forEach(function (k) {
      var row = lines[k], last = row[row.length - 1], x0 = row[0][1], width = last[1] + last[2].width - x0, ms = Math.max(380, Math.min(950, width)); /* about 1 px per ms */
      var beam = doc.createElement('span'); beam.className = 'bk-beam'; beam.setAttribute('aria-hidden', 'true');
      beam.style.top = (+k - base.top) + 'px'; beam.style.height = row[0][2].height + 'px'; el.appendChild(beam);
      beam.animate([{ transform: 'translateX(' + (x0 - 120) + 'px)', opacity: 0 }, { opacity: 1, offset: .15 }, { opacity: 1, offset: .85 }, { transform: 'translateX(' + (x0 + width) + 'px)', opacity: 0 }], { duration: ms + 160, delay: t, fill: 'both' }).onfinish = function () { beam.remove(); };
      row.forEach(function (l) { l[0].animate([{ opacity: 0, filter: 'blur(8px)' }, { opacity: 1, filter: 'blur(0)' }], { duration: 420, delay: t + 60 + (l[1] - x0) / width * ms, fill: 'backwards', easing: 'ease-out' }); });
      t += ms + 60; /* the next line starts when this one has landed */
    });
  }
  /* @end */

  /* @effect count */
  function count(el) {
    var end = el.__bkEnd = el.__bkEnd || el.textContent, m = end.match(/[\d,.]*\d/); if (!m || still) return;
    var to = parseFloat(m[0].replace(/,/g, '')), dec = (m[0].split('.')[1] || '').length, comma = /,/.test(m[0]), t0 = performance.now();
    el.style.minWidth = el.offsetWidth + 'px';
    (function step(t) {
      var k = clamp((t - t0) / 1300), v = (to * (1 - Math.pow(1 - k, 4))).toFixed(dec);
      if (comma) v = v.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
      el.textContent = k < 1 ? end.replace(m[0], v) : end; if (k < 1) requestAnimationFrame(step);
    })(t0);
  }
  /* @end */

  /* @effect guided */
  function guided(box) { /* one item at a time; longer texts hold the next one a little longer */
    var items = [].slice.call(box.children), i = 0, y = scrollY, at = performance.now(), speed = 0;
    addEventListener('scroll', function () { var t = performance.now(); speed = mix(speed, Math.abs(scrollY - y) / Math.max(1, t - at), .3); y = scrollY; at = t; }, { passive: true });
    (function next() {
      var el = items[i]; if (!el) return; var r = el.getBoundingClientRect();
      if (r.top > innerHeight * .9) return setTimeout(next, 90);
      var words = el.textContent.trim().split(/\s+/).length, rows = el.querySelectorAll('li').length;
      el.style.setProperty('--gd', Math.min(1050, 640 + 5 * words) + 'ms'); el.classList.add('is-in'); i++;
      var pace = speed > 2.2 ? .18 : speed > 1.1 ? .4 : speed > .5 ? .7 : 1; speed *= .8;
      r.bottom < 0 ? next() : setTimeout(next, Math.min(950, 160 + 13 * words + 70 * rows) * pace);
    })();
  }
  /* @end */

  /* @effect glass-tabs */
  function tabs(bar) {
    if (bound(bar, 'T')) return;
    var btn = all('button', bar), box = bar.closest('[data-bk-tabs]') || bar.parentElement, panels = all('[role=tabpanel]', box), auto = +box.getAttribute('data-auto') || 0;
    var thumb = doc.createElement('span'), cur = 0, left = 0, seen = false, hold = false; thumb.className = 'bk-thumb'; bar.prepend(thumb); bar.setAttribute('role', 'tablist');
    function place() { var b = btn[cur]; if (b.offsetWidth) { thumb.style.setProperty('--tw', b.offsetWidth + 'px'); thumb.style.setProperty('--tx', b.offsetLeft + 'px'); } }
    function show(i, focus) {
      cur = (i + btn.length) % btn.length; left = 0; thumb.style.setProperty('--tp', 0);
      btn.forEach(function (b, n) { b.setAttribute('role', 'tab'); b.setAttribute('aria-selected', n === cur); b.tabIndex = n === cur ? 0 : -1; });
      panels.forEach(function (p, n) { p.hidden = n !== cur; }); place(); if (focus) btn[cur].focus();
      box.dispatchEvent(new CustomEvent('bk:tab', { detail: cur }));
    }
    btn.forEach(function (b, n) {
      b.addEventListener('click', function () { auto = 0; show(n); }); /* a choice stops the turning */
      b.addEventListener('keydown', function (e) { var d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); auto = 0; show(cur + d, true); } });
    });
    new ResizeObserver(place).observe(bar); if (doc.fonts) doc.fonts.ready.then(place); show(0);
    if (!auto || still) return;
    visible(box, function () { seen = true; }, function () { seen = false; }, .3);
    box.addEventListener('pointerenter', function () { hold = true; }); box.addEventListener('pointerleave', function () { hold = false; });
    setInterval(function () { if (!auto || !seen || hold || doc.hidden) return; left += 60; thumb.style.setProperty('--tp', Math.min(1, left / auto)); if (left >= auto) show(cur + 1); }, 60);
  }
  /* @end */

  /* @effect glass-nav */
  function nav(bar) {
    if (bound(bar, 'N')) return;
    var box = bar.querySelector('.bk-nav-links'), links = box ? all('a', box) : [], glide = doc.createElement('span'), tick = 0;
    if (box) {
      glide.className = 'bk-nav-glide'; box.prepend(glide);
      links.forEach(function (a) { a.addEventListener('mouseenter', function () { glide.style.cssText = 'opacity:1;left:' + a.offsetLeft + 'px;width:' + a.offsetWidth + 'px'; }); });
      box.addEventListener('mouseleave', function () { glide.style.opacity = 0; });
    }
    function update() {
      tick = 0; bar.classList.toggle('is-stuck', scrollY > 24);
      bar.style.setProperty('--p', clamp(scrollY / Math.max(1, html.scrollHeight - innerHeight)).toFixed(4));
      var on = -1; links.forEach(function (a, i) { var t = a.hash && doc.getElementById(a.hash.slice(1)); if (t && t.getBoundingClientRect().top < 160) on = i; });
      links.forEach(function (a, i) { a.classList.toggle('is-on', i === on); i === on ? a.setAttribute('aria-current', 'location') : a.removeAttribute('aria-current'); });
    }
    addEventListener('scroll', function () { tick = tick || requestAnimationFrame(update); }, { passive: true }); addEventListener('resize', update); update();
  }
  /* @end */

  /* @effect scrub */
  /* @effect process */
  /* @effect scene */
  var onScroll = [], ticking = 0;
  function run() { ticking = 0; onScroll.forEach(function (f) { f(); }); }
  function listen(f) { onScroll.push(f); if (onScroll.length === 1) { var go = function () { ticking = ticking || requestAnimationFrame(run); }; addEventListener('scroll', go, { passive: true }); addEventListener('resize', go); } f(); }
  function scrub(el) {
    splitWords(el); var w = all('.bk-w', el);
    listen(function () { var r = el.getBoundingClientRect(), p = (innerHeight * .86 - r.top) / (r.height + innerHeight * .34); w.forEach(function (s, i) { s.classList.toggle('is-on', i / w.length < p); }); });
  }
  function steps(el) {
    listen(function () {
      var r = el.getBoundingClientRect(); el.style.setProperty('--p', clamp((innerHeight * .62 - r.top) / r.height).toFixed(3));
      [].forEach.call(el.children, function (li) { li.classList.toggle('is-on', li.getBoundingClientRect().top < innerHeight * .64); });
    });
  }
  function scene(el) { /* data-at="start end": the part of the scroll, 0 to 1, in which an item arrives */
    var items = all('[data-at]', el).map(function (x) { var a = x.getAttribute('data-at').split(' '); return [x, +a[0], +a[1]]; });
    listen(function () { var p = clamp(-el.getBoundingClientRect().top / Math.max(1, el.offsetHeight - innerHeight)); el.style.setProperty('--p', p.toFixed(4)); items.forEach(function (i) { i[0].style.setProperty('--e', smooth((p - i[1]) / (i[2] - i[1])).toFixed(3)); }); });
  }
  /* @end */

  /* @effect current */
  /* A ribbon of the three brand colors that sways like coral in slow water. mode "glow" fades to the page at the edges. */
  var SHADER = [
    'precision highp float;uniform vec2 S;uniform float T,D,G;uniform vec3 A,B,C,P;',
    'float h(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}',
    'float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y);}',
    'float b(vec2 p){return n(p)*.6+n(p*2.03+7.1)*.28+n(p*4.1+3.7)*.12;}',
    'vec3 ramp(float x){return x<.5?mix(A,B,smoothstep(0.,.5,x)):mix(B,C,smoothstep(.5,1.,x));}',
    'void main(){vec2 u=gl_FragCoord.xy/S,p=gl_FragCoord.xy/S.y,z=(gl_FragCoord.xy-.5*S)/min(S.x,S.y*1.25);float t=T;',
    'float lean=u.y*.9+.2;p.x+=lean*(.34*sin(t*.5)+.12*sin(t*.31-u.y*2.+p.x*.7));p.y+=.05*sin(t*.4+p.x*1.6);',
    'vec2 q=vec2(b(p*1.25+vec2(t*.03,-t*.05)),b(p*1.25+vec2(4.2-t*.035,1.3+t*.03)));',
    'float r=b(p*1.1+q*1.6+vec2(0.,-t*.04)),body=smoothstep(.3,.68,r);',
    'float w=.5+.5*sin(p.x*6.5+q.x*8.+sin(p.y*2.6+t*.45)*1.4),fr=w*w*w;',
    'vec3 c=ramp(clamp(u.x+(q.y-.5)*.34+.1*sin(t*.16),0.,1.)),deep=c*c*mix(.95,.6,D)+c*.12,lite=mix(c,vec3(1.),mix(.6,.3,D));',
    'vec3 o=mix(mix(c,deep,.42),lite,clamp(body*.5+fr*.5*(.35+body),0.,1.));',
    'float m=exp(-dot(z*vec2(.95,1.25),z*vec2(.95,1.25))*3.4)*clamp(body*.66+fr*.36+.24,0.,1.)*.8;',
    'o=mix(o,mix(P,mix(c,lite,.35),m),G);o+=(h(gl_FragCoord.xy+fract(t))-.5)/190.;gl_FragColor=vec4(o,1.);}'].join('\n'); /* the last noise keeps the gradient free of bands */
  function current(box) {
    if (bound(box, 'C')) return;
    var cv = doc.createElement('canvas'), gl = cv.getContext('webgl', { alpha: false, antialias: false, depth: false, preserveDrawingBuffer: true, powerPreference: 'low-power' }); if (!gl) return;
    function part(type, src) { var s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; }
    var pr = gl.createProgram(); gl.attachShader(pr, part(gl.VERTEX_SHADER, 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}')); gl.attachShader(pr, part(gl.FRAGMENT_SHADER, SHADER));
    gl.bindAttribLocation(pr, 0, 'a'); gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return; gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    var U = function (k) { return gl.getUniformLocation(pr, k); }, t = 20, last = 0, raf = 0, on = false, glow = box.classList.contains('glow') ? 1 : 0;
    function paint() {
      var d = dark(box), soft = function (v, k) { var c = BK.color(v, box); return d ? c : c.map(function (x) { return mix(x, 1, k); }); };
      gl.uniform3fv(U('A'), soft(d ? 'var(--bk-primary-light)' : 'var(--bk-glow)', 0)); gl.uniform3fv(U('B'), soft('var(--brand-accent-2)', .42)); gl.uniform3fv(U('C'), soft('var(--brand-accent)', .38));
      gl.uniform3fv(U('P'), BK.color('var(--bk-page)', box)); gl.uniform1f(U('D'), d ? 1 : 0); gl.uniform1f(U('G'), glow); draw();
    }
    function draw() { gl.uniform1f(U('T'), t); gl.drawArrays(gl.TRIANGLES, 0, 3); }
    function size() { cv.width = Math.max(2, Math.round(box.clientWidth * .6)); cv.height = Math.max(2, Math.round(box.clientHeight * .6)); gl.viewport(0, 0, cv.width, cv.height); gl.uniform2f(U('S'), cv.width, cv.height); draw(); }
    function frame(now) { raf = 0; if (!on || still || doc.hidden) return; raf = requestAnimationFrame(frame); if (now - last < 30) return; t += Math.min(.06, (now - last) / 1e3); last = now; draw(); }
    function go() { if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame); } }
    cv.addEventListener('webglcontextlost', function () { on = false; cv.remove(); }); cv.setAttribute('aria-hidden', 'true');
    box.prepend(cv); size(); paint(); new ResizeObserver(size).observe(box); repaint.push(paint);
    visible(box, function () { on = true; go(); }, function () { on = false; }); doc.addEventListener('visibilitychange', function () { if (on) go(); });
  }
  /* @end */

  /* @effect ripple-field */
  /* Small marks that light up as rings pass. The rings start under the pointer. Text is cut out of the drawing, so it stays readable. */
  function ripple(box) {
    if (bound(box, 'R')) return;
    var cv = doc.createElement('canvas'), x = cv.getContext('2d'), W, H, marks = [], mx = null, my = null, cx, cy, raf = 0, on = false, t0 = performance.now(), c1, c2, hole, n = 0;
    cv.setAttribute('aria-hidden', 'true'); box.prepend(cv);
    function paint() { c1 = css(BK.color(dark(box) ? 'var(--bk-glow)' : 'var(--bk-primary-light)', box)); c2 = css(BK.color('var(--bk-accent)', box)); if (still) draw(t0 + 3200); }
    function size() {
      var d = Math.min(devicePixelRatio || 1, 2); W = box.clientWidth; H = box.clientHeight; cv.width = W * d; cv.height = H * d; x.setTransform(d, 0, 0, d, 0, 0); marks = []; hole = null; cx = W / 2; cy = H / 2;
      var g = W < 700 ? 46 : 62, r = 7, rnd = function () { r = r * 16807 % 2147483647; return r / 2147483647; };
      for (var j = 0; j * g * .86 < H + g; j++) for (var i = 0; i * g < W + g; i++) marks.push([i * g + (j % 2 ? g / 2 : 0) + (rnd() - .5) * g * .5, j * g * .86 + (rnd() - .5) * g * .5, rnd(), 0]);
      if (still) draw(t0 + 3200);
    }
    function cut() {
      hole = hole || doc.createElement('canvas'); hole.width = W; hole.height = H; var h = hole.getContext('2d'), b = cv.getBoundingClientRect(), R = [], w = doc.createTreeWalker(box, 4), q = doc.createRange();
      while (w.nextNode()) if (w.currentNode.data.trim()) { q.selectNodeContents(w.currentNode); R = R.concat([].slice.call(q.getClientRects())); }
      all('.bk-btn', box).forEach(function (a) { R.push(a.getBoundingClientRect()); });
      h.shadowColor = '#000'; h.shadowBlur = 30; R.forEach(function (r) { h.beginPath(); h.roundRect(r.left - b.left - 12, r.top - b.top - 6, r.width + 24, r.height + 12, 14); h.fill(); });
    }
    function draw(now) {
      var t = (now - t0) / 1e3, max = Math.max(W, H) * .62, v = max / 3.4, a = t % 3.4 * v, b = (t + 1.7) % 3.4 * v;
      cx = mix(cx, mx === null ? W / 2 + Math.sin(t * .23) * W * .3 : mx, .05); cy = mix(cy, my === null ? H / 2 + Math.cos(t * .31) * H * .26 : my, .05);
      x.clearRect(0, 0, W, H);
      marks.forEach(function (m) {
        var px = m[0] + Math.sin(t * .5 + m[2] * 9) * 3, py = m[1] + Math.cos(t * .4 + m[2] * 7) * 3, d = Math.hypot(px - cx, py - cy);
        m[3] = Math.max(m[3] * .972, Math.exp(-Math.pow((d - a) / 42, 2)) * (1 - a / max), Math.exp(-Math.pow((d - b) / 42, 2)) * (1 - b / max));
        var s = m[3], k = 1 + s * .5, edge = smooth((Math.hypot((px - W / 2) / (W * .37), (py - H / 2) / (H * .36)) - .55) * 2); if (edge < .03) return;
        x.globalAlpha = edge * (.2 + .8 * s); x.fillStyle = s > .12 ? c2 : c1; x.beginPath(); x.roundRect(px - 3.4 * k, py - 6 * k, 6.8 * k, 12 * k, 2 * k); x.fill();
        if (s > .3) { x.globalAlpha = edge * (s - .3) * .7; x.strokeStyle = c2; x.lineWidth = 1.3; x.beginPath(); x.arc(px, py, 9 + s * 9, 0, 7); x.stroke(); }
      });
      [a, b].forEach(function (r) { x.globalAlpha = (1 - r / max) * .2; x.strokeStyle = c1; x.lineWidth = 1.5; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.stroke(); }); x.globalAlpha = 1;
      if (!hole || n++ % 40 === 0) cut(); x.globalCompositeOperation = 'destination-out'; x.drawImage(hole, 0, 0, W, H); x.globalCompositeOperation = 'source-over';
    }
    function frame(now) { raf = 0; if (!on || still || doc.hidden) return; draw(now); raf = requestAnimationFrame(frame); }
    paint(); size(); repaint.push(paint); new ResizeObserver(size).observe(box);
    visible(box, function () { on = true; raf = raf || requestAnimationFrame(frame); }, function () { on = false; });
    doc.addEventListener('visibilitychange', function () { if (on && !raf) raf = requestAnimationFrame(frame); });
    box.addEventListener('pointermove', function (e) { if (e.pointerType === 'mouse') { var r = cv.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; } }); box.addEventListener('pointerleave', function () { mx = my = null; });
  }
  /* @end */

  /* @effect wipe */
  /* @effect icon-timer */
  /* The new photo arrives behind a curved edge while the old one slides back and dims. An outline icon fills up while its photo shows. */
  function wipe(box) {
    if (bound(box, 'P')) return;
    var ph = [].slice.call(box.children), group = box.closest('[data-bk-show]') || box, btn = all('.bk-timer button', group), cur = 0, busy = false, t = 0, seen = false, hold = false, stay = +group.getAttribute('data-auto') || 0;
    function mark() { btn.forEach(function (b, i) { b.classList.toggle('is-on', i === cur); b.setAttribute('aria-pressed', i === cur); b.style.setProperty('--t', i < cur || (i === cur && !stay) ? 1 : 0); }); }
    function go(i) {
      i = (i + ph.length) % ph.length; if (i === cur || busy) return; var back = i < cur, old = ph[cur], now = ph[i]; cur = i; t = 0; mark();
      ph.forEach(function (p) { p.classList.remove('was', 'is-on'); }); old.classList.add('was'); now.classList.add('is-on'); if (still) { old.classList.remove('was'); return; }
      busy = true; var ease = 'cubic-bezier(.76,0,.18,1)', side = function (a, v, r) { return back ? 'inset(' + a + '% ' + v + '% ' + a + '% 0 round 0 ' + r + '% ' + r + '% 0)' : 'inset(' + a + '% 0 ' + a + '% ' + v + '% round ' + r + '% 0 0 ' + r + '%)'; };
      now.animate([{ clipPath: side(9, 100, 46) }, { clipPath: side(2, 42, 26), offset: .52 }, { clipPath: 'inset(0 0 0 0 round 0)' }], { duration: 1250, easing: ease });
      now.firstElementChild.animate([{ transform: 'translateX(' + (back ? -22 : 22) + '%) scale(1.22)' }, { transform: 'none' }], { duration: 1600, easing: 'cubic-bezier(.6,0,.12,1)' });
      old.firstElementChild.animate([{ transform: 'none', filter: 'brightness(1)' }, { transform: 'translateX(' + (back ? 14 : -14) + '%) scale(1.3)', filter: 'brightness(.72)' }], { duration: 1250, easing: ease });
      setTimeout(function () { old.classList.remove('was'); busy = false; }, 1230);
    }
    ph[0].classList.add('is-on'); mark(); btn.forEach(function (b, i) { b.addEventListener('click', function () { go(i); }); }); box.__go = go; box.__next = function () { go(cur + 1); };
    if (!stay || still) { stay = 0; mark(); return; }
    visible(box, function () { seen = true; }, function () { seen = false; }, .2); group.addEventListener('pointerenter', function () { hold = true; }); group.addEventListener('pointerleave', function () { hold = false; });
    setInterval(function () { if (!seen || hold || busy || doc.hidden) return; t += 50; if (btn[cur]) btn[cur].style.setProperty('--t', Math.min(1, t / stay)); if (t >= stay) go(cur + 1); }, 50);
  }
  /* @end */

  /* @effect dock */
  function dock(el) {
    if (bound(el, 'D')) return; var li = [].slice.call(el.children), m = li.map(function () { return 1; }), px = null, raf = 0;
    function step() {
      raf = 0; var s = getComputedStyle(el), b = parseFloat(s.getPropertyValue('--b')), gap = parseFloat(s.columnGap), r = el.getBoundingClientRect(), x0 = r.left + r.width / 2 - (li.length * (b + gap) - gap) / 2, move = false;
      li.forEach(function (x, i) { var d = px === null ? 1e4 : Math.abs(px - (x0 + i * (b + gap) + b / 2)), to = d < b * 2.7 ? 1 + .55 * Math.pow(Math.cos(d / (b * 2.7) * Math.PI / 2), 2) : 1; m[i] = mix(m[i], to, .3); if (Math.abs(m[i] - to) > .004) move = true; else m[i] = to; x.style.setProperty('--m', m[i].toFixed(3)); });
      if (move) raf = requestAnimationFrame(step);
    }
    var go = function () { raf = raf || requestAnimationFrame(step); };
    if (!still) { el.addEventListener('pointermove', function (e) { if (e.pointerType === 'mouse') { px = e.clientX; go(); } }); el.addEventListener('pointerleave', function () { px = null; go(); }); }
  }
  /* @end */

  /* @effect genie */
  /* The window is cut into slices. Each slice follows a curve that narrows toward its small photo in the row. Under half a second. */
  function genie(box) {
    if (bound(box, 'G')) return;
    var wins = all('.bk-win', box), keys = all('.bk-dock li', box), cur = 0, nxt = 1, busy = false, fx = doc.createElement('div'); fx.className = 'bk-genie-fx'; fx.setAttribute('aria-hidden', 'true'); box.appendChild(fx);
    var rect = function (el) { var a = box.getBoundingClientRect(), r = el.getBoundingClientRect(); return { x: r.left - a.left, y: r.top - a.top, w: r.width, h: r.height }; };
    function mark() { keys.forEach(function (k, i) { k.classList.toggle('is-on', i === cur); k.firstElementChild.setAttribute('aria-pressed', i === cur); }); wins.forEach(function (w, i) { w.setAttribute('aria-hidden', i !== cur); }); }
    function pour(win, key, open, done) {
      var E = rect(win), K = rect(key); if (still || !E.w || K.y + K.h * .45 <= E.y) return done();
      var n = Math.max(18, Math.round(E.h / 4)), st = E.h / n, layer = doc.createElement('div'), cells = [], ms = open ? 430 : 390, t0 = performance.now(), floor = K.y + K.h * .45, X = floor - E.y, tx = K.x + K.w * .12, tw = K.w * .76; layer.style.cssText = 'position:absolute;inset:0';
      for (var i = 0; i < n; i++) { var s = doc.createElement('div'), c = win.cloneNode(true); s.className = 'bk-slice'; s.style.width = E.w + 'px'; s.style.height = st + 1 + 'px'; c.classList.remove('is-ghost'); c.style.cssText = 'left:0;top:' + -i * st + 'px;width:' + E.w + 'px;height:' + E.h + 'px'; s.appendChild(c); layer.appendChild(s); cells.push(s); }
      fx.appendChild(layer); win.classList.add('is-ghost');
      (function frame(now) {
        var k = clamp((now - t0) / ms), g = open ? 1 - k : k, pull = smooth(g / .45), drop = Math.pow(clamp((g - .16) / .84), 1.7), L = [], R = [];
        var at = function (y) { var e = pull * smooth(y / X * 1.02); return [mix(E.x, tx, e), mix(E.w, tw, e)]; };
        cells.forEach(function (s, q) {
          var y = q * st + drop * X; if (y >= X) { s.style.display = 'none'; return; } var a = at(y), b = at(y + st);
          s.style.display = ''; s.style.transform = 'matrix(' + ((a[1] + 3) / E.w).toFixed(4) + ',0,' + ((b[0] + b[1] / 2 - a[0] - a[1] / 2) / st).toFixed(4) + ',1,' + (a[0] - 1.5).toFixed(1) + ',' + (E.y + y).toFixed(1) + ')';
          var py = (E.y + y).toFixed(1) + 'px'; L.push(a[0].toFixed(1) + 'px ' + py); R.unshift((a[0] + a[1]).toFixed(1) + 'px ' + py);
          if (q === n - 1 || y + st >= X) { py = Math.min(floor, E.y + y + st).toFixed(1) + 'px'; L.push(b[0].toFixed(1) + 'px ' + py); R.unshift((b[0] + b[1]).toFixed(1) + 'px ' + py); }
        });
        layer.style.clipPath = L.length ? 'polygon(' + L.concat(R).join(',') + ')' : 'none'; if (k < 1) requestAnimationFrame(frame); else { layer.remove(); done(); }
      })(t0);
    }
    function set(w, c) { w.classList.remove('w1', 'w2', 'is-ghost'); if (c) w.classList.add(c); }
    function go(i) {
      i = (i + wins.length) % wins.length; if (busy || i === cur) return; busy = true; var old = wins[cur], now = wins[i]; cur = i; nxt = (i + 1) % wins.length; mark();
      pour(old, keys[wins.indexOf(old)], false, function () {
        wins.forEach(function (w) { set(w, ''); }); set(now, 'w1'); now.classList.add('is-ghost'); if (wins[nxt] !== now) set(wins[nxt], 'w2');
        pour(now, keys[i], true, function () { now.classList.remove('is-ghost'); busy = false; });
      });
    }
    set(wins[0], 'w1'); set(wins[1], 'w2'); mark(); keys.forEach(function (k, i) { k.firstElementChild.addEventListener('click', function () { go(i); }); }); wins.forEach(function (w, i) { w.addEventListener('click', function () { if (i === nxt) go(i); }); });
  }
  /* @end */

  /* @effect swipe */
  function carousel(box) {
    if (bound(box, 'S')) return;
    var tr = box.querySelector('.bk-car-track'), n = tr.children.length, i = 0, x0 = null, y0, lock, dx = 0; box.tabIndex = 0;
    function go(k) { i = Math.max(0, Math.min(n - 1, k)); tr.style.transform = 'translate3d(' + -i * 100 + '%,0,0)'; box.dispatchEvent(new CustomEvent('bk:slide', { detail: i, bubbles: true })); } box.__go = go; box.__step = function (d) { go(i + d); };
    tr.addEventListener('pointerdown', function (e) { if (e.button > 0) return; x0 = e.clientX; y0 = e.clientY; lock = null; dx = 0; });
    tr.addEventListener('pointermove', function (e) {
      if (x0 === null) return; dx = e.clientX - x0; var dy = e.clientY - y0;
      if (lock === null && Math.hypot(dx, dy) > 6) { lock = Math.abs(dx) > Math.abs(dy); if (!lock) { x0 = null; return; } tr.setPointerCapture(e.pointerId); tr.classList.add('is-drag'); }
      if (lock) tr.style.transform = 'translate3d(calc(' + -i * 100 + '% + ' + dx * ((i === 0 && dx > 0) || (i === n - 1 && dx < 0) ? .35 : 1) + 'px),0,0)'; /* soft resistance at both ends */
    });
    function end() { if (x0 === null) return; x0 = null; tr.classList.remove('is-drag'); if (lock) go(Math.abs(dx) > Math.max(45, box.offsetWidth * .12) ? i + (dx < 0 ? 1 : -1) : i); lock = null; }
    tr.addEventListener('pointerup', end); tr.addEventListener('pointercancel', end); tr.addEventListener('dragstart', function (e) { e.preventDefault(); });
    box.addEventListener('keydown', function (e) { var d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); go(i + d); } });
  }
  /* @end */

  /* @part timeline */
  function timeline(el) { /* data-days on the block, --s and --e (0 to 1) on each bar */
    var bars = all('.bk-time-row i', el), now = el.querySelector('.bk-time-now'), days = +el.getAttribute('data-days') || 28, t0 = performance.now();
    function at(p) { bars.forEach(function (b) { var s = +b.style.getPropertyValue('--s'), e = +b.style.getPropertyValue('--e'); b.style.setProperty('--k', clamp((p - s) / (e - s)).toFixed(3)); }); if (now) { now.style.setProperty('--t', p); now.firstElementChild.textContent = p < 1 ? 'Day ' + Math.floor(p * days) : 'Day ' + days; } }
    if (still) return at(1); (function f(t) { var p = clamp((t - t0) / 3800); at(p); if (p < 1) requestAnimationFrame(f); })(t0);
  }
  /* @end */

  /* start */
  function enter(el) {
    if (el.classList.contains('bk-settle')) { [].forEach.call(el.children, function (c, i) { c.style.setProperty('--i', i); }); setTimeout(function () { el.classList.add('is-done'); }, 1400 + el.children.length * 120); }
    if (el.matches('[data-bk-count]')) return count(el); if (el.matches('.bk-scan')) return scan(el); if (el.matches('.bk-time')) return timeline(el); el.classList.add('is-in');
  }
  var PLAY = '.bk-words,.bk-rise,.bk-settle,.bk-unveil,.bk-scan,[data-bk-count],.bk-time';
  BK.replay = function (el) { /* play an entrance again: BK.replay(element) */
    (el.matches(PLAY) ? [el] : []).concat(all(PLAY, el)).forEach(function (x) {
      x.style.transition = 'none'; x.classList.remove('is-in', 'is-done'); all('.bk-w', x).concat([].slice.call(x.children)).forEach(function (c) { c.style.transition = 'none'; }); void x.offsetWidth;
      x.style.transition = ''; all('.bk-w', x).concat([].slice.call(x.children)).forEach(function (c) { c.style.transition = ''; }); void x.offsetWidth; enter(x);
    });
  };
  BK.init = function (scope) {
    scope = scope || doc; if (!still) html.classList.add('bk-anim');
    all('.bk-words', scope).forEach(splitWords); all('.bk-nav', scope).forEach(nav); all('.bk-tabs', scope).forEach(tabs); all('.bk-current', scope).forEach(current); all('.bk-ripple', scope).forEach(ripple);
    all('.bk-wipe', scope).forEach(wipe); all('.bk-dock', scope).forEach(dock); all('.bk-genie', scope).forEach(genie); all('.bk-car', scope).forEach(carousel);
    all('.bk-scrub', scope).forEach(scrub); all('.bk-steps', scope).forEach(steps); if (!still) { all('.bk-scene', scope).forEach(scene); all('[data-bk-guided]', scope).forEach(function (g) { once([g], guided); }); }
    var play = all(PLAY, scope).filter(function (x) { return !bound(x, 'E'); }); once(play, enter);
    setTimeout(function () { play.forEach(function (x) { var r = x.getBoundingClientRect(); if (r.top < innerHeight && !x.matches('.bk-scan,[data-bk-count],.bk-time')) x.classList.add('is-in'); }); }, 2500); /* nothing above the fold stays hidden */
    /* two gleams on one screen never move together */
    all('.bk-gleam', scope).forEach(function (g, i) { g.style.setProperty('--gd', -(i * 3.7 % 11).toFixed(1) + 's'); });
  };
  BK.theme = function (next) { /* BK.theme() switches light and dark and remembers it */
    next = next || (html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark'); html.setAttribute('data-theme', next); try { localStorage.setItem('bk-theme', next); } catch (e) {} return next;
  };
  try { var saved = localStorage.getItem('bk-theme'); if (saved) html.setAttribute('data-theme', saved); } catch (e) {}
  doc.addEventListener('click', function (e) { var b = e.target.closest('[data-bk-theme]'); if (b) BK.theme(); });
  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', function () { BK.init(); }); else BK.init();
})(window);

/* @effect autocomplete */
(function (root) {
  var CHEV = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';
  var norm = function (s) { return String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim(); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var uid = 0;

  function filter(opts, q, max) {
    var n = norm(q); if (!n) return opts.slice(0, max);
    var first = [], rest = [];
    opts.forEach(function (o) {
      var l = norm(o.label), k = norm((o.keywords || '') + ' ' + (o.hint || ''));
      if (l.indexOf(n) === 0) first.push(o); else if (l.indexOf(n) > -1 || k.indexOf(n) > -1) rest.push(o);
    });
    return first.concat(rest).slice(0, max);
  }

  function mount(el) {
    if (el.__bkAc) return el.__bkAc;
    var input = el.querySelector('input'), data = el.querySelector('script[type="application/json"]');
    var opts = []; try { opts = JSON.parse(data ? data.textContent : '[]'); } catch (e) { opts = []; }
    var strict = el.getAttribute('data-strict') === 'true', max = +(el.getAttribute('data-max') || 60);
    var empty = el.getAttribute('data-empty') || 'No matches';
    var id = 'bk-ac-' + (++uid), list = document.createElement('ul'), btn = document.createElement('button');
    list.className = 'bk-ac-list'; list.id = id; list.setAttribute('role', 'listbox');
    btn.type = 'button'; btn.className = 'bk-ac-chev'; btn.tabIndex = -1; btn.setAttribute('aria-label', 'Show options'); btn.innerHTML = CHEV;
    el.appendChild(btn); el.appendChild(list);
    input.setAttribute('role', 'combobox'); input.setAttribute('aria-autocomplete', 'list'); input.setAttribute('aria-expanded', 'false'); input.setAttribute('aria-controls', id); input.autocomplete = 'off';
    var value = el.getAttribute('data-value') || '', shown = [], active = -1;
    var current = opts.filter(function (o) { return o.v === value; })[0];
    if (current) input.value = current.label;

    function render() {
      shown = filter(opts, input.value === (current && current.label) ? '' : input.value, max);
      if (!shown.length) { list.innerHTML = '<li class="bk-ac-empty">' + esc(empty) + '</li>'; return; }
      list.innerHTML = shown.map(function (o, i) {
        return '<li role="option" id="' + id + '-' + i + '" class="bk-ac-opt' + (i === active ? ' is-active' : '') + '" aria-selected="' + (o.v === value) + '" data-i="' + i + '"><span>' + esc(o.label) + (o.hint ? '<small>' + esc(o.hint) + '</small>' : '') + '</span></li>';
      }).join('');
      if (active > -1) input.setAttribute('aria-activedescendant', id + '-' + active); else input.removeAttribute('aria-activedescendant');
    }
    function open() {
      if (el.getAttribute('data-open') === 'true') return;
      var r = el.getBoundingClientRect(); el.setAttribute('data-up', (innerHeight - r.bottom < 320 && r.top > 320) ? 'true' : 'false');
      raise(); el.setAttribute('data-open', 'true'); input.setAttribute('aria-expanded', 'true'); active = -1; render();
    }
    var raised = [];
    function raise() {
      for (var n = el; n && n !== document.body; n = n.parentElement) {
        var cs = getComputedStyle(n);
        if (n === el || cs.backdropFilter !== 'none' || cs.webkitBackdropFilter && cs.webkitBackdropFilter !== 'none' || cs.transform !== 'none' || cs.zIndex !== 'auto') {
          raised.push([n, n.style.zIndex, n.style.position]); n.style.zIndex = '70'; if (cs.position === 'static') n.style.position = 'relative';
        }
      }
    }
    function lower() { raised.forEach(function (r) { r[0].style.zIndex = r[1]; r[0].style.position = r[2]; }); raised = []; }
    function close() { lower(); el.setAttribute('data-open', 'false'); input.setAttribute('aria-expanded', 'false'); active = -1; }
    function pick(o, typed) {
      var changed = (o ? o.v : typed) !== value;
      current = o || null; value = o ? o.v : typed; input.value = o ? o.label : typed; close();
      if (changed) el.dispatchEvent(new CustomEvent('bk:change', { bubbles: true, detail: { value: value, label: input.value, typed: !o } }));
    }
    function commit() {
      var t = input.value.trim(), exact = opts.filter(function (o) { return norm(o.label) === norm(t); })[0];
      if (exact) return pick(exact);
      if (!t) return pick(null, '');
      if (strict) { input.value = current ? current.label : ''; return close(); }
      pick(null, t);
    }
    input.addEventListener('focus', function () { open(); });
    input.addEventListener('input', function () { open(); active = 0; render(); });
    input.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); open(); var d = e.key === 'ArrowDown' ? 1 : -1; active = Math.max(0, Math.min(shown.length - 1, active + d)); render(); var a = list.querySelector('.is-active'); if (a) a.scrollIntoView({ block: 'nearest' }); }
      else if (e.key === 'Enter') { if (el.getAttribute('data-open') === 'true') { e.preventDefault(); if (shown[active]) pick(shown[active]); else commit(); } }
      else if (e.key === 'Escape') { input.value = current ? current.label : input.value; close(); }
      else if (e.key === 'Tab') { if (el.getAttribute('data-open') === 'true' && shown[active] && input.value.trim()) pick(shown[active]); }
    });
    input.addEventListener('blur', function () { setTimeout(function () { if (!el.contains(document.activeElement)) { if (el.getAttribute('data-open') === 'true') commit(); else close(); } }, 120); });
    list.addEventListener('mousedown', function (e) { e.preventDefault(); });
    list.addEventListener('click', function (e) { var li = e.target.closest('.bk-ac-opt'); if (li) pick(shown[+li.getAttribute('data-i')]); });
    btn.addEventListener('mousedown', function (e) { e.preventDefault(); });
    btn.addEventListener('click', function () { if (el.getAttribute('data-open') === 'true') close(); else { input.focus(); open(); } });
    var api = { set: function (opt) { pick(opt || null, ''); }, options: function (next) { opts = next || []; if (el.getAttribute('data-open') === 'true') render(); }, value: function () { return value; } };
    el.__bkAc = api; return api;
  }

  function init(scope) { (scope || document).querySelectorAll('[data-bk-ac]').forEach(mount); }
  root.BKAutocomplete = { init: init, mount: mount, filter: filter };
  if (document.readyState !== 'loading') init(); else document.addEventListener('DOMContentLoaded', function () { init(); });
})(window);
/* @end */
