/* Shared page script of the LATAM site (latam.brandsolutions.com), as served on 2026-12-08. Internal reference copy.
   Holds the icon list (<i data-i="name">), the entrance animations and the timeline that reads #bk-gantt-data. */
(function(){
/* {{BRAND}} LATAM · interacciones de la portada (réplica de la landing del cliente, 2026-11-16).
   Los textos y cifras NO viven aquí: están en el HTML de cada sección y en el
   bloque JSON (type="application/json") de "Cómo se implementa" (etapas).
   Íconos: <i data-i="nombre"></i> en cualquier sección se cambia por el ícono de esta lista. */
const ICONS = {"arrow-right": "<path d=\"M5 12h14\" /> <path d=\"m12 5 7 7-7 7\" />", "badge-check": "<path d=\"M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z\" /> <path d=\"m9 12 2 2 4-4\" />", "building-2": "<path d=\"M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z\" /> <path d=\"M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2\" /> <path d=\"M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2\" /> <path d=\"M10 6h4\" /> <path d=\"M10 10h4\" /> <path d=\"M10 14h4\" /> <path d=\"M10 18h4\" />", "calendar-clock": "<path d=\"M21 7.5V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.5\" /> <path d=\"M16 2v4\" /> <path d=\"M8 2v4\" /> <path d=\"M3 10h5\" /> <path d=\"M17.5 17.5 16 16.3V14\" /> <circle cx=\"16\" cy=\"16\" r=\"6\" />", "check": "<path d=\"M20 6 9 17l-5-5\" />", "circle-dollar-sign": "<circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8\" /> <path d=\"M12 18V6\" />", "clipboard-check": "<rect width=\"8\" height=\"4\" x=\"8\" y=\"2\" rx=\"1\" ry=\"1\" /> <path d=\"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2\" /> <path d=\"m9 14 2 2 4-4\" />", "clock": "<circle cx=\"12\" cy=\"12\" r=\"10\" /> <polyline points=\"12 6 12 12 16 14\" />", "credit-card": "<rect width=\"20\" height=\"14\" x=\"2\" y=\"5\" rx=\"2\" /> <line x1=\"2\" x2=\"22\" y1=\"10\" y2=\"10\" />", "handshake": "<path d=\"m11 17 2 2a1 1 0 1 0 3-3\" /> <path d=\"m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4\" /> <path d=\"m21 3 1 11h-2\" /> <path d=\"M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3\" /> <path d=\"M3 4h8\" />", "image": "<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\" ry=\"2\" /> <circle cx=\"9\" cy=\"9\" r=\"2\" /> <path d=\"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21\" />", "map-pin": "<path d=\"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0\" /> <circle cx=\"12\" cy=\"10\" r=\"3\" />", "map-pinned": "<path d=\"M18 8c0 3.613-3.869 7.429-5.393 8.795a1 1 0 0 1-1.214 0C9.87 15.429 6 11.613 6 8a6 6 0 0 1 12 0\" /> <circle cx=\"12\" cy=\"8\" r=\"2\" /> <path d=\"M8.714 14h-3.71a1 1 0 0 0-.948.683l-2.004 6A1 1 0 0 0 3 22h18a1 1 0 0 0 .948-1.316l-2-6a1 1 0 0 0-.949-.684h-3.712\" />", "message-circle": "<path d=\"M7.9 20A9 9 0 1 0 4 16.1L2 22Z\" />", "plus": "<path d=\"M5 12h14\" /> <path d=\"M12 5v14\" />", "radio-tower": "<path d=\"M4.9 16.1C1 12.2 1 5.8 4.9 1.9\" /> <path d=\"M7.8 4.7a6.14 6.14 0 0 0-.8 7.5\" /> <circle cx=\"12\" cy=\"9\" r=\"2\" /> <path d=\"M16.2 4.8c2 2 2.26 5.11.8 7.47\" /> <path d=\"M19.1 1.9a9.96 9.96 0 0 1 0 14.1\" /> <path d=\"M9.5 18h5\" /> <path d=\"m8 22 4-11 4 11\" />", "router": "<rect width=\"20\" height=\"8\" x=\"2\" y=\"14\" rx=\"2\" /> <path d=\"M6.01 18H6\" /> <path d=\"M10.01 18H10\" /> <path d=\"M15 10v4\" /> <path d=\"M17.84 7.17a4 4 0 0 0-5.66 0\" /> <path d=\"M20.66 4.34a8 8 0 0 0-11.31 0\" />", "scan-search": "<path d=\"M3 7V5a2 2 0 0 1 2-2h2\" /> <path d=\"M17 3h2a2 2 0 0 1 2 2v2\" /> <path d=\"M21 17v2a2 2 0 0 1-2 2h-2\" /> <path d=\"M7 21H5a2 2 0 0 1-2-2v-2\" /> <circle cx=\"12\" cy=\"12\" r=\"3\" /> <path d=\"m16 16-1.9-1.9\" />", "share-2": "<circle cx=\"18\" cy=\"5\" r=\"3\" /> <circle cx=\"6\" cy=\"12\" r=\"3\" /> <circle cx=\"18\" cy=\"19\" r=\"3\" /> <line x1=\"8.59\" x2=\"15.42\" y1=\"13.51\" y2=\"17.49\" /> <line x1=\"15.41\" x2=\"8.59\" y1=\"6.51\" y2=\"10.49\" />", "shield-check": "<path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\" /> <path d=\"m9 12 2 2 4-4\" />", "signal": "<path d=\"M2 20h.01\" /> <path d=\"M7 20v-4\" /> <path d=\"M12 20v-8\" /> <path d=\"M17 20V8\" /> <path d=\"M22 4v16\" />", "smartphone": "<rect width=\"14\" height=\"20\" x=\"5\" y=\"2\" rx=\"2\" ry=\"2\" /> <path d=\"M12 18h.01\" />", "store": "<path d=\"m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7\" /> <path d=\"M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8\" /> <path d=\"M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4\" /> <path d=\"M2 7h20\" /> <path d=\"M22 7v3a2 2 0 0 1-2 2a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 16 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 12 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 8 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 4 12a2 2 0 0 1-2-2V7\" />", "users": "<path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\" /> <circle cx=\"9\" cy=\"7\" r=\"4\" /> <path d=\"M22 21v-2a4 4 0 0 0-3-3.87\" /> <path d=\"M16 3.13a4 4 0 0 1 0 7.75\" />", "zap": "<path d=\"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z\" />", "hospital": "<path d=\"M12 6v4\" /> <path d=\"M14 14h-4\" /> <path d=\"M14 18h-4\" /> <path d=\"M14 8h-4\" /> <path d=\"M18 12h2a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2h2\" /> <path d=\"M18 22V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v18\" />", "dices": "<rect width=\"12\" height=\"12\" x=\"2\" y=\"10\" rx=\"2\" ry=\"2\" /> <path d=\"m17.92 14 3.5-3.5a2.24 2.24 0 0 0 0-3l-5-4.92a2.24 2.24 0 0 0-3 0L10 6\" /> <path d=\"M6 18h.01\" /> <path d=\"M10 14h.01\" /> <path d=\"M15 6h.01\" /> <path d=\"M18 9h.01\" />", "graduation-cap": "<path d=\"M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z\" /> <path d=\"M22 10v6\" /> <path d=\"M6 12.5V16a6 3 0 0 0 12 0v-3.5\" />", "utensils": "<path d=\"M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2\" /> <path d=\"M7 2v20\" /> <path d=\"M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7\" />", "hotel": "<path d=\"M10 22v-6.57\" /> <path d=\"M12 11h.01\" /> <path d=\"M12 7h.01\" /> <path d=\"M14 15.43V22\" /> <path d=\"M15 16a5 5 0 0 0-6 0\" /> <path d=\"M16 11h.01\" /> <path d=\"M16 7h.01\" /> <path d=\"M8 11h.01\" /> <path d=\"M8 7h.01\" /> <rect x=\"4\" y=\"2\" width=\"16\" height=\"20\" rx=\"2\" />", "ferris-wheel": "<circle cx=\"12\" cy=\"12\" r=\"2\" /> <path d=\"M12 2v4\" /> <path d=\"m6.8 15-3.5 2\" /> <path d=\"m20.7 7-3.5 2\" /> <path d=\"M6.8 9 3.3 7\" /> <path d=\"m20.7 17-3.5-2\" /> <path d=\"m9 22 3-8 3 8\" /> <path d=\"M8 22h8\" /> <path d=\"M18 18.7a9 9 0 1 0-12 0\" />", "database": "<ellipse cx=\"12\" cy=\"5\" rx=\"9\" ry=\"3\" /> <path d=\"M3 5V19A9 3 0 0 0 21 19V5\" /> <path d=\"M3 12A9 3 0 0 0 21 12\" />", "lock": "<rect width=\"18\" height=\"11\" x=\"3\" y=\"11\" rx=\"2\" ry=\"2\" /> <path d=\"M7 11V7a5 5 0 0 1 10 0v4\" />", "rotate-ccw": "<path d=\"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8\" />\n  <path d=\"M3 3v5h5\" />", "circle-check": "<circle cx=\"12\" cy=\"12\" r=\"10\" />\n  <path d=\"m9 12 2 2 4-4\" />"};
/* 2026-12-06: icons added for the /tecnologia/ rebuild (Lucide outline paths) */
Object.assign(ICONS, {
'globe':'<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
'shield':'<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>',
'wifi':'<path d="M12 20h.01"/><path d="M2 8.82a15 15 0 0 1 20 0"/><path d="M5 12.859a10 10 0 0 1 14 0"/><path d="M8.5 16.429a5 5 0 0 1 7 0"/>',
'network':'<rect x="16" y="16" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="9" y="2" width="6" height="6" rx="1"/><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"/><path d="M12 12V8"/>',
'phone':'<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
'key-round':'<path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"/><circle cx="16.5" cy="7.5" r=".5"/>',
'bar-chart-3':'<path d="M3 3v18h18"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',
'user-x':'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="m17 8 5 5"/><path d="m22 8-5 5"/>',
'gauge':'<path d="m12 14 4-4"/><path d="M3.34 19a10 10 0 1 1 17.32 0"/>',
'arrow-up-down':'<path d="m21 16-4 4-4-4"/><path d="M17 20V4"/><path d="m3 8 4-4 4 4"/><path d="M7 4v16"/>',
'radar':'<path d="M19.07 4.93A10 10 0 0 0 6.99 3.34"/><path d="M4 6h.01"/><path d="M2.29 9.62A10 10 0 1 0 21.31 8.35"/><path d="M16.24 7.76A6 6 0 1 0 8.23 16.67"/><path d="M12 18h.01"/><path d="M17.99 11.66A6 6 0 0 1 15.77 16.67"/><circle cx="12" cy="12" r="2"/><path d="m13.41 10.59 5.66-5.66"/>',
'power':'<path d="M12 2v10"/><path d="M18.4 6.6a9 9 0 1 1-12.77.04"/>',
'settings-2':'<path d="M20 7h-9"/><path d="M14 17H5"/><circle cx="17" cy="17" r="3"/><circle cx="7" cy="7" r="3"/>',
'door-closed':'<path d="M18 20V6a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v14"/><path d="M2 20h20"/><path d="M14 12v.01"/>',
'server':'<rect width="20" height="8" x="2" y="2" rx="2"/><rect width="20" height="8" x="2" y="14" rx="2"/><path d="M6 6h.01"/><path d="M6 18h.01"/>',
'list-tree':'<path d="M21 12h-8"/><path d="M21 6H8"/><path d="M21 18h-8"/><path d="M3 6v4c0 1.1.9 2 2 2h3"/><path d="M3 10v6c0 1.1.9 2 2 2h3"/>',
'file-text':'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',
'link':'<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
'book-open':'<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>'
});
const $ = (s, r) => (r || document).querySelector(s);
const root = document.getElementById("root") || document.getElementById("main");
const LANG = /^en/i.test(document.documentElement.lang) ? "en" : "es"; // el marco compartido sirve a / y a /en/
const readJSON = id => { try { return JSON.parse(document.getElementById(id).textContent); } catch (e) { return null; } };
const escH = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
function icon(n, cls){ const b = ICONS[n]; if(!b) return ""; return `<svg class="ic ${cls||""}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${b}</svg>`; }
function paintIcons(r){ r.querySelectorAll("i[data-i]").forEach(el => { const t=document.createElement("span"); t.innerHTML = icon(el.dataset.i, el.className); el.replaceWith(t.firstChild || t); }); }

// ---------- data (editable in the sections) ----------
const GT = readJSON("bk-gantt-data") || {tasks:[], labels:{}, days:28, live:25.5};
const BK = `<span class="av"><img src="${escH(GT.brandIcon||"")}" width="56" height="64" alt="">{{BRAND}}</span>`;
const whoHtml = w => w.type === "brand" ? BK : `<span class="av ${w.type === "car" ? "car" : "ven"}">${escH(w.text)}</span>`;
const TASKS = (GT.tasks || []).map((k, i) => ({ t:k.title, ic:k.icon, who:(k.who||[]).map(whoHtml), s:+k.start, e:+k.end, cls:"b"+(i+1), lab:k.label, tip:k.tip }));
const DAYS = +GT.days || 28, LIVE = +GT.live || 25.5;
const GL = GT.labels || {};

paintIcons(document);
document.querySelectorAll(".gl").forEach(g => { g.style.animationDelay = (-Math.random()*7).toFixed(2)+"s"; g.style.animationDuration = (6+Math.random()*3).toFixed(2)+"s"; });
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

// ---------- no orphans: keep the last five words of every paragraph together ----------
// (all widths are read first, then all texts written: one layout instead of one per paragraph; PageSpeed 2026-11-16)
const orphanJobs = [...document.querySelectorAll("#root > section p")].map(p => {
  const walker=document.createTreeWalker(p, NodeFilter.SHOW_TEXT); let last=null, n; while((n=walker.nextNode())) if(n.textContent.trim()) last=n;
  if(!last) return null; const words=p.textContent.trim().split(/\s+/); if(words.length<9) return null;
  return { last, pw: p.clientWidth };
}).filter(Boolean);
orphanJobs.forEach(({ last, pw }) => {
  let t=last.textContent, c=0;
  const parts=t.split(/(\s+)/); const keep = innerWidth<=760 ? 1 : (pw>=520 ? 4 : (pw>=300 ? 2 : 1)); for(let i=parts.length-1;i>=0 && c<keep;i--){ if(/^\s+$/.test(parts[i]) && i<parts.length-1 && i>0){ parts[i]=" "; c++; } }
  last.textContent=parts.join("");
});
// keep "Wi-Fi" on one line
(function(){ if(!root) return; const w=document.createTreeWalker(root, NodeFilter.SHOW_TEXT); const ns=[]; let n; while((n=w.nextNode())) if(n.textContent.includes("Wi-Fi") && !n.parentElement.closest("script,style,textarea,.nw,.words")) ns.push(n);
  ns.forEach(n=>{ const f=document.createDocumentFragment(); n.textContent.split("Wi-Fi").forEach((s,i,a)=>{ f.appendChild(document.createTextNode(s)); if(i<a.length-1){ const sp=document.createElement("span"); sp.className="nw"; sp.style.whiteSpace="nowrap"; sp.textContent="Wi-Fi"; f.appendChild(sp);} }); n.replaceWith(f); }); })();
let userScrolled = !!window.__lfScrolled; addEventListener("scroll", () => { userScrolled = true; window.__lfScrolled = true; }, {passive:true, once:true});

// ---------- ES / EN: each language is its own page (/ and /en/); the switch keeps the reading position ----------
const RKEY = "bk-lang-pos";
document.querySelectorAll(".lang [data-lang]").forEach(b => b.addEventListener("click", () => {
  if (b.getAttribute("aria-pressed") === "true") return;
  const H = document.documentElement, r = scrollY / Math.max(1, H.scrollHeight - innerHeight);
  try { sessionStorage.setItem(RKEY, JSON.stringify({ r: r, t: Date.now() })); } catch (e) {}
  location.href = b.dataset.href || (b.dataset.lang === "en" ? "/en/" : "/");
}));
(function(){ let p = null; try { p = JSON.parse(sessionStorage.getItem(RKEY) || "null"); sessionStorage.removeItem(RKEY); } catch (e) {}
  if (!p || Date.now() - p.t > 15000 || !(p.r > 0) || location.hash) return;
  const go = () => { const H = document.documentElement; scrollTo(0, p.r * (H.scrollHeight - innerHeight)); };
  requestAnimationFrame(go); addEventListener("load", go, { once: true }); })();

// ---------- mobile menu (same links as the desktop menu) ----------
(function(){
  const btn = $(".mnav-btn"), panel = $("#mnav"), nav = $(".top .nav");
  if (!btn || !panel || !nav) return;
  if (LANG === "en") { btn.dataset.open = "Open menu"; btn.dataset.close = "Close menu"; btn.setAttribute("aria-label", "Open menu"); panel.setAttribute("aria-label", "Menu"); nav.setAttribute("aria-label", "Main"); }
  panel.innerHTML = nav.innerHTML;
  const set = on => { btn.setAttribute("aria-expanded", String(on)); panel.hidden = !on; btn.setAttribute("aria-label", on ? (btn.dataset.close || "Cerrar menú") : (btn.dataset.open || "Abrir menú")); };
  btn.addEventListener("click", () => set(panel.hidden));
  panel.addEventListener("click", e => { if (e.target.closest("a")) set(false); });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && !panel.hidden) { set(false); btn.focus(); } });
  document.addEventListener("click", e => { if (!panel.hidden && !e.target.closest(".top")) set(false); });
  addEventListener("resize", () => { if (innerWidth > 920 && !panel.hidden) set(false); });
})();

// ---------- word entrance ----------
document.querySelectorAll(".words .gl").forEach(g => { const n=g.nextSibling; if (n && n.nodeType===3 && /^[.,;:]/.test(n.textContent)){ const w=document.createElement("span"); w.className="gl-wrap"; w.style.whiteSpace="nowrap"; g.replaceWith(w); w.appendChild(g); w.appendChild(document.createTextNode(n.textContent[0])); n.textContent=n.textContent.slice(1); } });
document.querySelectorAll(".words").forEach(h => {
  let i = 0;
  const wrap = node => {
    [...node.childNodes].forEach(n => {
      if (n.nodeType === 3){
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(p => { if (!p) return; if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(p)); return; }
          const s=document.createElement("span"); s.className="w"; s.textContent=p; s.style.transitionDelay=(i++*55)+"ms"; frag.appendChild(s); });
        n.replaceWith(frag);
      } else if (n.nodeType === 1 && (n.classList.contains("gl")||n.classList.contains("gl-wrap"))) { n.classList.add("w"); n.style.transitionDelay=(i++*55)+"ms"; }
    });
  };
  wrap(h);
});
// titles never end in a lone word (round 8): the last two words stay together
document.querySelectorAll("#root > section :is(h1,h2,h3)").forEach(h => {
  if (h.querySelector(".nw-tail")) return;
  const ws = h.querySelectorAll(".w");
  if (ws.length >= 3) {
    const a = ws[ws.length-2], b = ws[ws.length-1]; if (a.parentNode !== b.parentNode) return;
    const r = document.createRange(); r.setStartBefore(a); r.setEndAfter(b);
    const s = document.createElement("span"); s.className = "nw-tail"; s.style.whiteSpace = "nowrap"; s.appendChild(r.extractContents()); r.insertNode(s);
  } else if (!ws.length) {
    let t = h.lastChild; while (t && t.nodeType !== 3) t = t.previousSibling;
    if (t) { const i = t.data.trimEnd().lastIndexOf(" "); if (i > 0) t.data = t.data.slice(0, i) + "\u00a0" + t.data.slice(i + 1); }
  }
});
// headings never spill out of their column (2026-12-08): if the glued last words or a highlighted phrase are wider than the heading, they wrap
function fitHeads(){ document.querySelectorAll("#root > section :is(h1,h2,h3)").forEach(h => { const runs = h.querySelectorAll(".nw-tail,.gl-wrap,.gl"); if (!runs.length) return; runs.forEach(r => { r.style.whiteSpace = "nowrap"; }); if (h.scrollWidth > h.clientWidth + 1) runs.forEach(r => { r.style.whiteSpace = "normal"; r.style.webkitBoxDecorationBreak = "clone"; r.style.boxDecorationBreak = "clone"; }); }); }
fitHeads(); if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitHeads); addEventListener("load", fitHeads, { once: true });
let fhT = null; addEventListener("resize", () => { clearTimeout(fhT); fhT = setTimeout(fitHeads, 150); }, { passive: true });
window.__fitHeads = fitHeads;
const once = (el, fn, th) => {
  if (!el) return;
  if (!("IntersectionObserver" in window)) return fn();
  let inView=false, done=false;
  const fire=()=>{ if(!done && inView && userScrolled){ done=true; o.disconnect(); fn(); } };
  const o=new IntersectionObserver(es=>{ inView=es[0].isIntersecting; fire(); },{threshold:th||.3, rootMargin:"0px 0px -22% 0px"});
  o.observe(el); addEventListener("scroll", fire, {passive:true});
};
if (!reduce && "IntersectionObserver" in window){
  // The hero shows from the first paint, without entrance motion (its text is the LCP on mobile; PageSpeed 2026-11-16).
  document.querySelectorAll(".hero .rise,.hero .words").forEach(el => el.classList.add("on"));
  document.documentElement.classList.add("js-anim");
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting){ e.target.classList.add("on"); io.unobserve(e.target); } }), {threshold:.2, rootMargin:"0px 0px -18% 0px"});
  const groups = new Map();
  document.querySelectorAll(".rise,.words").forEach(el => {
    if (el.closest(".hero")) return;
    if (el.classList.contains("rise")){ const p = el.parentElement; const k = (groups.get(p)||0); groups.set(p,k+1); el.style.transitionDelay = (k*110)+"ms"; }
    io.observe(el);
  });
}

// ---------- arriving with #section (e.g. /sedes → /#sedes): show that block at once and land exactly on it ----------
(function(){
  const id = location.hash.slice(1).replace(/[^a-zA-Z0-9_-]/g, ""); const el = id && document.getElementById(id);
  if (!el) return;
  if (el.classList.contains("rise")) { el.style.transitionDelay = "0ms"; el.classList.add("on"); }
  // re-land while fonts/images settle, until the visitor moves the page themselves
  let moved = false; ["wheel", "touchstart", "keydown", "mousedown"].forEach(t => addEventListener(t, () => { moved = true; }, { once: true, passive: true }));
  const go = () => { if (!moved) el.scrollIntoView(); };
  requestAnimationFrame(go); addEventListener("load", () => setTimeout(go, 50), { once: true });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(go);
  [600, 1500, 3000].forEach(ms => setTimeout(go, ms));
})();

// ---------- counters ----------
function countUp(el){
  const end=+el.dataset.count, suf=el.dataset.suffix||"", dec=+(el.dataset.dec||0);
  const fmt = v => (dec ? (LANG==="es" ? v.toFixed(dec).replace(".",",") : v.toFixed(dec)) : String(Math.round(v))) + suf;
  if (reduce){ el.textContent=fmt(end); return; }
  const t0=performance.now(), d=1500;
  (function f(t){ const p=Math.min(1,(t-t0)/d); el.textContent=fmt(end*(1-Math.pow(1-p,3))); if(p<1) requestAnimationFrame(f); })(t0);
}
document.querySelectorAll(".stat [data-count]").forEach(el => once(el, () => setTimeout(()=>countUp(el), 300), .9));

// ---------- capacity bar sequence ----------
const cap = document.getElementById("cap");
if (cap) {
const segUse=cap.querySelector(".s-use"), segLf=cap.querySelector(".s-lf"), segHead=cap.querySelector(".s-head"), br=cap.querySelector(".idlebr");
const steps=[...cap.querySelectorAll(".cstep")];
let capT=[];
function runCap(){
  capT.forEach(clearTimeout); capT=[];
  [segUse,segLf,segHead,br].forEach(x=>x.classList.add("pre")); steps.forEach(s=>s.classList.remove("act"));
  if (reduce){ [segUse,segLf,segHead,br].forEach(x=>x.classList.remove("pre")); steps.forEach(s=>s.classList.add("act")); return; }
  const at=(ms,fn)=>capT.push(setTimeout(fn,ms));
  at(400,()=>{segUse.classList.remove("pre"); steps[0].classList.add("act");});
  at(1700,()=>br.classList.remove("pre"));
  at(2700,()=>{segLf.classList.remove("pre"); steps[0].classList.remove("act"); steps[1].classList.add("act");});
  at(3900,()=>{segHead.classList.remove("pre"); steps[1].classList.remove("act"); steps[2].classList.add("act");});
  at(5600,()=>steps.forEach(s=>s.classList.add("act")));
}
const capFrame = cap.querySelector(".frame"), segs=[segUse,segLf,segHead];
const capHi = k => { cap.classList.toggle("linked", k!==null); segs.forEach((s,i)=>s.classList.toggle("hl", i===k)); steps.forEach((s,i)=>s.classList.toggle("hl", i===k)); };
[...segs, ...steps].forEach(el => { const k=+el.dataset.k; el.addEventListener("mouseenter",()=>capHi(k)); el.addEventListener("focus",()=>capHi(k)); el.addEventListener("mouseleave",()=>capHi(null)); el.addEventListener("blur",()=>capHi(null)); });
(function gateCap(){
  if (!("IntersectionObserver" in window)) return runCap();
  let done=false, inView=false;
  const fire=()=>{ if(!done && inView && userScrolled){ done=true; o.disconnect(); setTimeout(runCap, 250); } };
  const o=new IntersectionObserver(es=>{ inView=es[0].isIntersecting; fire(); },{threshold:1, rootMargin:"0px 0px -30% 0px"});
  o.observe(capFrame); addEventListener("scroll", fire, {passive:true});
})();
const capReplay = document.getElementById("cap-replay"); if (capReplay) capReplay.onclick = runCap;
}

// ---------- gantt ----------
const gBody = document.getElementById("g-body");
if (gBody && TASKS.length) {
TASKS.forEach((k,i) => {
  const left = document.createElement("div"); left.className="g-task";
  left.innerHTML = `<b><span class="chk" id="chk${i}"></span>${icon(k.ic)}${escH(k.t)}</b><span class="whos">${k.who.join("")}</span>`;
  const lane = document.createElement("div"); lane.className="g-lane";
  lane.innerHTML = `<div class="tl"></div>${i===TASKS.length-1?`<div class="livemark" id="g-flag" style="left:${LIVE/DAYS*100}%"><span class="lm-dot">${icon("check")}</span><span class="lm-t">${escH(GL.venueLive)}</span></div>`:""}<div class="bar ${k.cls}" id="bar${i}" tabindex="0" style="left:${k.s/DAYS*100}%"><span class="bl">${escH(k.lab)}</span><span class="bav">${k.who.join("")}</span><span class="btip"><b>${escH(k.t)} · ${escH(k.lab)}</b>${escH(k.tip)}</span></div>`;
  gBody.appendChild(left); gBody.appendChild(lane);
});
const tls = [...document.querySelectorAll("#gantt .tl")]; const tlLabel = document.querySelector("#gantt .g-weeks .tl span");
const gDay=document.getElementById("g-day"), gFlag=document.getElementById("g-flag"), gStatus=document.getElementById("g-status");
let gTimer=null, gDayNow=0, laneW=0, need=[];
// a bar is never narrower than its text ("2 a 3 días" in a 3-day bar on a tablet); one that would pass the "live" line grows to the left
function measure(){
  const ln = gBody.querySelector(".g-lane"); laneW = ln ? ln.clientWidth : 0;
  need = TASKS.map((k,i) => { const b=document.getElementById("bar"+i), l=b.querySelector(".bl"); if (!l || getComputedStyle(l).display==="none") return 0;
    const cs=getComputedStyle(b); return Math.ceil(l.scrollWidth + parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight) + parseFloat(cs.borderLeftWidth) + parseFloat(cs.borderRightWidth)); });
}
function setDay(day){
  gDayNow = day;
  const d=Math.min(day,LIVE);
  tls.forEach(t => t.style.left = (d/DAYS*100)+"%");
  tlLabel.textContent = String(Math.floor(d));
  gDay.textContent = (GL.day || "Día") + " " + (d<0.5 ? 0 : Math.floor(d));
  TASKS.forEach((k,i)=>{
    const bEl=document.getElementById("bar"+i); bEl.style.width = day>=k.s ? ((Math.min(day,k.e)-k.s)/DAYS*100)+"%" : "0"; bEl.style.visibility = day>k.s ? "visible" : "hidden";
    document.getElementById("chk"+i).classList.toggle("on", day>=k.e);
  });
  gFlag.classList.toggle("on", day>=LIVE); gStatus.textContent = day>=LIVE ? GL.live : GL.inProgress; gStatus.classList.toggle("live", day>=LIVE);
}
function runGantt(){
  clearTimeout(gTimer);
  TASKS.forEach((k,i)=>{ const b=document.getElementById("bar"+i); b.style.transition="none"; b.style.width="0"; b.offsetWidth; b.style.transition=""; });
  measure(); setDay(0);
  if (reduce){ setDay(LIVE); return; }
  const slowFrom = TASKS[2] ? TASKS[2].s : 6, slowTo = TASKS[2] ? TASKS[2].e : 23.5;
  let day=0;
  gTimer=setTimeout(function tick(){ day=Math.min(LIVE, day+((day>=slowFrom&&day<slowTo)?0.25:0.125)); setDay(day); if(day<LIVE) gTimer=setTimeout(tick,40); }, 600);
}
once(document.getElementById("gantt"), runGantt, .5);
let gRz=null; addEventListener("resize", () => { clearTimeout(gRz); gRz=setTimeout(() => { measure(); setDay(gDayNow); }, 150); }, {passive:true});
const gReplay = document.getElementById("g-replay"); if (gReplay) gReplay.onclick = runGantt;
}

// ---------- atlas ----------
const atlas=document.getElementById("atlas"), amap=document.getElementById("atlas-map"), tip=document.getElementById("atlas-tip");
if (atlas) {
const VIS = {}; atlas.querySelectorAll(".crow").forEach(r => VIS[r.dataset.k] = {name:r.querySelector("b").textContent, v:r.querySelector(".v,.mxv").textContent});
function hi(k){
  atlas.classList.toggle("focus", !!k);
  atlas.querySelectorAll("[data-k]").forEach(e => e.classList.toggle("hi", e.dataset.k===k));
  if(!k || !VIS[k]){ tip.style.display="none"; return; }
  const pin = atlas.querySelector(`.pin[data-k="${k}"]`);
  const pb = pin.getBoundingClientRect(), mb = amap.getBoundingClientRect();
  tip.innerHTML = `<b>${escH(VIS[k].name)}</b>${escH(VIS[k].v)} ${escH(atlas.dataset.tip || "")}`;
  tip.style.display="block";
  tip.style.left = Math.min(mb.width-190, pb.left-mb.left+14)+"px"; tip.style.top = (pb.top-mb.top-10)+"px";
}
atlas.querySelectorAll("[data-k]").forEach(e => { e.addEventListener("mouseenter", () => hi(e.dataset.k)); e.addEventListener("focus", () => hi(e.dataset.k)); });
atlas.addEventListener("mouseleave", () => hi(null));
const runthe tool = () => {
  atlas.querySelectorAll(".arc").forEach((a,i) => { if(reduce){ a.classList.remove("draw"); return; } a.style.animationDelay = (i*180)+"ms"; a.classList.add("on"); });
  atlas.querySelectorAll(".crow .bar2 i").forEach((b,i) => setTimeout(()=> b.style.width = b.dataset.w+"%", reduce?0:i*120));
};
once(atlas, runthe tool, .35);
}

// ---------- pieces ----------
const pieces=document.getElementById("pieces");
if (pieces) { if (reduce) pieces.classList.remove("pre"); else once(pieces, () => pieces.classList.remove("pre"), .4); }
})();
