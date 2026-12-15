/* Security autoplay (2026-12-09): everything visible; the highlight starts on step 1 and moves to the next step every two seconds, holding on step 4. Clicking a step picks it. */
(function(){
  function run(){
  var sc=document.querySelector('[data-sec-auto]'); if(!sc||sc.dataset.auto) return; sc.dataset.auto='1';
  var ol=sc.querySelector('.b-ssteps'), lis=[].slice.call(sc.querySelectorAll('.b-ssteps li[data-step]')), zs=[].slice.call(sc.querySelectorAll('[data-zone]')), t=null, played=false;
  var g=document.createElement('span'); g.className='b-ssteps-glass'; g.setAttribute('aria-hidden','true'); ol.insertBefore(g,ol.firstChild);
  function set(act){
    sc.setAttribute('data-cur',act);
    lis.forEach(function(li){var k=+li.getAttribute('data-step'); li.classList.toggle('is-cur',k===act); li.classList.toggle('is-past',k<act);});
    var on=zs.filter(function(z){return +z.getAttribute('data-zone')===act;});
    zs.forEach(function(z){var k=+z.getAttribute('data-zone'); z.classList.toggle('is-focus',k===act); z.classList.remove('is-dim');});
    var li=ol.querySelector('li[data-step="'+act+'"]'); if(li){g.style.opacity='1'; g.style.transform='translateY('+li.offsetTop+'px)'; g.style.height=li.offsetHeight+'px'; ol.setAttribute('data-z',li.getAttribute('data-z'));}
  }
  function play(){ clearInterval(t); var k=0; set(0); t=setInterval(function(){k++; if(k>3){clearInterval(t);return;} set(k);},2000); }
  lis.forEach(function(li){var b=li.querySelector('button'); if(b) b.addEventListener('click',function(){clearInterval(t); set(+li.getAttribute('data-step'));});});
  set(0);
  var io=new IntersectionObserver(function(es){es.forEach(function(e){ if(e.isIntersecting&&!played){played=true; play();} if(!e.isIntersecting&&e.boundingClientRect.top>0){played=false; clearInterval(t); set(0);} });},{threshold:.45});
  io.observe(sc);
  window.addEventListener('resize',function(){set(+sc.getAttribute('data-cur')||0);});
  }
  if(document.querySelector('[data-sec-auto]')) run();
  new MutationObserver(function(){ if(document.querySelector('[data-sec-auto]')) run(); }).observe(document.documentElement,{childList:true,subtree:true});
})();

/* Hovering a step selects it (2026-12-09). */
(function(){
  function hov(){
    var sc=document.querySelector('[data-sec-auto]'); if(!sc||sc.dataset.hov) return; sc.dataset.hov='1';
    sc.querySelectorAll('.b-ssteps li[data-step]').forEach(function(li){ li.addEventListener('mouseenter',function(){ var b=li.querySelector('button'); if(b) b.click(); }); });
  }
  hov(); new MutationObserver(hov).observe(document.documentElement,{childList:true,subtree:true});
})();
