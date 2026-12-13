/* The gallery only loads a scene when someone opens it. */
(() => {
  const gallery=document.querySelector('#gallery');
  const frames=[...gallery.querySelectorAll('figure')];
  const [prev,next]=gallery.querySelectorAll('.gallery-keys button');
  const opener=document.getElementById('fc-open');
  let index=0, origin=null;
  function advance(by){
    index=(index+by+frames.length)%frames.length;
    frames.forEach((frame,n)=>frame.hidden=n!==index);
    gallery.querySelector('output').textContent=(index+1)+' / '+frames.length;
  }
  function show(trigger){
    origin=trigger;
    if(document.getElementById('fc-menu').contains(trigger)){
      opener.click();
      origin=opener;
    }
    advance(0);
    gallery.showModal();
  }
  document.querySelectorAll('[data-gallery]').forEach(button=>button.onclick=()=>show(button));
  prev.onclick=()=>advance(-1);
  next.onclick=()=>advance(1);
  gallery.querySelector('.gallery-close').onclick=()=>gallery.close();
  gallery.addEventListener('click',e=>{
    if(e.target!==gallery)return;
    const r=gallery.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)gallery.close();
  });
  gallery.addEventListener('keydown',e=>{
    if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
      e.preventDefault();advance(e.key==='ArrowRight'?1:-1);
    }
  });
  gallery.addEventListener('close',()=>{
    if(location.hash==='#gallery')history.replaceState(null,'','#dream');
    origin?.focus({preventScroll:true});
  });
  if(location.hash==='#gallery')show(document.querySelector('[data-gallery]'));
  document.querySelectorAll('[data-print]').forEach(b=>b.onclick=()=>LB(document.getElementById(b.dataset.print).src));
  // Keep every local resource in the shared directory without a second masthead and a second copyright block.
  window.addEventListener("DOMContentLoaded",()=>{
    const foot=document.getElementById('dbr-footer');
    const directory=foot.querySelector('.eco-directory');
    if(!directory)return;
    const original=foot.querySelector('.dbr-footer-inner');
    const seen=new Set([...directory.querySelectorAll('a')].map(a=>a.href));
    const extra=document.createElement('nav');
    extra.className='guides';
    extra.setAttribute('aria-label','Wealth and lifestyle guides');
    extra.innerHTML='<strong>Wealth &amp; lifestyle</strong>';
    for(const a of original.querySelectorAll('a')){
      if(seen.has(a.href)||a.getAttribute('href')==='#dream')continue;
      if(a.href==='https://renewalsforlife.com/')a.textContent='Renewals for Life ↗';
      seen.add(a.href);
      extra.appendChild(a);
    }
    directory.after(extra);
    const note=foot.querySelector('.eco-note');
    note.textContent=note.textContent.replace(/^© [0-9]+ Dreams Business Resources\. /,'');
    const legal=original.querySelector('.dbr-footer-disclaimer').textContent;
    note.append(' '+legal.slice(legal.indexOf('This material')));
    foot.querySelector('.eco-bottom [data-dbr-back-top]').replaceWith(original.querySelector('.dbr-footer-column a[href="#dream"]'));
    original.remove();
  });
  const sections=document.getElementById("main-nav");
  window.addEventListener('resize',()=>{
    const active=sections.querySelector('.active');
    if(active)sections.scrollLeft=active.offsetLeft-(sections.clientWidth-active.clientWidth)/2;
    revealCity(document.querySelector(".cbtn.active"));
  });
})();
