/* The preview and the one-click download use the same immutable snapshot.
   A sample always starts from the public template, even if a private plan is open. */
(()=>{
'use strict';
const B=window.DreamsBook,V=document.getElementById('bookView'),toast=window.incomes.toast;
const get=id=>document.getElementById(id);
let snapshot,ic,inDemo,session=null,busy=false,assets=null;
async function prepare(){assets=await B.loadArt();return assets}
const labels=['Personalize the cover','Edit my milestones','Edit income goals','Edit my scorecard','Edit this week','Edit my reasons'];
const action=(cmd,label,cls='secondary')=>`<button class="${cls}" type="button" data-ed="${cmd}">${label}</button>`;
function connect(source,icons,demo){snapshot=source;ic=icons;inDemo=demo}
function chrome(s){
 const sample=s.generic,ex=s.model.sample;
 V.innerHTML=`<div class="editionLayout">
   <div class="editionHeading">
     <div><span class="editionMark">${sample?'Fictional example':ex?'Temporary example':'Your planning copy'}</span>
     <h2 id="bookName">${sample?'Sample':ex?'Example':'My'} 2027 business plan</h2></div>
     <div class="editionTools">
       ${action('print',ic('print',16)+'<span>Print</span>','secondary printEdition')}
       ${action('save',ic('save',17)+' Download PDF','primary saveEdition')}
       <button class="iconBtn" type="button" data-ed="close" aria-label="Close plan preview" autofocus>${ic('cross')}</button>
     </div>
   </div>
   <div class="editionContents">
     <div class="editionTabs" aria-label="Plan version">
       ${action('own',inDemo()?'Walkthrough':'My plan','tab'+(sample?'':' chosen'))}
       ${action('sample','Sample','tab'+(sample?' chosen':''))}
     </div>
     <p>${sample?'See a complete plan with fictional numbers. Your saved entries stay private.':ex?'Changes in the walkthrough are temporary. Download before leaving it.':'This copy includes your edits and the week you selected. Keep downloaded copies private.'}</p>
     <nav aria-label="Plan contents">${B.pages.map((t,i)=>action('page'+i,'<span>0'+(i+1)+'</span>'+t,'partBtn')).join('')}</nav>
     <div class="editionHelp">${action('edit','Personalize','secondary editEdition')}
       <small>${sample?'Edit your own copy in Business plan.':'Change an entry, then reopen your plan to see the update.'}</small>
     </div>
   </div>
   <div class="editionReader">
     <div class="editionBar">
       <button class="iconBtn" type="button" aria-label="Previous page" data-ed="prev">${ic('prev')}</button>
       <label><select id="editionSelect" aria-label="Go to page">${B.pages.map((t,i)=>`<option value="${i}">${i+1} / 6  ·  ${t}</option>`).join('')}</select></label>
       <button class="iconBtn" type="button" aria-label="Next page" data-ed="next">${ic('next')}</button>
       ${action('zoom','Zoom in','textlink zoomEdition')}
     </div>
     <div id="editionStage" tabindex="0" aria-label="Plan preview. Use left and right arrow keys to turn the page."></div>
      <button type="button" data-do="readMission" class="coverReading" aria-haspopup="dialog">${ic('sun',17)} Read morning mission</button>
   </div>
   <div class="editionMobile">${action('switch',sample?(inDemo()?'Walkthrough':'My plan'):'View sample','textlink')}${action('edit','Personalize','secondary editEdition')}</div>
   <span id="editionNotice" role="status"></span>
 </div>`;
 V.querySelectorAll('.editionTabs button').forEach(b=>b.setAttribute('aria-pressed',String(b.classList.contains('chosen'))));
 V.querySelector('.printEdition').setAttribute('aria-label','Print six-page plan');
 get('editionSelect').onchange=e=>page(+e.target.value);
 swipes(get('editionStage'),()=>get('editionStage').classList.contains('zoomPage'),step=>page(session.n+step));
 page(s.n)
}
function page(n){
 if(!session||n<0||n>=B.pages.length)return;
 const s=session;s.n=n;
 V.querySelector('.coverReading').hidden=n!==0;
 get('editionSelect').value=String(n);
 V.querySelector('[data-ed=prev]').disabled=n===0;V.querySelector('[data-ed=next]').disabled=n===5;
 V.querySelectorAll('.partBtn').forEach((b,i)=>i===n?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current'));
 V.querySelectorAll('.editEdition').forEach(b=>b.innerHTML=ic('edit',15)+(s.generic?'Personalize my plan':labels[n]));
 const stage=get('editionStage'),{cv}=B.paint(s.model,s.art,n,2);
 stage.replaceChildren(cv);stage.scrollTo(0,0);
 get('editionNotice').textContent='Page '+(n+1)+' of 6. '+B.pages[n];
}
async function open(generic,n=0){
 try{
   const model=snapshot(generic),art=await prepare();
   session={model,art,generic,n};chrome(session);
   if(!V.open)V.showModal();
   window.plannerArt.sync();V.querySelector('[data-ed=close]').focus({preventScroll:true})
 }catch(err){console.error(err);toast('The plan could not open. Reload this page and try again.')}
}
async function download(generic){
 if(busy)return;
 busy=true;
 const buttons=[...document.querySelectorAll('[data-do=samplePDF],.saveEdition')],prev=buttons.map(b=>b.innerHTML);
 buttons.forEach(b=>{b.disabled=true;b.textContent='Preparing PDF…'});
 try{
   const model=generic===undefined&&session?session.model:snapshot(!!generic);
   const art=await B.loadArt(),blob=await B.serial(model,art);
   const link=document.createElement('a');
   const file=URL.createObjectURL(blob);
   link.href=file;link.download='DREAMS-2027-'+(model.sample?'Sample-':'My-')+'Business-Plan.pdf';
   document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(file),60000);
   if(get('editionNotice'))get('editionNotice').textContent='PDF ready.';
   else toast('Sample PDF ready.')
 }catch(err){
   console.error(err);
   if(V.open)alert('Unable to prepare the download. Choose Print and Save as PDF.');
   else toast('Choose View sample, then Print to save a PDF.');
 }finally{buttons.forEach((b,i)=>{b.disabled=false;b.innerHTML=prev[i]});busy=false}
}
function print(){
 const live=V.open&&session?session:assets&&document.body.dataset.view==='plan'?{model:snapshot(false),art:assets}:null;
 if(!live)return false;
 const printRoot=get('paper');
 if(printRoot.firstChild?.classList.contains('editionSheet'))return true;
 get('paperSize').textContent='@page { size: letter portrait; margin: 0 }';
 printRoot.replaceChildren();
 for(let i=0;i<B.pages.length;i++){
   const sheet=document.createElement('div');sheet.className='editionSheet';
   // Force a pixel copy for print. Chrome's vector canvas replay can lose gradient glyph masks.
   const {cv}=B.paint(live.model,live.art,i,2.5);
   const context=cv.getContext('2d'),pixels=context.getImageData(0,0,cv.width,cv.height);
   cv.width=cv.width;cv.getContext('2d').putImageData(pixels,0,0);
   sheet.append(cv);printRoot.append(sheet)
 }
 document.body.classList.add('printing');return true
}
V.addEventListener('close',()=>{
 if(session?.generic)get('sampleReader')?.dispatchEvent(new CustomEvent('sample-page',{detail:session.n}));
 session=null;V.replaceChildren();window.plannerArt.sync()
});
V.addEventListener('keydown',e=>{
 if(!session||e.target.tagName==='SELECT'||e.ctrlKey||e.altKey||e.metaKey)return;
 const step={ArrowLeft:-1,ArrowRight:1}[e.key];
 if(step){e.preventDefault();page(session.n+step)}
});
V.addEventListener('click',e=>{
 const a=e.target.closest('[data-ed]')?.dataset.ed;
 if(!a||!session)return;
 if(a.startsWith('page'))return page(+a.slice(4));
 switch(a){
   case 'close':V.close();break;
   case 'print':window.print();break;
   case 'save':download();break;
   case 'prev':page(session.n-1);break;
   case 'next':page(session.n+1);break;
   case 'switch':open(!session.generic,session.n);break;
   case 'own':open(false,session.n);break;
   case 'sample':open(true,session.n);break;
   case 'zoom':{
     const stage=get('editionStage');
     const big=stage.classList.toggle('zoomPage');stage.scrollTo(0,0);
     V.querySelector('.zoomEdition').textContent=big?'Fit page':'Zoom in';
     break
   }
   case 'edit':{
     const dest=session.generic?'plan':B.places[session.n];
     const cover=session.generic||session.n===0;
     if(inDemo()&&session.generic){
       if(!confirm('Leave the fictional walkthrough to edit your own plan? Temporary changes in the walkthrough will be lost.'))break;
       V.close();get('leaveDemo').dispatchEvent(new CustomEvent('edition-return'));
     }else V.close();
     location.hash=dest;
     if(cover)setTimeout(()=>{const el=document.querySelector('[data-key=agentName]');el?.focus();el?.select()},160);
     break;
   }
 }
});
// The embedded reader is strictly an example. Only the full reader can show a private plan.
const turn=(command,label,icon,cls='')=>`<button type="button" data-turn="${command}" class="${cls}" title="${label}" aria-label="${label}">${ic(icon,18)}</button>`;
function showcase(){
 return `<section id="sampleReader" class="sampleReader" aria-labelledby="sampleTitle" aria-roledescription="carousel">
   <header class="sampleIntro">
     <div>
       <div class="sampleTag">${ic('book',17)} 2027 &nbsp; / &nbsp; Sample business plan</div>
       <h2 id="sampleTitle">A year in <em>six pages.</em></h2>
       <p>See how Jordan Ellis, a fictional agent, turns a $20,000 monthly recurring income goal into a weekly schedule.</p>
     </div>
     <button type="button" class="primary saveEdition" data-turn="download">${ic('save',18)} Download PDF</button>
   </header>
   <div class="sampleBar">
     <select aria-label="Sample plan page" id="samplePage">${B.pages.map((t,i)=>`<option value="${i}">${i+1}. ${t}</option>`).join('')}</select>
     <div class="sampleTools">
       <button type="button" aria-label="Reading size" aria-pressed="false" title="Reading size" data-turn="zoom">${ic('zoom',17)}<span>Reading size</span></button>
       ${turn('expand','Expand sample plan','expand')}
     </div>
   </div>
   <div class="sampleDesk">
     ${turn('prev','Previous sample page','prev','deskArrow')}
     <div id="sampleStage" tabindex="0" role="group" aria-label="Sample business plan. Use the left and right arrow keys to turn pages." aria-busy="true"><p>Loading sample plan…</p></div>
     ${turn('next','Next sample page','next','deskArrow')}
   </div>
   <div class="sampleFoot">
     <button type="button" data-turn="prev">${ic('prev',16)}<span>Previous</span></button>
     <div class="pageLocation" role="status" aria-live="polite" aria-atomic="true"></div>
     <button type="button" data-turn="next"><span>Next</span>${ic('next',16)}</button>
   </div>
   <nav class="sampleStrip" aria-label="Preview all six sample pages">
     ${B.pages.map((name,i)=>`<button type="button" data-turn="${i}" aria-label="Sample page ${i+1}. ${name}"><span class="sampleMini"></span><span>${name}</span></button>`).join('')}
   </nav>
   <div class="sampleTips"><span>Swipe or use the arrow keys to turn pages. Choose Reading size for a closer look.</span>
     <button class="textlink" type="button" data-do="edition">${inDemo()?'View walkthrough':'View my plan'} ${ic('arrow',16)}</button>
   </div>
 </section>`;
}
function swipes(stage,isZoomed,step){
 let start=null;
 stage.addEventListener('touchstart',e=>{
   const t=e.touches[0];start=e.touches.length===1&&!isZoomed()?[t.clientX,t.clientY]:null;
 },{passive:true});
 stage.addEventListener('touchcancel',()=>start=null,{passive:true});
 stage.addEventListener('touchend',e=>{
   if(!start||isZoomed()||!e.changedTouches.length)return;
   const t=e.changedTouches[0],dx=t.clientX-start[0],dy=t.clientY-start[1];start=null;
   if(Math.abs(dx)>46&&Math.abs(dx)>Math.abs(dy)*1.4)step(dx<0?1:-1);
 },{passive:true});
}
async function mountShowcase(root){
 const stage=root.querySelector('#sampleStage'),pick=root.querySelector('#samplePage');
 const zoom=root.querySelector('[data-turn=zoom]'),strip=root.querySelector('.sampleStrip');
 let index=0,big=false,art=null;
 const model=snapshot(true);
 function show(n,focusPage=false){
   if(!root.isConnected||!Number.isInteger(n)||n<0||n>=B.pages.length)return;
   index=n;pick.value=String(n);
   root.querySelectorAll('[data-turn=prev]').forEach(b=>b.disabled=!n);
   root.querySelectorAll('[data-turn=next]').forEach(b=>b.disabled=n===B.pages.length-1);
   root.querySelector('.pageLocation').innerHTML=`<b>${n+1} / ${B.pages.length}</b><span>${B.pages[n]}</span>`;
   [...strip.children].forEach((b,i)=>i===n?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current'));
   if(art){
     const {cv}=B.paint(model,art,n,2);
     stage.replaceChildren(cv);stage.scrollTo(0,0);stage.setAttribute('aria-busy','false');
   }
   if(focusPage){
     const r=stage.getBoundingClientRect();
     if(r.top<0||r.top>innerHeight*.4)root.querySelector('.sampleBar').scrollIntoView({block:'start',behavior:'instant'});
     stage.focus({preventScroll:true});
   }
 }
 function toggle(){
   big=!big;root.classList.toggle('largePage',big);
   const label=big?'Fit page':'Reading size';
   zoom.innerHTML=ic(big?'fit':'zoom',17)+'<span>'+label+'</span>';
   zoom.setAttribute('aria-pressed',String(big));zoom.setAttribute('aria-label',label);zoom.title=label;
   stage.scrollTo(0,0)
 }
 pick.onchange=()=>show(Number(pick.value));
 root.addEventListener('click',e=>{
   const button=e.target.closest('[data-turn]');
   if(!button||button.disabled)return;
   const cmd=button.dataset.turn;
   if(cmd==='next'||cmd==='prev'){
     const fromBottom=!!button.closest('.sampleFoot');
     show(index+(cmd==='next'?1:-1),fromBottom);
     if(button.disabled&&document.activeElement===document.body)stage.focus({preventScroll:true});
   }else if(cmd==='zoom')toggle();
   else if(cmd==='download')download(true);
   else if(cmd==='expand')open(true,index);
   else if(/^\d+$/.test(cmd))show(+cmd,true);
 });
 root.addEventListener('keydown',e=>{
   if(e.target===pick||e.ctrlKey||e.altKey||e.metaKey)return;
   if(e.key==='Escape'&&big){toggle();return}
   if(big&&e.target===stage&&stage.scrollWidth>stage.clientWidth)return;
   if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
     e.preventDefault();show(index+(e.key==='ArrowRight'?1:-1),strip.contains(e.target))
   }
 });
 swipes(stage,()=>big,step=>show(index+step));
 root.addEventListener('sample-page',e=>show(e.detail));
 show(0);
 try{
   art=await prepare();
   if(!root.isConnected)return;
   show(index);
   [...strip.children].forEach((button,i)=>{
     const {cv}=B.paint(model,art,i,.45);
     cv.setAttribute('aria-hidden','true');button.firstElementChild.replaceChildren(cv);
   })
 }catch(error){
   if(root.isConnected){stage.textContent='The sample could not load. Refresh this page to try again.';stage.setAttribute('aria-busy','false')}
 }
}
window.PlanEdition={connect,open,download,print,prepare,showcase,mountShowcase}
})();
