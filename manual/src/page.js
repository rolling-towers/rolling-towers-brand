{
  const $=(q,e=document)=>e.querySelector(q),$$=(q,e=document)=>[...e.querySelectorAll(q)],html=document.documentElement;
  const OPT=JSON.parse($('#rt-options').textContent);
  const use=n=>{const o=OPT[n];for(const k in o){html.style.setProperty('--brand-'+k,o[k]);$$(`[data-hex="${k}"]`).forEach(e=>e.textContent=o[k])}$$('[data-opt]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.opt===n))};
  $$('[data-opt]').forEach(b=>b.onclick=()=>{use(b.dataset.opt);const r=$('#d-second-'+b.dataset.opt);if(r){r.checked=true;reply()}});
  const say=(b,t)=>{const o=b.dataset.o||(b.dataset.o=b.textContent);b.textContent=t;setTimeout(()=>b.textContent=o,1600)};
  const copy=(b,t)=>navigator.clipboard.writeText(t).then(()=>say(b,'Copied'),()=>{const a=document.createElement('textarea');a.value=t;document.body.append(a);a.select();let ok=false;try{ok=document.execCommand('copy')}catch(e){}a.remove();say(b,ok?'Copied':'Select and copy')});
  function reply(){
    const rows=$$('#rt-form fieldset').map((f,i)=>{const r=$('input:checked',f);return `${i+1}. ${f.dataset.name}: ${r?r.dataset.say:'not decided'}`});
    const n=$('#rt-note').value.trim();
    $('#rt-reply').textContent='Rolling Towers brand 1.1, my decisions:\n'+rows.join('\n')+(n?'\nNotes: '+n:'');
  }
  $('#rt-form').addEventListener('change',e=>{if(e.target.name==='second')use(e.target.value);reply()});$('#rt-form').onsubmit=e=>e.preventDefault();$('#rt-note').oninput=reply;reply();
  document.addEventListener('click',e=>{
    const c=e.target.closest('.m-copy');if(c)copy(c,c.parentElement.querySelector('pre').textContent);
    const r=e.target.closest('[data-m-replay]');if(r){const s=r.closest('.m-ef').querySelector('.m-stage'),g=$('[data-bk-guided]',s);if(g){const n=g.cloneNode(true);[...n.children].forEach(x=>x.classList.remove('is-in'));g.replaceWith(n);BK.init(s)}else BK.replay(s)}
    const o=e.target.closest('[data-m-open]');$$('[data-m-open]').forEach(b=>{const on=b===o&&!b.parentElement.classList.contains('is-open');b.parentElement.classList.toggle('is-open',on);b.setAttribute('aria-expanded',on)});
    const st=e.target.closest('[data-m-step]');if(st)st.closest('.m-stack').querySelector('.bk-car').__step(+st.dataset.mStep);
  });
  const ff=$('[data-m-field]');if(ff)ff.onsubmit=e=>{e.preventDefault();const f=e.target;f.classList.remove('is-bad');void f.offsetWidth;f.classList.add('is-bad')};
  const cv=$('#m-curves');if(cv)cv.onclick=()=>$$('.m-track i').forEach(i=>BK.still||i.animate([{transform:'none'},{transform:`translateX(${i.parentElement.clientWidth-30}px)`}],{duration:1100,easing:getComputedStyle(html).getPropertyValue(i.dataset.c),fill:'both'}));
}
{
  /* Feedback is posted as a comment on this page, pinned to the chosen chapter. */
  const f=document.getElementById('rt-fb'),box=document.getElementById('rt-fb-text'),send=document.getElementById('rt-fb-send'),say=t=>document.getElementById('rt-fb-say').textContent=t;
  let api=null,busy=false;
  const ready=(self.claude?.use?self.claude.use('comments'):Promise.resolve(null)).then(c=>api=c,()=>null);
  const MSG={consent_required:'Not sent. Allow this page to comment for you, then press Send again. Your text is still here.',forbidden:'This account can read the page but not comment. Ask Jose for comment access, or send him your text on Slack.',rate_limited:'Too many comments at once. Wait a minute and press Send again.',thread_limit:'This page has reached its comment limit. Send your text to Jose on Slack.'};
  f.addEventListener('submit',async e=>{
    e.preventDefault();const text=box.value.trim();if(!text||busy)return;
    busy=true;send.disabled=true;say('Sending...');
    try{
      if(!api)await Promise.race([ready,new Promise(r=>setTimeout(r,8000))]);
      if(!api){say('Comments are not available in this view. Open the page on claude.ai while signed in, or send your text to Jose on Slack.');return}
      const pick=f.querySelector('input:checked'),target=document.getElementById(pick.value);
      const anchor=await api.anchorFor(target.querySelector('h1,h2')||target);
      await api.create({anchor,text:pick.dataset.name+': '+text});
      box.value='';say('Sent. Your comment is pinned to the chapter: '+pick.dataset.name+'.');
    }catch(err){say(MSG[err&&err.code]||'It may not have been sent. Check the page comments before trying again. Your text is still here.')}
    finally{busy=false;send.disabled=false}
  });
}
