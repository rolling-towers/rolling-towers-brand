/* Theme switch + navbar behavior, U.S. port of the LATAM header (canonical 2026-12-13). */

/* Theme (LATAM canon 2026-12-06): apply the saved theme before paint; the .thm button toggles and remembers it. */
(function(){var H=document.documentElement,K="bk-theme",t=null;try{t=localStorage.getItem(K)}catch(e){}
var mq=window.matchMedia&&matchMedia("(prefers-color-scheme: dark)");
if(t==="dark"||t==="light")H.setAttribute("data-theme",t);else H.setAttribute("data-theme",mq&&mq.matches?"dark":"light");
function sync(){var d=H.getAttribute("data-theme")==="dark";document.querySelectorAll(".thm").forEach(function(b){b.setAttribute("aria-pressed",String(d));b.setAttribute("aria-label",d?"Switch to light mode":"Switch to dark mode")})}
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest(".thm");if(!b)return;var n=H.getAttribute("data-theme")==="dark"?"light":"dark";H.setAttribute("data-theme",n);try{localStorage.setItem(K,n)}catch(x){}sync()});
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",sync);else sync();})();


(function(){
var BOOK="{{URL}}", S="{{URL}}";
/* any older booking link left in the page points to the current one */
var fixBook=function(){document.querySelectorAll('a[href*="{{BOOKING_URL}}"]').forEach(function(a){a.href=BOOK})};
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",fixBook);else fixBook();
/* Character colors [color, tint]: Industries wear the venue (sede) color, Partners the partner (socio) color; the rest stay {{BRAND}} blue. */
var PC={industries:["color-mix(in srgb, var(--bk-char-a-soft) 75%, black)","color-mix(in srgb, var(--bk-char-a-strong) 10%, white)"],partners:["color-mix(in srgb, var(--bk-char-b-soft) 65%, black)","color-mix(in srgb, var(--bk-char-b-strong) 10%, white)"]};
var ICO={
 hex:'<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>',
 router:'<rect width="20" height="8" x="2" y="14" rx="2"/><path d="M6.01 18H6"/><path d="M10.01 18H10"/><path d="M15 10v4"/><path d="M17.84 7.17a4 4 0 0 0-5.66 0"/><path d="M20.66 4.34a8 8 0 0 0-11.31 0"/>',
 signal:'<path d="M2 20h.01"/><path d="M7 20v-4"/><path d="M12 20v-8"/><path d="M17 20V8"/><path d="M22 4v16"/>',
 utensils:'<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/>',
 tv:'<rect width="20" height="15" x="2" y="7" rx="2" ry="2"/><polyline points="17 2 12 7 7 2"/>',
 bag:'<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>',
 activity:'<path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"/>',
 bed:'<path d="M2 4v16"/><path d="M2 8h18a2 2 0 0 1 2 2v10"/><path d="M2 17h20"/><path d="M6 8v9"/>',
 music:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
 dice:'<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><path d="M16 8h.01"/><path d="M8 8h.01"/><path d="M8 16h.01"/><path d="M16 16h.01"/><path d="M12 12h.01"/>',
 building:'<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/>',
 calendar:'<path d="M21 7.5V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.5"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h5"/><path d="M17.5 17.5 16 16.3V14"/><circle cx="16" cy="16" r="6"/>',
 cap:'<path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>',
 plus:'<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M12 8v8"/><path d="M8 12h8"/>',
 users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
 plane:'<path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/>',
 pin:'<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',
 handshake:'<path d="m11 17 2 2a1 1 0 1 0 3-3"/><path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4"/><path d="m21 3 1 11h-2"/><path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3"/><path d="M3 4h8"/>',
 info:'<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
 mail:'<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
 badge:'<path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"/><path d="m9 12 2 2 4-4"/>',
 book:'<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
 play:'<polygon points="6 3 20 12 6 21 6 3"/>',
 file:'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',
 help:'<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>'
};
var svg=function(k){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(ICO[k]||"")+"</svg>"};
/* Menu data: [title, description, link, icon]. A top item with href AND items: click opens the page, hover opens the panel. */
var MENU=[
 {k:"solutions",t:"Solutions",href:S+"/brandconnect/",items:[["Menu item 1","Short one-line description",S+"/page-1/","hex"],["Menu item 2","Short one-line description",S+"/page-2/","router"],["Menu item 3","Short one-line description",S+"/page-3/","signal"]]},
 {k:"industries",t:"Industries",href:S+"/restaurants/",items:[["Menu item 4",S+"/page-4/","utensils"],["Menu item 5",S+"/page-5/","tv"],["Menu item 6",S+"/page-6/","bag"],["Menu item 7",S+"/page-7/","activity"],["Menu item 8",S+"/page-8/","bed"],["Menu item 9",S+"/page-9/","music"],["Menu item 10",S+"/page-10/","dice"],["Menu item 11",S+"/page-11/","building"],["Menu item 12",S+"/page-12/","calendar"],["Menu item 13",S+"/page-13/","cap"],["Menu item 14",S+"/page-14/","plus"],["Menu item 15",S+"/page-15/","users"],["Menu item 16",S+"/page-16/","plane"]]},
 {k:"cases",t:"Case Studies",href:S+"/case-studies/",all:["Menu item 17",S+"/page-17/"],items:[["Menu item 18","Short one-line description",S+"/page-18/","bed"],["Menu item 19","Short one-line description",S+"/page-19/","activity"],["Menu item 20","Short one-line description",S+"/page-20/","music"],["Menu item 21","Short one-line description",S+"/page-21/","utensils"],["Menu item 22","Short one-line description",S+"/page-22/","music"],["Menu item 23","Short one-line description",S+"/page-23/","users"],["Menu item 24","Short one-line description",S+"/page-24/","bag"],["Menu item 25","Short one-line description",S+"/page-25/","utensils"],["Menu item 26","Short one-line description",S+"/page-26/","users"],["Menu item 27","Short one-line description",S+"/page-27/","building"],["Menu item 28","Short one-line description",S+"/page-28/","pin"]]},
 {k:"partners",t:"Partners",href:S+"/partners-hub/",items:[["Menu item 29","Short one-line description",S+"/page-29/","handshake"],["Menu item 30","Short one-line description",S+"/page-30/","router"],["Menu item 31","Short one-line description",S+"/page-31/","building"]]},
 {k:"about",t:"About",href:S+"/about-us/",items:[["Menu item 32","Short one-line description",S+"/page-32/","info"],["Menu item 33","Short one-line description",S+"/page-33/","users"],["Menu item 34","Short one-line description",S+"/page-34/","mail"]]},
 {k:"resources",t:"Resources",href:S+"/faq/",items:[["Menu item 35","Short one-line description",S+"/page-35/","badge"],["Menu item 36","Short one-line description",S+"/page-36/","book"],["Menu item 37","Short one-line description",S+"/page-37/","play"],["Technical Docs","Standards, security and setup","{{URL}}","file"],["Menu item 38","Short one-line description",S+"/page-38/","help"]]}
];
var esc=function(s){return String(s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})};
var ext=function(h){return /^https?:/.test(h)&&h.indexOf("brandsolutions.com")<0};
var pcs=function(k){var c=PC[k];return c?"--pc:"+c[0]+";--pct:"+c[1]+";":""};
var nav=document.getElementById("nav"),links=document.getElementById("bkn-links"),glide=document.getElementById("bkn-glide"),mega=document.getElementById("bkn-mega"),sheet=document.getElementById("bkn-sheet"),menuBtn=document.getElementById("bkn-menu"),prog=document.getElementById("bkn-prog");
if(!nav)return;
var chev='<svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><path d="M2 3.5 5 6.5 8 3.5" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>';
var path=location.pathname;
MENU.forEach(function(m){var el=document.createElement("a");el.href=m.href;el.setAttribute("aria-expanded","false");el.setAttribute("aria-haspopup","true");el.innerHTML=esc(m.t)+" "+chev;el.className="it";el.dataset.m=m.k;
 if(m.k==="cases"){var mark=function(){if(/case-studies/.test(path)||document.querySelector('main[id^="bk-cs-"]'))el.classList.add("cur")};if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",mark);else mark()}
 links.appendChild(el);});
var byK={};MENU.forEach(function(m){byK[m.k]=m});
var openKey=null,closeT;
function moveGlide(b){glide.style.left=b.offsetLeft+"px";glide.style.width=b.offsetWidth+"px";glide.style.opacity=1}
function setExp(k){links.querySelectorAll(".it").forEach(function(x){x.setAttribute("aria-expanded",String(x.dataset.m===k))})}
function item(it,i){return '<a href="'+esc(it[2])+'"'+(ext(it[2])?' target="_blank" rel="noopener"':"")+' style="--i:'+i+'"><span class="ic">'+svg(it[3])+'</span><span class="tx">'+esc(it[0])+(it[1]?"<small>"+esc(it[1])+"</small>":"")+'</span><svg class="mar" width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 6h6M6.5 3.2 9.3 6 6.5 8.8" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg></a>'}
function showMega(k,btn){clearTimeout(closeT);var m=byK[k];if(!m||!m.items){mega.classList.remove("show");openKey=null;setExp(null);return}
 var same=openKey===k&&mega.classList.contains("show");openKey=k;var n=m.items.length,mode=n<=5?"drop":n<=8?"two":"three",W={drop:360,two:560,three:840}[mode];
 if(!same){mega.className="mega "+mode;mega.innerHTML="<h4>"+esc(m.t)+'</h4><div class="mgrid">'+m.items.map(item).join("")+"</div>"+(m.all?'<a class="mall" href="'+esc(m.all[1])+'">'+esc(m.all[0])+' <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 6h6M6.5 3.2 9.3 6 6.5 8.8" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg></a>':"");}
 var c=PC[k];if(c){mega.style.setProperty("--pc",c[0]);mega.style.setProperty("--pct",c[1])}else{mega.style.removeProperty("--pc");mega.style.removeProperty("--pct")}
 var nr=nav.getBoundingClientRect(),br=btn.getBoundingClientRect();
 var left=mode==="three"?(nr.width-W)/2:br.left-nr.left-8;left=Math.max(8,Math.min(nr.width-W-8,left));
 mega.style.width=W+"px";mega.style.left=left+"px";
 requestAnimationFrame(function(){mega.classList.add("show")});setExp(k)}
function closeMega(){mega.classList.remove("show");openKey=null;setExp(null)}
function hideMega(){closeT=setTimeout(function(){closeMega();glide.style.opacity=0},180)}
links.querySelectorAll(".it").forEach(function(b){
 b.addEventListener("mouseenter",function(){moveGlide(b);showMega(b.dataset.m,b)});
 b.addEventListener("focus",function(){moveGlide(b)});
 b.addEventListener("click",function(e){if(window.matchMedia("(hover:none)").matches&&openKey!==b.dataset.m){e.preventDefault();moveGlide(b);showMega(b.dataset.m,b)}});
 b.addEventListener("keydown",function(e){if(e.key==="ArrowDown"){e.preventDefault();moveGlide(b);showMega(b.dataset.m,b);var f=mega.querySelector("a");if(f)setTimeout(function(){f.focus()},60)}});
});
nav.addEventListener("mouseleave",hideMega);mega.addEventListener("mouseenter",function(){clearTimeout(closeT)});
mega.addEventListener("click",function(e){if(e.target.closest("a"))closeMega()});
document.addEventListener("click",function(e){if(openKey&&!e.target.closest("#nav")){closeMega();glide.style.opacity=0}});
/* scrolled state, reading progress, more body over photos; dark-hero state before scrolling */
function lum(c){var m=c.match(/rgba?\(([^)]+)\)/);if(!m)return null;var p=m[1].split(",").map(parseFloat);if(p.length>3&&p[3]<.35)return null;return (0.2126*p[0]+0.7152*p[1]+0.0722*p[2])/255}
function under(){var r=nav.getBoundingClientRect(),y=Math.round(r.bottom+6),x=Math.round(r.left+r.width*.5),els=document.elementsFromPoint?document.elementsFromPoint(x,y):[];
 for(var i=0;i<els.length;i++){var e=els[i];if(e.closest("#nav,#bkn-sheet,#lfpv"))continue;var img=e.tagName==="IMG"||e.tagName==="VIDEO";
  for(var el=e;el&&el!==document.documentElement;el=el.parentElement){var cs=getComputedStyle(el),L=lum(cs.backgroundColor);if(L===null&&cs.backgroundImage.indexOf("gradient")>-1){var g=cs.backgroundImage.match(/rgba?\([^)]+\)/);if(g)L=lum(g[0])}if(L!==null)return {dark:L<.42,img:img}}
  return {dark:false,img:img}}return {dark:false,img:false}}
var tick=false;function onScroll(){if(tick)return;tick=true;requestAnimationFrame(function(){tick=false;var s=scrollY>24,H=document.documentElement,u=under();nav.classList.toggle("scrolled",s);nav.classList.toggle("ondark",s&&(u.dark||u.img));nav.classList.toggle("overdark",!s&&u.dark&&!H.classList.contains("bkn-open"));prog.style.setProperty("--p",Math.min(1,Math.max(0,scrollY/Math.max(1,H.scrollHeight-innerHeight))).toFixed(4))})}
addEventListener("scroll",onScroll,{passive:true});addEventListener("resize",onScroll,{passive:true});onScroll();setTimeout(onScroll,300);
new MutationObserver(onScroll).observe(document.documentElement,{attributes:true,attributeFilter:["data-theme"]});
/* phone sheet */
var arrow='<svg width="16" height="16" viewBox="0 0 14 14" aria-hidden="true"><path d="M3 7h8M7.5 3.5 11 7l-3.5 3.5" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/></svg>';
sheet.innerHTML=MENU.map(function(m,i){var d=' style="'+pcs(m.k)+'transition-delay:'+(80+i*50)+'ms"';
 return "<details"+d+"><summary>"+esc(m.t)+'</summary><div class="sub">'+m.items.map(function(it){return '<a href="'+esc(it[2])+'"'+(ext(it[2])?' target="_blank" rel="noopener"':"")+'><span class="ic">'+svg(it[3])+"</span><span>"+esc(it[0])+(it[1]?"<small>"+esc(it[1])+"</small>":"")+"</span></a>"}).join("")+"</div></details>"}).join("")+
 '<div class="lang2" role="group" aria-label="Language" style="transition-delay:'+(100+MENU.length*50)+'ms"><a href="'+S+'/" aria-current="true">English</a><a href="{{URL}}" hreflang="es" lang="es">Español</a></div>'+
 '<div class="cta" style="transition-delay:'+(140+MENU.length*50)+'ms"><a href="'+BOOK+'" target="_blank" rel="noopener">Book a short call<span>'+arrow+"</span></a></div>";
function setOpen(o){document.documentElement.classList.toggle("bkn-open",o);if(o)nav.classList.remove("overdark");else onScroll();menuBtn.setAttribute("aria-expanded",String(o));menuBtn.setAttribute("aria-label",o?"Close menu":"Open menu")}
menuBtn.addEventListener("click",function(){setOpen(!document.documentElement.classList.contains("bkn-open"))});
sheet.addEventListener("click",function(e){if(e.target.closest("a"))setOpen(false)});
addEventListener("keydown",function(e){if(e.key==="Escape"){closeMega();setOpen(false)}});
addEventListener("resize",function(){if(innerWidth>=1080)setOpen(false)},{passive:true});
})();
