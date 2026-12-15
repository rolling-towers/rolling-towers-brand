/* ---- page script 10 (4685 characters); names this block through: so-form, so-next, so-consent-e, so-back, chip-o, chips, dd-btn, dd-list, dd-val, fm-e, fm-other, fm-q ---- */
(function(){
var F=document.getElementById("so-form"); if(!F) return;
var EN=document.documentElement.lang==="en";
var M=EN?{pick:"Pick an option.",fill:"Please fill this in.",email:"Please check the email.",consent:"We need your permission to contact you."}:{pick:"Elija una opción.",fill:"Complete este dato.",email:"Revise el correo.",consent:"Necesitamos su autorización para contactarle."};
var st={}, step=1;
function q(s){return F.querySelector(s);} function qa(s,r){return [].slice.call((r||F).querySelectorAll(s));}
function setErr(box,msg){if(!box)return; var e=box.querySelector(".fm-e"); if(e) e.textContent=msg||""; box.classList.toggle("bad",!!msg);}
qa(".chips").forEach(function(g){g.addEventListener("click",function(e){var b=e.target.closest(".chip-o"); if(!b) return; qa(".chip-o",g).forEach(function(x){x.setAttribute("aria-checked",String(x===b));}); st[g.dataset.name]=b.dataset.v; setErr(g.closest(".fm-q"),"");});});
var dd=q(".dd"), ddb=dd.querySelector(".dd-btn"), ddl=dd.querySelector(".dd-list"), opts=qa("[role=option]",ddl);
function ddOpen(o){ddl.hidden=!o; dd.classList.toggle("open",o); ddb.setAttribute("aria-expanded",String(o)); if(o){(ddl.querySelector('[aria-selected="true"]')||opts[0]).focus({preventScroll:true});}}
function ddPick(li){opts.forEach(function(x){x.setAttribute("aria-selected",String(x===li));}); st.country=li.dataset.v; var v=dd.querySelector(".dd-val"); v.innerHTML=""; var f=li.querySelector(".fl"); if(f) v.appendChild(f.cloneNode(true)); var sp=document.createElement("span"); sp.textContent=li.textContent; v.appendChild(sp); dd.classList.add("has"); setErr(dd.closest(".fm-q"),""); ddOpen(false); ddb.focus(); var o=q(".fm-other"); o.hidden=st.country!=="Other"; if(!o.hidden) o.focus();}
ddb.addEventListener("click",function(){ddOpen(ddl.hidden);});
ddl.addEventListener("click",function(e){var li=e.target.closest("[role=option]"); if(li) ddPick(li);});
ddl.addEventListener("keydown",function(e){var i=opts.indexOf(document.activeElement); if(e.key==="ArrowDown"){e.preventDefault(); opts[Math.min(opts.length-1,i+1)].focus();} else if(e.key==="ArrowUp"){e.preventDefault(); opts[Math.max(0,i-1)].focus();} else if(e.key==="Enter"||e.key===" "){e.preventDefault(); if(i>-1) ddPick(opts[i]);} else if(e.key==="Escape"){ddOpen(false); ddb.focus();}});
document.addEventListener("click",function(e){if(!dd.contains(e.target)) ddOpen(false);});
qa("input,textarea").forEach(function(i){i.addEventListener("input",function(){setErr(i.closest(".fm-q"),"");});});
function val(n){var e=q('[name="'+n+'"]'); return e?e.value.trim():"";}
function check1(){var ok=true, first=null;
  qa('.fm-step[data-step="1"] .chips[data-req]').forEach(function(g){if(!st[g.dataset.name]){setErr(g.closest(".fm-q"),M.pick); ok=false; first=first||g.querySelector(".chip-o");}});
  if(!st.country){setErr(dd.closest(".fm-q"),M.pick); ok=false; first=first||ddb;}
  if(st.country==="Other"&&!val("country_other")){setErr(q(".fm-other").closest(".fm-q"),M.fill); ok=false; first=first||q(".fm-other");}
  ["city","company_name"].forEach(function(n){var i=q('[name="'+n+'"]'); if(!i.value.trim()){setErr(i.closest(".fm-q"),M.fill); ok=false; first=first||i;}});
  if(first) first.focus(); return ok;}
function check2(){var ok=true, first=null, n=q('[name="full_name"]'), m=q('[name="email"]'), c=q('[name="consent"]');
  if(!n.value.trim()){setErr(n.closest(".fm-q"),M.fill); ok=false; first=first||n;}
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(m.value.trim())){setErr(m.closest(".fm-q"),M.email); ok=false; first=first||m;}
  q("#so-consent-e").textContent=c.checked?"":M.consent; if(!c.checked){ok=false; first=first||c;}
  if(first) first.focus(); return ok;}
function go(n){step=n; qa(".fm-step").forEach(function(s){s.hidden=+s.dataset.step!==n;}); qa(".fm-steps li[data-s]").forEach(function(li){var s=+li.dataset.s; li.classList.toggle("on",s<=n); li.classList.toggle("cur",s===n);}); var ln=q(".fm-steps .ln"); if(ln) ln.classList.toggle("on",n>1); var top=F.getBoundingClientRect().top; if(top<80) scrollBy({top:top-100,behavior:"smooth"});}
q("#so-next").onclick=function(){if(check1()) go(2);};
q("#so-back").onclick=function(){go(1);};
q('[name="consent"]').addEventListener("change",function(){q("#so-consent-e").textContent="";});
F.addEventListener("submit",function(e){if(step===1){e.preventDefault(); if(check1()) go(2); return;} if(!check2()){e.preventDefault(); return;}
  ["partner_type","num_sites","wifi_platform"].forEach(function(n){var i=q('input[type=hidden][name="'+n+'"]'); if(i) i.value=st[n]||"";});
  q('input[type=hidden][name="country"]').value=st.country==="Other"?val("country_other"):(st.country||"");
});
})();

