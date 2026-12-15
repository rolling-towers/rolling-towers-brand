/* Canonical activation timeline (timeline-gantt, source reference-brief #timeline, Jose 2026-12-11).
   Slide version: plays when its slide opens, then steps through each stage and glides into the live period.
   Hover a stage or the track to explore; leaving the chart resumes the play. */
(function () {
  var g = document.getElementById('bGantt'); if (!g) return;
  var slide = g.closest('.kb-slide');
  var day = g.querySelector('#bGDay'), grid = g.querySelector('.b-g-grid'), weeks = g.querySelector('.b-g-weeks');
  var rows = [].slice.call(g.querySelectorAll('.b-g-row')), live = g.querySelector('.b-g-row--live');
  var RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var END = 22, DV = 28, TL = 0, TW = 0, K = 0.075, cur = 0, target = 0, raf = null, hover = false, ready = false, timers = [], WK = 'Semana';
  var STOPS = [0, 2, 21, 22];
  var names = rows.map(function (r) { return (r.querySelector('.bk-card-title') || {}).textContent || ''; });
  if (window.LFIcons) g.querySelectorAll('[data-bk-icon]').forEach(function (s) { if (!s.innerHTML) s.innerHTML = LFIcons.svg(s.getAttribute('data-bk-icon')); });

  function layout() {
    g.style.marginRight = ''; g.style.removeProperty('--rg');
    var gr = g.getBoundingClientRect(), z = g.offsetWidth ? gr.width / g.offsetWidth : 1;
    var mob = window.innerWidth <= 760, rg = mob ? 0 : Math.max(0, (window.innerWidth - gr.right) / (z || 1)); WK = mob ? 'Sem.' : 'Semana';
    var w0 = rows[0].querySelector('.b-g-track').offsetWidth;
    g.style.marginRight = (-rg) + 'px'; g.style.setProperty('--rg', rg + 'px');
    var wk = mob ? w0 / 5 : Math.max(64, Math.min(130, w0 / 6));
    DV = 7 * (w0 + rg) / wk;
    g.style.setProperty('--days', DV.toFixed(3)); g.style.setProperty('--wk', wk + 'px');
    live.style.setProperty('--e', DV.toFixed(3)); live.setAttribute('data-e', DV.toFixed(3));
    var n = Math.ceil(DV / 7), html = '<span></span>';
    for (var i = 1; i <= n; i++) html += '<span' + (i > 4 ? ' class="b-g-more" style="opacity:' + Math.max(.22, .7 - (i - 5) * .15).toFixed(2) + '"' : '') + '>' + WK + ' ' + i + '</span>';
    weeks.innerHTML = html; weeks.style.setProperty('--n', n);
    var tr = rows[0].querySelector('.b-g-track');
    TL = tr.offsetLeft; TW = tr.offsetWidth;
    setP(cur);
  }
  function setP(d) { g.style.setProperty('--p', (d / DV).toFixed(5)); if (TW) g.style.setProperty('--px', (TL + d / DV * TW).toFixed(2) + 'px'); }
  function label(d, i) {
    var n = Math.max(1, Math.ceil(d));
    if (d >= END) return 'Día ' + n + ' · En vivo' + (n - END > 0 ? ' desde hace ' + (n - END) + (n - END === 1 ? ' día' : ' días') : '');
    return 'Día ' + n + (i > -1 ? ' · ' + names[i] : '');
  }
  function stageAt(d) { for (var i = 0; i < rows.length; i++) { var s = +rows[i].getAttribute('data-s'), e = +rows[i].getAttribute('data-e'); if (d >= s && d < Math.max(e, s + 1)) return i; } return -1; }
  function mark(i, step) { rows.forEach(function (r, k) { r.classList.toggle('is-on', k === i); }); g.classList.toggle('is-step', !!step && i > -1); g.classList.toggle('is-hover', hover && i > -1); }
  function loop() {
    cur += (target - cur) * (RM ? 1 : K);
    if (Math.abs(target - cur) < 0.002) cur = target;
    setP(cur); if (!hover && ready && cur >= END) day.textContent = label(cur + 0.02, -1);
    raf = cur !== target ? requestAnimationFrame(loop) : null;
  }
  function go(d, k) { K = k || 0.075; target = d; if (!raf) raf = requestAnimationFrame(loop); }
  function clear() { timers.forEach(clearTimeout); timers = []; }
  function later(f, ms) { timers.push(setTimeout(f, ms)); }
  function steps() {
    clear(); var t = 0;
    STOPS.forEach(function (s, i) {
      later(function () { if (hover) return; go(s, 0.09); mark(i, true); day.textContent = 'Día ' + Math.max(1, Math.ceil(s + 0.02)) + ' · ' + names[i]; }, t);
      t += 1700;
    });
    later(function () { if (hover) return; mark(-1, false); go(DV - 1.5, 0.012); }, t);
  }
  function reset() {
    clear(); ready = false; hover = false; g.classList.remove('is-run', 'is-done', 'is-step', 'is-hover'); mark(-1, false);
    cur = target = 0; setP(0); day.textContent = 'Día 0';
  }
  function run() {
    reset(); layout();
    if (RM) { g.classList.add('is-run', 'is-done'); cur = target = END; setP(END); day.textContent = label(END, -1); ready = true; return; }
    requestAnimationFrame(function () {
      g.classList.add('is-run'); var t0 = null, D = 3200;
      (function f(t) { if (!t0) t0 = t; var k = Math.min(1, (t - t0) / D), e = 1 - Math.pow(1 - k, 3), d = e * END;
        cur = target = d; setP(d); day.textContent = 'Día ' + Math.round(d);
        if (k < 1) requestAnimationFrame(f); else { g.classList.add('is-done'); ready = true; day.textContent = label(END, -1); later(steps, 900); } })(performance.now());
    });
  }
  grid.addEventListener('pointermove', function (e) {
    if (!ready || e.pointerType === 'touch') return;
    hover = true; clear();
    var lab = e.target.closest && e.target.closest('.b-g-lab');
    if (lab) {
      var i = rows.indexOf(lab.closest('.b-g-row')), s = +rows[i].getAttribute('data-s');
      go(s, 0.14); mark(i, false); g.classList.add('is-hover'); day.textContent = 'Día ' + Math.max(1, Math.ceil(s + 0.02)) + ' · ' + names[i];
      return;
    }
    var tr = rows[0].querySelector('.b-g-track').getBoundingClientRect();
    var d = Math.max(0, Math.min(DV - 0.5, (e.clientX - tr.left) / tr.width * DV));
    go(d, 0.14); var i2 = stageAt(d); mark(i2, false); g.classList.toggle('is-hover', i2 > -1); day.textContent = label(d, i2);
  });
  grid.addEventListener('pointerleave', function () { if (!ready || !hover) return; hover = false; g.classList.remove('is-hover'); mark(-1, false); later(steps, 600); });
  g.querySelectorAll('.b-g-lab').forEach(function (lab) { lab.addEventListener('click', function () { var i = rows.indexOf(lab.closest('.b-g-row')); hover = true; clear(); go(+rows[i].getAttribute('data-s'), 0.14); mark(i, false); g.classList.add('is-hover'); day.textContent = 'Día ' + Math.max(1, Math.ceil(+rows[i].getAttribute('data-s') + 0.02)) + ' · ' + names[i]; }); });
  window.addEventListener('resize', function () { layout(); });
  document.addEventListener('kb:slide', function () { if (slide.classList.contains('on')) setTimeout(run, 650); else reset(); });
  if (slide.classList.contains('on')) setTimeout(run, 650);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(layout);
})();
