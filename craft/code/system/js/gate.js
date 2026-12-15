/* Login gate for password protected briefs (from the the case story case story, 2026-12-02).
 * Markup: templates/login-gate.html. Styles: css/components/gate.css.
 * The gate element carries its slug and the accepted SHA-256 hashes of "slug:password" (lowercase password):
 *   <div class="bk-gate" data-bk-gate="my-brief" data-bk-gate-hashes="abc...,def...">
 * The brief body sits base64 encoded in <script id="bk-content" type="text/plain"> and opens into #lfMount.
 * A hash only gates casual viewing; it is not access control for confidential material. */
(function(){
  function boot(){
    var gate = document.querySelector('[data-bk-gate]'); if (!gate || gate.__lfGate) return; gate.__lfGate = true;
    var SLUG = gate.getAttribute('data-bk-gate'), HASHES = (gate.getAttribute('data-bk-gate-hashes') || '').split(',').map(function(h){ return h.trim(); }).filter(Boolean);
    var q = function(s){ return gate.querySelector(s); };
    var form = q('.bk-gate-form'), input = q('.bk-gate-field input'), field = q('.bk-gate-field'), track = q('.bk-gate-track'), caret = track.querySelector('.bk-gate-caret'),
        view = track.parentNode, eye = q('.bk-gate-eyebtn'), msg = q('.bk-gate-msg'), amb = q('.bk-gate-amb'),
        mount = document.getElementById('lfMount'), node = document.getElementById('bk-content');
    var RM = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var prev = '', shown = false, typingT = null, busy = false;
    document.body.classList.add('bk-locked');
    function live(){ return Array.prototype.filter.call(track.querySelectorAll('.bk-gate-ch'), function(n){ return !n.classList.contains('out'); }); }
    function mk(ch, delay){ var s = document.createElement('span'); s.className = 'bk-gate-ch' + (shown ? ' is-txt' : ''); if (shown) s.textContent = ch; if (delay) s.style.animationDelay = delay + 'ms'; return s; }
    function kill(n, delay){ setTimeout(function(){ n.classList.add('out'); n.addEventListener('animationend', function(){ n.remove(); }, { once: true }); setTimeout(function(){ if (n.parentNode) n.remove(); }, 400); }, delay || 0); }
    function fit(){ var over = track.scrollWidth - view.clientWidth; field.classList.toggle('over', over > 0); track.style.transform = 'translateX(' + (over > 0 ? -over : 0) + 'px)'; }
    function drift(){ if (RM) return; var n = input.value.length; amb.style.setProperty('--nx', (Math.sin(n * .9) * 14) + 'px'); amb.style.setProperty('--ny', (Math.cos(n * .7) * 10) + 'px'); }
    function render(){
      var v = input.value, p = 0; while (p < v.length && p < prev.length && v[p] === prev[p]) p++;
      var kids = live(); for (var i = kids.length - 1; i >= p; i--) kill(kids[i], (kids.length - 1 - i) * 18);
      var add = v.slice(p); for (var j = 0; j < add.length; j++) track.insertBefore(mk(add[j], add.length > 1 ? j * 28 : 0), caret);
      if (v.length !== prev.length) drift();
      prev = v; field.classList.toggle('has', v.length > 0);
      field.classList.add('typing'); clearTimeout(typingT); typingT = setTimeout(function(){ field.classList.remove('typing'); }, 650);
      if (msg.classList.contains('on') && v.length) msg.classList.remove('on');
      requestAnimationFrame(fit);
    }
    input.addEventListener('input', render);
    input.addEventListener('keydown', function(){ var e = input.value.length; try { input.setSelectionRange(e, e); } catch (_) {} });
    eye.addEventListener('click', function(){
      shown = !shown; eye.setAttribute('aria-pressed', shown); eye.setAttribute('aria-label', shown ? 'Hide password' : 'Show password');
      track.classList.toggle('txt', shown); var v = input.value;
      live().forEach(function(n, i){ n.classList.toggle('is-txt', shown); n.textContent = shown ? v[i] : ''; n.style.animation = 'none'; void n.offsetWidth; n.style.animation = ''; n.style.animationDelay = (i * 14) + 'ms'; });
      requestAnimationFrame(fit); input.focus();
    });
    function sha(t){ return crypto.subtle.digest('SHA-256', new TextEncoder().encode(t)).then(function(b){ return Array.from(new Uint8Array(b)).map(function(x){ return x.toString(16).padStart(2, '0'); }).join(''); }); }
    function wait(ms){ return new Promise(function(r){ setTimeout(r, ms); }); }
    function open(instant){
      if (node && mount){ try { mount.innerHTML = decodeURIComponent(escape(atob((node.textContent || '').trim()))); } catch (e) { msg.textContent = 'The brief could not be opened.'; msg.classList.add('on'); return; } }
      document.body.classList.remove('bk-locked');
      if (window.BK && window.BK.init){ try { window.BK.init(mount); } catch (_) {} }
      if (window.bInit){ try { window.bInit(mount); } catch (_) {} }
      gate.dispatchEvent(new CustomEvent('bk:gate-open', { bubbles: true }));
      if (instant){ gate.hidden = true; return; }
      gate.classList.add('leaving'); setTimeout(function(){ gate.hidden = true; }, 750);
      var h = location.hash.replace(/[^a-zA-Z0-9_\-]/g, ''); if (h){ var el = document.getElementById(h); if (el) el.scrollIntoView(); }
    }
    form.addEventListener('submit', function(e){
      e.preventDefault(); if (busy) return; var pw = (input.value || '').trim();
      if (!pw){ field.classList.remove('bad'); void field.offsetWidth; field.classList.add('bad'); setTimeout(function(){ field.classList.remove('bad'); }, 520); input.focus(); return; }
      busy = true; field.classList.add('busy');
      Promise.all([sha(SLUG + ':' + pw.toLowerCase()), wait(RM ? 0 : 480)]).then(function(r){
        var got = r[0]; field.classList.remove('busy');
        if (HASHES.indexOf(got) > -1){
          try { sessionStorage.setItem('bk:' + SLUG, got); } catch (_) {}
          field.classList.add('ok'); input.blur();
          var kids = live(), mid = (kids.length - 1) / 2;
          kids.forEach(function(n, i){ n.style.transitionDelay = (i * 20) + 'ms'; n.style.transform = 'translateX(' + ((mid - i) * 7) + 'px) scale(.2)'; n.style.opacity = '0'; });
          setTimeout(function(){ open(false); }, RM ? 0 : 650); busy = false;
        } else {
          field.classList.remove('bad'); void field.offsetWidth; field.classList.add('bad');
          msg.textContent = 'Incorrect password'; msg.classList.add('on');
          setTimeout(function(){ input.value = ''; render(); field.classList.remove('bad'); busy = false; input.focus(); }, 700);
        }
      });
    });
    try { var s = sessionStorage.getItem('bk:' + SLUG); if (s && HASHES.indexOf(s) > -1 && !/[?&]gate\b/.test(location.search)){ open(true); return; } } catch (_) {}
    setTimeout(function(){ try { input.focus({ preventScroll: true }); } catch (_) { input.focus(); } }, 500);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
