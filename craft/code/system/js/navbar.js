/* Glass navigation bar (canon, Jose 2026-12-02, from the the reference brief brewery brief).
 * Gliding hover pill, current section, reading hairline, quieter bar once the page scrolls, phone sheet.
 * Markup: templates/navbar.html. Styles: css/components/navbar.css. Call BK.navbar() again after late content. */
(function(){
  function navbar(){
    var nav = document.querySelector('.bk-navbar'); if (!nav || nav.__lfNav) return; nav.__lfNav = true;
    var box = nav.querySelector('.bk-navbar-links'), glide = nav.querySelector('.bk-navbar-glide'), prog = nav.querySelector('.bk-navbar-prog');
    var menu = nav.querySelector('.bk-navbar-menu'), sheet = document.querySelector('.bk-navbar-sheet');
    var links = box ? Array.prototype.slice.call(box.querySelectorAll('a')) : [];
    function secs(){ return links.map(function(a){ var h = a.getAttribute('href') || ''; return h.charAt(0) === '#' ? document.querySelector(h) : null; }); }
    links.forEach(function(a){ a.addEventListener('mouseenter', function(){ if (!glide) return; glide.style.left = a.offsetLeft + 'px'; glide.style.width = a.offsetWidth + 'px'; glide.style.opacity = 1; }); });
    if (box && glide) box.addEventListener('mouseleave', function(){ glide.style.opacity = 0; });
    function setOpen(o){ document.documentElement.classList.toggle('bk-navbar-open', o); if (menu) menu.setAttribute('aria-expanded', String(o)); }
    if (menu) menu.addEventListener('click', function(){ setOpen(!document.documentElement.classList.contains('bk-navbar-open')); });
    if (sheet) sheet.addEventListener('click', function(e){ if (e.target.closest('a')) setOpen(false); });
    var tick = false;
    function upd(){
      tick = false; var H = document.documentElement, S = secs();
      nav.classList.toggle('is-stuck', window.scrollY > 24);
      if (prog) prog.style.setProperty('--p', Math.min(1, window.scrollY / Math.max(1, H.scrollHeight - window.innerHeight)).toFixed(4));
      var on = -1; S.forEach(function(s, i){ if (s && s.getBoundingClientRect().top <= 140) on = i; });
      links.forEach(function(a, i){ a.classList.toggle('is-on', i === on); if (i === on) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current'); });
    }
    window.addEventListener('scroll', function(){ if (!tick){ tick = true; requestAnimationFrame(upd); } }, { passive: true }); upd();
  }
  window.BK = window.BK || {}; window.BK.navbar = navbar;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', navbar); else navbar();
})();
