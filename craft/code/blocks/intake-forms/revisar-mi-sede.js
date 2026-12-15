/* ---- page script 7 (4013 characters), sits inside the block; names this block through: bk-form, fm-next, chip-o, dd-btn, dd-list, fm-q, fm-step, fsel, gd-btn, gd-list ---- */
(function(){var F=document.getElementById("bk-form");if(!F)return;
var CK='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';
var all=[];
function closeAll(ex){all.forEach(function(d){if(d!==ex)d.close(true)})}
[].slice.call(F.querySelectorAll("select[data-for]")).forEach(function(s){
 var w=s.parentNode;s.classList.add("gd-native");s.tabIndex=-1;s.setAttribute("aria-hidden","true");
 var b=document.createElement("button");b.type="button";b.className="gd-btn";b.id=s.id+"-b";b.setAttribute("aria-haspopup","listbox");b.setAttribute("aria-expanded","false");
 var ph=s.options[0]?s.options[0].text:"";b.innerHTML='<span class="gd-val">'+ph+'</span>';
 var lab=F.querySelector('label[for="'+s.id+'"]');if(lab)lab.htmlFor=b.id;
 var ul=document.createElement("ul");ul.className="gd-list";ul.setAttribute("role","listbox");ul.hidden=true;if(lab)ul.setAttribute("aria-label",lab.textContent.replace("*","").trim());
 [].slice.call(s.options).forEach(function(o){if(o.disabled)return;var li=document.createElement("li");li.setAttribute("role","option");li.tabIndex=-1;li.dataset.v=o.value;li.setAttribute("aria-selected","false");li.innerHTML="<span></span>"+CK;li.firstChild.textContent=o.text;ul.appendChild(li)});
 w.insertBefore(b,s);w.appendChild(ul);
 var opts=[].slice.call(ul.children);
 var api={close:function(silent){if(ul.hidden)return;ul.hidden=true;w.classList.remove("open");b.setAttribute("aria-expanded","false");if(!silent)b.focus()}};all.push(api);
 function open(){closeAll(api);ul.hidden=false;w.classList.add("open");b.setAttribute("aria-expanded","true");var c=ul.querySelector('[aria-selected="true"]')||opts[0];if(c){c.focus({preventScroll:true});c.scrollIntoView({block:"nearest"})}}
 function pick(li){opts.forEach(function(x){x.setAttribute("aria-selected",String(x===li))});b.firstChild.textContent=li.firstChild.textContent;b.classList.add("has");s.value=li.dataset.v;s.dispatchEvent(new Event("change",{bubbles:true}));api.close()}
 b.addEventListener("click",function(){ul.hidden?open():api.close()});
 b.addEventListener("keydown",function(e){if(e.key==="ArrowDown"||e.key==="ArrowUp"){e.preventDefault();open()}});
 ul.addEventListener("click",function(e){var li=e.target.closest("li");if(li)pick(li)});
 ul.addEventListener("keydown",function(e){var i=opts.indexOf(document.activeElement);
  if(e.key==="ArrowDown"){e.preventDefault();opts[Math.min(opts.length-1,i+1)].focus()}
  else if(e.key==="ArrowUp"){e.preventDefault();opts[Math.max(0,i-1)].focus()}
  else if(e.key==="Home"){e.preventDefault();opts[0].focus()}else if(e.key==="End"){e.preventDefault();opts[opts.length-1].focus()}
  else if(e.key==="Enter"||e.key===" "){e.preventDefault();if(i>-1)pick(opts[i])}
  else if(e.key==="Escape"){e.preventDefault();api.close()}else if(e.key==="Tab"){api.close(true)}
  else if(e.key.length===1){var k=e.key.toLowerCase(),m=opts.filter(function(o){return o.textContent.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").charAt(0)===k});if(m.length)m[(m.indexOf(document.activeElement)+1)%m.length].focus()}});
 s.addEventListener("change",function(){var g=F.querySelector('.chips[data-name="'+s.dataset.for+'"]');if(!g)return;[].slice.call(g.querySelectorAll(".chip-o")).some(function(x){if(x.getAttribute("data-v")===s.value){x.click();return true}})});
});
document.addEventListener("click",function(e){if(!e.target.closest(".fsel"))closeAll()});
var dd=F.querySelector(".dd");if(dd){new MutationObserver(function(){dd.classList.toggle("open",!dd.querySelector(".dd-list").hidden)}).observe(dd.querySelector(".dd-list"),{attributes:true,attributeFilter:["hidden"]});dd.querySelector(".dd-btn").addEventListener("click",function(){closeAll()})}
var nx=document.getElementById("fm-next");if(nx)nx.addEventListener("click",function(){setTimeout(function(){var b=F.querySelector('.fm-step:not([hidden]) .fm-q.bad .gd-btn');if(b)b.focus()},0)});
})();

/* ---- page script 10 (6915 characters); names this block through: bk-form, fm-stepn, fm-stept, vis-note, fm-hint, lbl-city, lbl-name, fm-next, fm-consent-e, fm-back, chip-o, chips, dd-btn, dd-list, dd-val, fm-e, fm-other, fm-q ---- */
(function(){
var F=document.getElementById("bk-form"); if(!F) return;
var L=document.documentElement.lang==="en"?"en":"es";
var M={es:{s1:"Paso 1 de 2",s2:"Paso 2 de 2",t1:"Su sede",t2:"Sus datos",pick:"Elija una opción.",fill:"Complete este dato.",email:"Revise el correo.",consent:"Necesitamos su autorización para contactarle.",multi:{name:"Nombre del grupo o empresa",city:"Ciudad principal",vis:"sumando todas sus sedes"},single:{name:"Nombre de la sede",city:"Ciudad",vis:"aproximado"}},
       en:{s1:"Step 1 of 2",s2:"Step 2 of 2",t1:"Your venue",t2:"Your details",pick:"Pick an option.",fill:"Please fill this in.",email:"Please check the email.",consent:"We need your permission to contact you.",multi:{name:"Group or company name",city:"Main city",vis:"adding up all your locations"},single:{name:"Venue name",city:"City",vis:"approximate"}}}[L];
var st={}, step=1;
function q(s,r){return (r||F).querySelector(s);} function qa(s,r){return [].slice.call((r||F).querySelectorAll(s));}
function setErr(box,msg){var e=box.querySelector(".fm-e"); if(e) e.textContent=msg||""; box.classList.toggle("bad",!!msg);}
qa(".chips").forEach(function(g){g.addEventListener("click",function(e){var b=e.target.closest(".chip-o"); if(!b) return;
  qa(".chip-o",g).forEach(function(x){x.setAttribute("aria-checked",String(x===b));}); st[g.dataset.name]=b.dataset.v; setErr(g.closest(".fm-q"),"");
  if(g.dataset.name==="monthly_visitors") q("#fm-hint").hidden=b.dataset.v!=="<10k";
  if(g.dataset.name==="num_locations"){var K=b.dataset.v==="1"?M.single:M.multi; q("#lbl-name").firstChild.textContent=K.name; q("#lbl-city").firstChild.textContent=K.city; q("#vis-note").textContent=K.vis;}
});
  g.addEventListener("keydown",function(e){var bs=qa(".chip-o",g),i=bs.indexOf(document.activeElement); if(i<0) return; var d=(e.key==="ArrowRight"||e.key==="ArrowDown")?1:(e.key==="ArrowLeft"||e.key==="ArrowUp")?-1:0; if(!d) return; e.preventDefault(); bs[(i+d+bs.length)%bs.length].focus();});
});
var dd=q(".dd"), ddb=dd.querySelector(".dd-btn"), ddl=dd.querySelector(".dd-list"), opts=[].slice.call(ddl.querySelectorAll('[role=option]'));
function ddOpen(o){ddl.hidden=!o; dd.classList.toggle("open",o); ddb.setAttribute("aria-expanded",String(o)); if(o){var cur=ddl.querySelector('[aria-selected="true"]')||opts[0]; cur.focus({preventScroll:true}); cur.scrollIntoView({block:"nearest"});}}
function ddPick(li){opts.forEach(function(x){x.setAttribute("aria-selected",String(x===li));}); st.country=li.dataset.v; var v=dd.querySelector(".dd-val"); v.innerHTML=""; var f=li.querySelector(".fl"); if(f) v.appendChild(f.cloneNode(true)); var sp=document.createElement("span"); sp.textContent=li.textContent; v.appendChild(sp); dd.classList.add("has"); setErr(dd.closest(".fm-q"),""); ddOpen(false); ddb.focus();
  var o=q(".fm-other"); o.hidden=st.country!=="Other"; if(!o.hidden) o.focus();
  var w=q('[name="whatsapp"]'); w.placeholder=st.country==="Colombia"?"+57 300 123 4567":(st.country==="Mexico"?"+52 55 1234 5678":"+");}
ddb.addEventListener("click",function(){ddOpen(ddl.hidden);});
ddb.addEventListener("keydown",function(e){if(e.key==="ArrowDown"||e.key==="Enter"||e.key===" "){e.preventDefault(); ddOpen(true);}});
ddl.addEventListener("click",function(e){var li=e.target.closest('[role=option]'); if(li) ddPick(li);});
ddl.addEventListener("keydown",function(e){var i=opts.indexOf(document.activeElement);
  if(e.key==="ArrowDown"){e.preventDefault(); opts[Math.min(opts.length-1,i+1)].focus();} else if(e.key==="ArrowUp"){e.preventDefault(); opts[Math.max(0,i-1)].focus();}
  else if(e.key==="Enter"||e.key===" "){e.preventDefault(); if(i>-1) ddPick(opts[i]);} else if(e.key==="Escape"||e.key==="Tab"){ddOpen(false); if(e.key==="Escape") ddb.focus();}
  else if(e.key.length===1){var k=e.key.toLowerCase(), m=opts.filter(function(o){return o.textContent.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").charAt(0)===k;}); if(m.length){var n=m[(m.indexOf(document.activeElement)+1)%m.length]; n.focus();}}});
document.addEventListener("click",function(e){if(!dd.contains(e.target)) ddOpen(false);});
qa("input,textarea").forEach(function(i){i.addEventListener("input",function(){var b=i.closest(".fm-q"); if(b) setErr(b,"");});});
function val(n){var e=q('[name="'+n+'"]'); return e?e.value.trim():"";}
function check1(){var ok=true, first=null;
  qa('.fm-step[data-step="1"] .chips[data-req]').forEach(function(g){var box=g.closest(".fm-q"); if(!st[g.dataset.name]){setErr(box,M.pick); ok=false; first=first||g.querySelector(".chip-o");}});
  if(!st.country){setErr(dd.closest(".fm-q"),M.pick); ok=false; first=first||ddb;}
  if(st.country==="Other" && !val("country_other")){setErr(q(".fm-other").closest(".fm-q"),M.fill); ok=false; first=first||q(".fm-other");}
  ["company_name","city"].forEach(function(n){var i=q('[name="'+n+'"]'); if(!i.value.trim()){setErr(i.closest(".fm-q"),M.fill); ok=false; first=first||i;}});
  if(first) first.focus(); return ok;}
function check2(){var ok=true, first=null;
  var n=q('[name="full_name"]'), m=q('[name="email"]'), c=q('[name="consent"]');
  if(!n.value.trim()){setErr(n.closest(".fm-q"),M.fill); ok=false; first=first||n;}
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(m.value.trim())){setErr(m.closest(".fm-q"),M.email); ok=false; first=first||m;}
  q("#fm-consent-e").textContent=c.checked?"":M.consent; if(!c.checked){ok=false; first=first||c;}
  if(first) first.focus(); return ok;}
function go(n){step=n; qa(".fm-step").forEach(function(s){s.hidden=+s.dataset.step!==n;}); q("#fm-stepn").textContent=n===1?M.s1:M.s2; q("#fm-stept").textContent=n===1?M.t1:M.t2;
  qa(".fm-steps li[data-s]").forEach(function(li){var s=+li.dataset.s; li.classList.toggle("on",s<=n); li.classList.toggle("cur",s===n);}); var ln=q(".fm-steps .ln"); if(ln) ln.classList.toggle("on",n>1); var top=F.getBoundingClientRect().top; if(top<70) scrollBy({top:top-90,behavior:"smooth"});
  var f=q('.fm-step[data-step="'+n+'"] input:not([type=hidden]),.fm-step[data-step="'+n+'"] .chip-o'); if(f && n===2) setTimeout(function(){f.focus({preventScroll:true});},60);}
q("#fm-next").onclick=function(){if(check1()) go(2);};
q("#fm-back").onclick=function(){go(1);};
q('[name="consent"]').addEventListener("change",function(){q("#fm-consent-e").textContent="";});
F.addEventListener("submit",function(e){if(step===1){e.preventDefault(); if(check1()) go(2); return;} if(!check2()){e.preventDefault(); return;}
  ["venue_type","num_locations","monthly_visitors","wifi_platform","us_visitors"].forEach(function(n){var i=q('input[type=hidden][name="'+n+'"]'); if(i) i.value=st[n]||"";});
  if(st.us_visitors){var nt=q('[name="notes"]'); if(nt && nt.value.indexOf("Visitantes de EE. UU.:")<0) nt.value="Visitantes de EE. UU.: "+st.us_visitors+(nt.value?"\n"+nt.value:"");}
  var c=q('input[type=hidden][name="country"]'); if(c) c.value=st.country==="Other"?val("country_other"):(st.country||"");
});
})();

