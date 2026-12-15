/* {{BRAND}} v2 · the page's only JavaScript (2026-10-28). Replaces the React client components (Header, Carousel, Motion)
   so v2 pages can be served as plain HTML without the Next.js runtime. Everything is driven by data attributes:
   - [data-nav]: header; data-scrolled after 12px; drawer [data-drawer] opened by [data-nav-open], closed by [data-nav-close]
     or Escape or widening past 1000px; accordion groups [data-group] (one open at a time).
   - [data-carousel]: [data-track] scrolls one card per [data-dir="-1|1"] button.
   - Motion (only when html.motion, set before paint unless "reduce motion"): [data-reveal] fades in once and starts its
     [data-count] counters; [data-anim] sections get .live while on screen (after load); [data-spot] light follows the
     pointer; [data-tilt] tilts toward it. */
(function () {
  var d = document, root = d.documentElement;

  /* ---- Header ---- */
  var nav = d.querySelector('[data-nav]');
  if (nav) {
    var onScroll = function () { nav.toggleAttribute('data-scrolled', window.scrollY > 12); };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    var drawer = nav.querySelector('[data-drawer]'), burger = nav.querySelector('[data-nav-open]');
    var focusables = function (on) { drawer.querySelectorAll('a,button').forEach(function (el) { el.tabIndex = on ? 0 : -1; }); };
    var setOpen = function (on) {
      drawer.toggleAttribute('data-open', on);
      drawer.setAttribute('aria-hidden', on ? 'false' : 'true');
      burger.setAttribute('aria-expanded', on ? 'true' : 'false');
      root.toggleAttribute('data-nav-lock', on);
      focusables(on);
    };
    if (drawer && burger) {
      focusables(false);
      burger.addEventListener('click', function () { setOpen(true); });
      drawer.querySelector('[data-nav-close]').addEventListener('click', function () { setOpen(false); });
      d.addEventListener('keydown', function (e) { if (e.key === 'Escape' && drawer.hasAttribute('data-open')) setOpen(false); });
      window.addEventListener('resize', function () { if (window.innerWidth > 1000 && drawer.hasAttribute('data-open')) setOpen(false); }, { passive: true });
      var groups = [].slice.call(drawer.querySelectorAll('[data-group]'));
      groups.forEach(function (g) {
        var btn = g.querySelector('button');
        btn.addEventListener('click', function () {
          var was = g.hasAttribute('data-open');
          groups.forEach(function (o) { o.removeAttribute('data-open'); o.querySelector('button').setAttribute('aria-expanded', 'false'); });
          if (!was) { g.setAttribute('data-open', ''); btn.setAttribute('aria-expanded', 'true'); }
        });
      });
    }
  }

  /* ---- Carousels ---- */
  d.querySelectorAll('[data-carousel]').forEach(function (c) {
    var track = c.querySelector('[data-track]');
    c.querySelectorAll('[data-dir]').forEach(function (b) {
      b.addEventListener('click', function () {
        var card = track.firstElementChild;
        var step = card ? card.getBoundingClientRect().width + 24 : track.clientWidth * 0.8;
        track.scrollBy({ left: Number(b.getAttribute('data-dir')) * step, behavior: 'smooth' });
      });
    });
  });

  /* ---- Forms [data-dhp-intake] (2026-11-29, Victor: «conéctale sus formularios») ----
     The page's own script validates first; if it let the submit through (not defaultPrevented), the form is sent as
     JSON to /lead-intake, which forwards it to {{BRAND}}'s Supabase. Fields and mapping per form were set by {{BRAND}}
     (José, 2026-11-28); unknown fields, consent and lang are never sent. Thanks only when the server says forwarded. */
  var INTAKE = {
    'revisar-mi-sede': { contact_type: 'venue_operator', page_key: 'latam_sedes', map: function (v) {
      return { venue_type: v.venue_type, num_locations: v.num_locations, wifi_platform: v.wifi_platform, location: join([v.city, v.country]),
        notes: join([v.notes, v.monthly_visitors && 'Visitantes al mes: ' + v.monthly_visitors], ' · ') };
    } },
    'quiero-ser-socio': { contact_type: 'partner', page_key: 'latam_socios', map: function (v) {
      return { num_locations: v.num_sites, wifi_platform: v.wifi_platform, location: join([v.city, v.country]),
        notes: (v.partner_type ? 'Tipo de socio: ' + v.partner_type + '. ' : '') + (v.notes || '') };
    } },
    'interes-operador': { contact_type: 'carrier', page_key: 'latam_operadores', map: function (v) {
      return { location: v.country, notes: v.interest ? 'Interés: ' + v.interest : '' };
    } }
  };
  function join(a, sep) { return a.filter(function (x) { return x && String(x).trim(); }).join(sep || ', '); }
  d.addEventListener('submit', function (e) {
    var f = e.target;
    if (!f.matches || !f.matches('form[data-dhp-intake]') || e.defaultPrevented) return;
    e.preventDefault();
    if (f.getAttribute('data-sending')) return;
    var v = {};
    new FormData(f).forEach(function (val, k) { if (typeof val === 'string') v[k] = val.trim(); });
    var cfg = INTAKE[f.getAttribute('data-dhp-intake')] || {};
    var body = {
      full_name: v.full_name, email: v.email, company_name: v.company_name, phone: v.whatsapp || v.phone,
      contact_role: v.contact_role, page_key: v.page_key || cfg.page_key || f.getAttribute('data-dhp-intake'),
      contact_type: v.contact_type || cfg.contact_type, page_url: location.href, referrer: d.referrer,
      company_website: v.company_website || ''
    };
    var extra = cfg.map ? cfg.map(v) : { notes: v.notes || v.message };
    for (var k in extra) if (extra[k]) body[k] = extra[k];
    for (k in body) if ((body[k] === undefined || body[k] === '') && k !== 'company_website') delete body[k];
    var en = /^en/i.test(root.lang || ''), btn = f.querySelector('[type=submit]');
    var say = function (msg) {
      var box = f.querySelector('.fm-msg,.dhp-intake-msg');
      if (!box) { box = d.createElement('p'); box.setAttribute('role', 'alert'); box.className = 'dhp-intake-msg'; box.style.cssText = 'margin:12px 0 0;color:color-mix(in srgb, var(--bk-bad) 85%, black);font-size:14px'; (btn ? btn.parentNode : f).appendChild(box); }
      box.textContent = msg;
    };
    f.setAttribute('data-sending', '1');
    if (btn) btn.disabled = true;
    fetch('/lead-intake', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return r.ok && j.ok && j.forwarded !== false ? j : Promise.reject(j); }); })
      .then(function () {
        var t = en ? 'Thank you! We got your details.' : '¡Gracias! Recibimos sus datos.';
        var p = en ? 'We will write to you shortly to set up a call.' : 'Le escribiremos pronto para agendar una llamada.';
        var done = f.querySelector('.fm-done,[data-dhp-done]');
        if (done) {
          [].forEach.call(f.children, function (c) { if (c !== done) { c.hidden = true; c.style.display = "none"; } });
          var h = done.querySelector('h3,h4'), q = done.querySelector('p');
          if (h && !h.textContent.trim()) h.textContent = t;
          if (q && !q.textContent.trim()) q.textContent = p;
          done.hidden = false;
          if (done.focus) done.focus();
        } else {
          var box = d.createElement('div');
          box.setAttribute('role', 'status'); box.tabIndex = -1; box.className = 'dhp-intake-done';
          box.style.cssText = 'display:grid;gap:8px;padding:28px 8px;text-align:center';
          box.innerHTML = '<h3 style="margin:0"></h3><p style="margin:0"></p>';
          box.firstChild.textContent = t; box.lastChild.textContent = p;
          [].forEach.call(f.children, function (c) { c.hidden = true; c.style.display = "none"; });
          f.appendChild(box); box.focus();
        }
      })
      .catch(function (j) {
        f.removeAttribute('data-sending');
        if (btn) btn.disabled = false;
        say(j && j.error === 'rate_limited'
          ? (en ? 'Too many attempts. Please try again in a few minutes.' : 'Demasiados intentos. Intente de nuevo en unos minutos.')
          : (en ? 'We could not send your details. Please try again or book a call.' : 'No pudimos enviar sus datos. Intente de nuevo o agende una llamada.'));
      });
  });

  /* ---- Motion ---- */
  if (!root.classList.contains('motion') || !('IntersectionObserver' in window)) return;
  var count = function (el) {
    var to = Number(el.getAttribute('data-count'));
    if (!isFinite(to)) return;
    var t0 = performance.now();
    var tick = function (t) {
      var k = Math.min(1, (t - t0) / 1600);
      el.textContent = Math.round(to * (1 - Math.pow(1 - k, 4))).toLocaleString('en-US');
      if (k < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  // What is already on screen when the page arrives shows at once (class "now": no fade, counters at their value);
  // the reveal only plays for what scrolls in later (2026-10-28: keeps the first paint still for PageSpeed and visitors).
  var first = true;
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      if (first) e.target.classList.add('now');
      e.target.classList.add('in');
      e.target.querySelectorAll('[data-count]').forEach(first ? function (el) { el.textContent = Number(el.getAttribute('data-count')).toLocaleString('en-US'); } : count);
      io.unobserve(e.target);
    });
    first = false;
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
  d.querySelectorAll('[data-reveal]').forEach(function (el) { io.observe(el); });
  // Looping animations only run while their section is on screen, and only after the page has loaded.
  var live = new IntersectionObserver(function (entries) { entries.forEach(function (e) { e.target.classList.toggle('live', e.isIntersecting); }); });
  var start = function () { setTimeout(function () { d.querySelectorAll('[data-anim]').forEach(function (el) { live.observe(el); }); }, 1200); };
  if (d.readyState === 'complete') start(); else window.addEventListener('load', start, { once: true });

  if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  var raf = 0;
  d.addEventListener('pointermove', function (ev) {
    var t = ev.target, spot = t && t.closest && t.closest('[data-spot]'), tilt = t && t.closest && t.closest('[data-tilt]');
    if (!spot && !tilt) return;
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(function () {
      var r;
      if (spot) {
        r = spot.getBoundingClientRect();
        spot.style.setProperty('--mx', ev.clientX - r.left + 'px');
        spot.style.setProperty('--my', ev.clientY - r.top + 'px');
      }
      if (tilt) {
        r = tilt.getBoundingClientRect();
        var x = (ev.clientX - r.left) / r.width - 0.5, y = (ev.clientY - r.top) / r.height - 0.5;
        tilt.style.setProperty('--rx', (-y * 5).toFixed(2) + 'deg');
        tilt.style.setProperty('--ry', (x * 6).toFixed(2) + 'deg');
        tilt.style.setProperty('--gx', ((x + 0.5) * 100).toFixed(1) + '%');
        tilt.style.setProperty('--gy', ((y + 0.5) * 100).toFixed(1) + '%');
      }
    });
  }, { passive: true });
  d.addEventListener('pointerout', function (ev) {
    var tilt = ev.target && ev.target.closest && ev.target.closest('[data-tilt]');
    if (tilt && !tilt.contains(ev.relatedTarget)) { tilt.style.setProperty('--rx', '0deg'); tilt.style.setProperty('--ry', '0deg'); }
  }, { passive: true });
})();
