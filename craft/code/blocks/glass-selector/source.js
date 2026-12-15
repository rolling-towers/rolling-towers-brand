/* ---- page script 5 (1353 characters), sits inside the block; names this block through: tipos-socio, tp-glide, tp-panel, tp-tab, tp-tabs ---- */
(function(){
var root=document.querySelector("#tipos-socio .tp2");if(!root)return;
var list=root.querySelector(".tp-tabs"),gl=root.querySelector(".tp-glide");
function sel(){return list.querySelector('.tp-tab[aria-selected="true"]')||list.querySelector(".tp-tab");}
function place(){var t=sel();if(!t||!gl)return;gl.style.width=t.offsetWidth+"px";gl.style.height=t.offsetHeight+"px";gl.style.transform="translate("+t.offsetLeft+"px,"+t.offsetTop+"px)";var cs=getComputedStyle(t);root.style.setProperty("--gc",cs.getPropertyValue("--c").trim());root.style.setProperty("--gt",cs.getPropertyValue("--t").trim());}
function anim(){var p=root.querySelector(".tp-panel:not([hidden])");if(!p)return;p.classList.remove("tp-in");void p.offsetWidth;p.classList.add("tp-in");}
list.addEventListener("click",function(e){if(!e.target.closest(".tp-tab"))return;setTimeout(function(){place();anim();},0);});
list.addEventListener("keyup",function(){setTimeout(place,0);});
place();addEventListener("resize",place);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(place);setTimeout(place,500);
function go(){var h=location.hash.slice(1);var b=h&&document.getElementById(h);if(b&&b.classList.contains("tp-tab")){b.click();}}
window.addEventListener("hashchange",go);if(document.readyState==="complete")go();else window.addEventListener("load",go);
})();

/* ---- page script 11 (818 characters); names this block through: tipos-socio ---- */
(function(){var sec=document.getElementById('tipos-socio');if(!sec)return;function off(){var n=document.getElementById('nav');return (n?n.getBoundingClientRect().bottom:72)+14}function y(){return sec.getBoundingClientRect().top+scrollY-off()}function go(id){var t=document.getElementById(id);if(!t)return false;t.click();var sm=matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth';scrollTo({top:y(),behavior:sm});setTimeout(function(){var y2=y();if(Math.abs(scrollY-y2)>4)scrollTo({top:y2,behavior:sm})},750);try{history.replaceState(null,'','#'+id)}catch(e){}return true}document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('#inicio-socios a[href^="#socio-"]');if(!a)return;if(go(a.getAttribute('href').slice(1))){e.preventDefault();e.stopPropagation()}},true)})();

