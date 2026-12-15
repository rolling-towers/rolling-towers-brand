/* {{BRAND}} behaviors: entrances (rise, words), count up, glass navigation, dropdowns. No dependencies.
   Everything degrades to plain visible content without JavaScript, under reduced motion, and in the Data register. */
(function (root) {
  'use strict';
  var reduce = root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var KEEP = [/^Wi.Fi$/i, /^{{BRAND}}$/]; // "Wi-Fi" and "{{PRODUCT}}" never split across lines

  function splitWords(el) {
    if (el.dataset.lfSplit) return; el.dataset.lfSplit = '1';
    var i = 0;
    (function walk(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (n) {
        if (n.nodeType === 3) {
          var frag = document.createDocumentFragment(), parts = n.textContent.split(/(\s+)/);
          for (var k = 0; k < parts.length; k++) {
            var w = parts[k]; if (!w) continue;
            if (/^\s+$/.test(w)) { frag.appendChild(document.createTextNode(' ')); continue; }
            if (/^{{BRAND}}$/.test(w) && parts[k + 2] === 'Connect') { w = '{{PRODUCT}}'; parts[k + 1] = ''; parts[k + 2] = ''; }
            var s = document.createElement('span'); s.className = 'bk-w'; s.style.setProperty('--bk-w-i', i++); s.textContent = w; frag.appendChild(s);
          }
          node.replaceChild(frag, n);
        } else if (n.nodeType === 1 && !n.classList.contains('bk-w')) {
          if (n.classList.contains('bk-gleam')) { n.classList.add('bk-w'); n.style.setProperty('--bk-w-i', i++); } else walk(n);
        }
      });
    })(el);
  }

  function entrances(scope) {
    scope = scope || document;
    var items = scope.querySelectorAll('.bk-rise, .bk-words');
    scope.querySelectorAll('.bk-words').forEach(splitWords);
    if (reduce || !('IntersectionObserver' in root)) { items.forEach(function (el) { el.classList.add('is-in'); }); return; }
    document.documentElement.classList.add('bk-anim');
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var sibs = Array.prototype.filter.call(e.target.parentNode.children, function (c) { return c.classList.contains('bk-rise') && !c.classList.contains('is-in'); });
        e.target.style.setProperty('--bk-rise-delay', Math.min(sibs.indexOf(e.target), 4) * 110 + 'ms');
        e.target.classList.add('is-in'); io.unobserve(e.target);
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -12% 0px' });
    items.forEach(function (el) { io.observe(el); });
    // safety net: nothing stays hidden
    setTimeout(function () { items.forEach(function (el) { var r = el.getBoundingClientRect(); if (r.top < root.innerHeight) el.classList.add('is-in'); }); }, 2500);
  }

  function countTo(el, to, opts) {
    opts = opts || {}; var from = opts.from != null ? opts.from : (parseFloat(el.dataset.lfNow) || 0), ms = opts.ms != null ? opts.ms : 600, f = opts.format || function (v) { return String(Math.round(v)); };
    el.dataset.lfNow = to;
    if (reduce || ms === 0 || from === to) { el.textContent = f(to); return; }
    var t0 = performance.now();
    (function step(t) { var k = Math.min(1, (t - t0) / ms), e = 1 - Math.pow(1 - k, 3); el.textContent = f(from + (to - from) * e); if (k < 1) requestAnimationFrame(step); })(t0);
  }
  function counters(scope) {
    (scope || document).querySelectorAll('[data-bk-count]').forEach(function (el) {
      var to = parseFloat(el.dataset.lfCount), suffix = el.dataset.lfSuffix || '';
      var fmt = function (v) { return String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, ',') + suffix; };
      el.style.setProperty('--bk-count-ch', fmt(to).length + 'ch');
      if (reduce || !('IntersectionObserver' in root)) { el.textContent = fmt(to); return; }
      var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { countTo(el, to, { from: 0, ms: 1500, format: fmt }); io.disconnect(); } }, { threshold: 0.6 });
      io.observe(el);
    });
  }

  function nav(scope) {
    var n = (scope || document).querySelector('.bk-nav'); if (!n) return;
    var on = function () { n.classList.toggle('is-scrolled', root.scrollY > 24); };
    root.addEventListener('scroll', on, { passive: true }); on();
  }

  function dropdowns(scope) {
    (scope || document).querySelectorAll('.bk-dd').forEach(function (dd) {
      if (dd.dataset.lfBound) return; dd.dataset.lfBound = '1';
      var btn = dd.querySelector('.bk-dd-btn');
      btn.setAttribute('aria-haspopup', 'listbox');
      function set(open) { dd.dataset.open = open ? 'true' : 'false'; btn.setAttribute('aria-expanded', open ? 'true' : 'false'); }
      btn.addEventListener('click', function () { set(dd.dataset.open !== 'true'); });
      dd.addEventListener('click', function (e) {
        var o = e.target.closest('.bk-dd-opt'); if (!o || o.disabled) return;
        dd.querySelectorAll('.bk-dd-opt').forEach(function (x) { x.setAttribute('aria-selected', x === o ? 'true' : 'false'); });
        set(false); btn.focus();
        dd.dispatchEvent(new CustomEvent('bk:change', { detail: { value: o.dataset.value }, bubbles: true }));
      });
      dd.addEventListener('keydown', function (e) { if (e.key === 'Escape') { set(false); btn.focus(); } });
      document.addEventListener('click', function (e) { if (!dd.contains(e.target)) set(false); });
    });
  }

  function init(scope) { entrances(scope); counters(scope); nav(scope); dropdowns(scope); if (root.LFIcons) root.LFIcons.hydrate(scope); }
  root.BK = { init: init, entrances: entrances, counters: counters, countTo: countTo, dropdowns: dropdowns, reduce: reduce };
  if (document.readyState !== 'loading') init(); else document.addEventListener('DOMContentLoaded', function () { init(); });
})(window);
