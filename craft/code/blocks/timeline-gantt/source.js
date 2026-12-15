/* timeline-gantt: extracted from reference-brief page-v11.js (bInit, gantt part). Needs #bGantt markup from source.html. */
window.lfGantt = function (root) {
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
document.addEventListener('DOMContentLoaded', function () { window.lfGantt(document); });
