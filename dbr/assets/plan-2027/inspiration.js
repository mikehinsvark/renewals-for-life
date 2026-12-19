/* DREAMS 2027 • The quote and its image share one record on every page. */
(() => {
'use strict';
const slides = [
  {
    "key": "eagle",
    "title": "Leadership",
    "alt": "A bald eagle glides over a glacial fjord at sunrise.",
    "src": "/dbr/assets/plan-2027/eagle.webp",
    "quote": "A true leader has the confidence to stand alone, the courage to make tough decisions, and |the compassion to listen to the needs of others.",
    "short": "In the end, leaders are much like eagles… They don’t flock, you find them |one at a time.",
    "full": "A true leader has the confidence to stand alone, the courage to make tough decisions, and the compassion to listen to the needs of others. A person does not set out to be a leader, but becomes one by the quality of one’s actions and the integrity of one’s intent. In the end, leaders are much like eagles… They don’t flock, you find them one at a time."
  },
  {
    "key": "bridge",
    "title": "Discipline",
    "alt": "The Golden Gate Bridge stretches across blue water and fog at sunset.",
    "src": "/dbr/assets/plan-2027/bridge.webp",
    "quote": "Discipline is the bridge between |goals and accomplishments."
  },
  {
    "key": "teamwork",
    "title": "Teamwork",
    "alt": "Four rowers pull together on a sunlit emerald lake.",
    "src": "/dbr/assets/plan-2027/teamwork.webp",
    "quote": "Teamwork is the ability to work together toward |a common vision.",
    "full": "Teamwork is the ability to work together toward a common vision. The ability to direct individual accomplishment toward organizational objectives. It is the fuel that allows common people to attain uncommon results."
  },
  {
    "key": "courage",
    "title": "Courage",
    "alt": "A hiker steps out of the shadow of a sandstone arch into the morning sun.",
    "src": "/dbr/assets/plan-2027/courage.webp",
    "quote": "It takes courage to step off of the familiar to embrace the new and unknown future. But when you do, |the possibilities are endless.",
    "short": "It takes courage to step off of the familiar to embrace |the new and unknown future."
  },
  {
    "key": "ripple",
    "title": "Attitude",
    "alt": "A single drop catches the sunset above expanding rings of water.",
    "src": "/dbr/assets/plan-2027/ripple.webp",
    "quote": "A positive attitude has a ripple effect. Change your attitude and |you change your world.",
    "short": "A positive attitude has |a ripple effect.",
    "full": "Attitude is a little thing that affects everything. A positive attitude has a ripple effect. Change your attitude and you change your world."
  },
  {
    "key": "formation",
    "title": "Commitment",
    "alt": "Four blue and gold aircraft climb together in a diamond formation.",
    "src": "/dbr/assets/plan-2027/formation.webp",
    "quote": "When a team of dedicated individuals makes a commitment to act as one… |the sky’s the limit."
  },
  {
    "key": "summit",
    "title": "Excellence",
    "alt": "A climber faces a sunlit alpine peak above the clouds.",
    "src": "/dbr/assets/plan-2027/summit.webp",
    "quote": "Excellence is the result of caring more than others think is wise, risking more than others think is safe, dreaming more than others think is practical, and |expecting more than others think is possible.",
    "short": "…dreaming more than others think is practical, and |expecting more than others think is possible."
  },
  {
    "key": "momentum",
    "title": "Action",
    "alt": "A racing sailboat with an orange spinnaker cuts through turquoise waves.",
    "src": "/dbr/assets/plan-2027/momentum.webp",
    "quote": "Some people want it to happen, some wish it would happen, |others make it happen."
  },
  {
    "key": "possibility",
    "title": "Altitude",
    "alt": "Hot air balloons rise over a rose-colored valley at first light.",
    "src": "/dbr/assets/plan-2027/possibility.webp",
    "quote": "Your attitude almost always determines |your altitude in life."
  }
];
const $=id=>document.getElementById(id), get=key=>slides.find(s=>s.key===key);
const topics={mission:'courage',goals:'summit',reasons:'possibility',leadership:'eagle',months:'teamwork',
  calculator:'ripple',goal:'formation',goal2030:'summit',cycle:'bridge',week:'momentum',ecosystem:'possibility'};
const icons={
  next:'M9 5l7 7-7 7',prev:'m15 5-7 7 7 7',play:'M6 4l13 8-13 8z',pause:'M8 5v14m8-14v14',
  expand:'M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5',close:'m6 6 12 12M6 18 18 6',
  print:'M6 9V3h12v6m-12 9H3V9h18v9h-3M6 15h12v6H6zM17 12h1'
};
const icon=n=>`<svg width="17" height="17" viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="${n==='pause'?3:2}" fill="${n==='play'?'currentColor':'none'}"><path d="${icons[n]}"/></svg>`;
const control=(name,label,ico,words='')=>`<button type="button" data-art="${name}" aria-label="${label}" title="${label}">${icon(ico)}${words}</button>`;
const statement=q=>'“'+q.split('|').map((p,i)=>i?'<em>'+p+'</em>':p).join('')+'”';
const full=s=>s.full||s.quote.replace('|','');
const number=i=>String(i+1).padStart(2,'0');
const wrap=i=>(i+slides.length)%slides.length;
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const screen=$('posterView');
let index=0,posterIndex=0,playing=!reduced.matches,inView=false,hover=false,timer=0,observer=null,hero=null;
function home(actions,example,mission){
  const controls=slides.map(({title},i)=>`<button type="button" class="storyDot" data-art="${i}" aria-label="${i+1} of ${slides.length} · ${title}" aria-current="${index===i}" title="${title}"><i></i></button>`).join('');
  return `<section class="banner inspiration" aria-roledescription="carousel" aria-label="DREAMS inspiration">
    <div class="sceneRail" aria-hidden="true">${slides.map((s,i)=>`<img class="sceneShot ${s.key}${i===index?' lit':''}" data-n="${i}" src="${s.src}" alt="" fetchpriority="${i===index?'high':'low'}" decoding="async" draggable="false">`).join('')}</div>
    <div class="hero-copy27">
      <h1 class="storyBrand">Your <em>2027</em> business plan</h1>
      <div class="storyQuotes" aria-live="off" aria-atomic="true">${slides.map((s,i)=>`<div class="storyWords ${s.key}" role="group" aria-roledescription="slide" aria-label="${i+1} of ${slides.length}" aria-hidden="${i!==index}">
        <h2>${s.title}<span>.</span></h2><blockquote>${statement(s.quote)}</blockquote>
      </div>`).join('')}</div>
      <div class="group storyActions">${actions}${example}</div>
      ${mission?`<p class="myMission"><b>My mission</b> ${mission}</p>`:''}
    </div>
    <div class="storyControls" role="group" aria-label="Inspiration controls">
      ${control('pause','Pause slideshow','pause')}
      ${control('back','Previous quote','prev')}
      <div class="storyMarkers">${controls}</div>
      <span class="storyCount" aria-hidden="true">${number(index)} / ${number(slides.length-1)}</span>
      ${control('next','Next quote','next')}
      ${control('open','View full quote and poster','expand','<span>Poster</span>')}
    </div>
  </section>`;
}
function chapter(mode,sub,kicker,title,actions){
  const s=get(topics[mode==='plan'?sub:mode]);
  const label=mode==='plan'?({mission:title,goals:'Milestones',reasons:'Top 10 reasons',leadership:'Leadership',months:'Monthly results'})[sub]:title;
  return `<section class="miniScene ${s.key}" aria-label="${label}">
    <img class="chapterShot" src="${s.src}" alt="${s.alt}" draggable="false">
    <div class="chapterWords"><div class="kicker">${kicker}</div>
    <h1>${label}<span>.</span></h1>
    <blockquote>${statement(s.short||s.quote)}</blockquote></div>
    ${control('poster-'+s.key,'View '+s.title+' poster','expand')}
  </section><div class="pHead chapterTools">${actions}</div>`;
}
function sync(){
  clearTimeout(timer);
  if(!hero)return;
  const play=hero.querySelector('[data-art="pause"]');
  const desc=playing?'Pause slideshow':'Play slideshow';
  if(play.getAttribute('aria-label')!==desc){
    play.setAttribute('aria-label',desc);play.title=desc;
    play.innerHTML=icon(playing?'pause':'play');
  }
  const active=playing&&!hover&&inView&&!document.hidden&&!screen.open&&!$('bookView').open;
  hero.dataset.rotation=active?'running':'held';
  hero.querySelector('.storyQuotes').setAttribute('aria-live',active?'off':'polite');
  if(active)timer=setTimeout(()=>select(index+1,false),Math.max(9000,slides[index].quote.replace('|','').split(' ').length*420));
}
function select(next,manual=true){
  if(!hero)return;
  if(manual)playing=false;
  index=wrap(next);
  hero.querySelectorAll('.sceneShot').forEach((e,i)=>e.classList.toggle('lit',i===index));
  hero.querySelectorAll('.storyWords').forEach((e,i)=>e.setAttribute('aria-hidden',String(i!==index)));
  hero.querySelectorAll('.storyDot').forEach((e,i)=>e.setAttribute('aria-current',String(i===index)));
  hero.querySelector('.storyCount').textContent=number(index)+' / '+number(slides.length-1);
  sync();
}
function swipe(root,step){
  let start=null;
  root.addEventListener('pointerdown',e=>{
    start=e.isPrimary&&e.pointerType==='touch'&&!e.target.closest('a,button')?[e.clientX,e.clientY]:null;
  });
  root.addEventListener('pointercancel',()=>{start=null});
  root.addEventListener('pointerup',e=>{
    if(!start)return;
    const dx=e.clientX-start[0],dy=e.clientY-start[1];start=null;
    if(Math.abs(dx)>45&&Math.abs(dx)>1.6*Math.abs(dy))step(dx<0?1:-1);
  });
}
function mount(){
  clearTimeout(timer);
  if(observer)observer.disconnect();
  hero=document.querySelector('.inspiration');
  if(!hero)return;
  const target=hero;
  hover=false;inView=true;
  observer=new IntersectionObserver(entries=>{
    if(hero!==target)return;
    inView=entries[0].isIntersecting;sync();
  });
  observer.observe(target);
  target.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){hover=true;sync()}});
  target.addEventListener('pointerleave',()=>{hover=false;sync()});
  target.addEventListener('focusin',e=>{
    if(e.target.matches(':focus-visible')&&!e.target.closest('[data-art="pause"]')){playing=false;sync()}
  });
  target.addEventListener('keydown',e=>{
    if(e.altKey||e.metaKey||e.ctrlKey||e.shiftKey)return;
    if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
      e.preventDefault();select(index+(e.key==='ArrowLeft'?-1:1));
      if(e.target.classList.contains('storyDot'))target.querySelector('.storyDot[aria-current=true]').focus({preventScroll:true});
    }
  });
  swipe(target,n=>select(index+n));
  sync();
}
function showPoster(i){
  posterIndex=wrap(i);
  const s=slides[posterIndex];
  if(!screen.open){
    screen.innerHTML=`<div class="posterNav">
      <div class="posterMove">${control('prevPoster','Previous poster','prev')}<span id="posterNo"></span>${control('nextPoster','Next poster','next')}</div>
      <div class="posterMove">${control('printPoster','Print poster or save as PDF','print','<span>Print poster</span>')}${control('closePoster','Close poster','close')}</div></div>
      <div class="posterPaper" aria-live="polite" aria-atomic="true"><img id="posterImage" alt=""><div class="posterBody">
        <h2 id="posterTitle"></h2><blockquote id="posterQuote"></blockquote><div class="posterSignature">Dreams Business Resources <span>✦</span> 2027</div>
      </div></div>`;
  }
  $('posterNo').textContent=number(posterIndex)+' / '+number(slides.length-1);
  $('posterImage').src=s.src;$('posterImage').alt=s.alt;
  $('posterImage').className=s.key;
  $('posterTitle').textContent=s.title;
  $('posterQuote').textContent='“'+full(s)+'”';
  screen.classList.toggle('longQuote',full(s).length>185);
  if(!screen.open)screen.showModal();
  screen.scrollTop=0;
  sync();
}
function printPoster(){
  if(!screen.open)return '';
  const s=slides[posterIndex];
  return `<section class="printPoster ${full(s).length>235?'longQuote':''}"><img class="printArt" src="${s.src}" alt=""><div class="posterBody"><h2>${s.title}</h2><blockquote>“${full(s)}”</blockquote><div class="posterSignature">Dreams Business Resources <span>✦</span> 2027</div></div></section>`;
}
document.addEventListener('click',e=>{
  const el=e.target.closest('[data-art]');
  if(!el)return;
  const action=el.dataset.art;
  if(action==='open')showPoster(index);
  else if(action.startsWith('poster-'))showPoster(slides.indexOf(get(action.slice(7))));
  else if(action==='nextPoster'||action==='prevPoster')showPoster(posterIndex+(action==='nextPoster'?1:-1));
  else if(action==='closePoster')screen.close();
  else if(action==='printPoster')window.print();
  else if(action==='pause'){
    playing=!playing;hover=false;sync();
    try{localStorage.setItem('dbr-hero-pause',playing?'0':'1')}catch{}
  }
  else if(action==='next'||action==='back')select(index+(action==='next'?1:-1));
  else if(/^\d+$/.test(action))select(+action);
});
document.addEventListener('visibilitychange',sync);
screen.addEventListener('keydown',e=>{
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();showPoster(posterIndex+(e.key==='ArrowRight'?1:-1))}
});
screen.addEventListener('click',e=>{
  if(e.target!==screen)return;
  const r=screen.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)screen.close();
});
screen.addEventListener('close',()=>{if(hero)select(posterIndex);screen.replaceChildren()});
swipe(screen,n=>showPoster(posterIndex+n));
reduced.addEventListener('change',e=>{if(e.matches){playing=false;sync()}});
try{if(localStorage.getItem('dbr-hero-pause')==='1')playing=false}catch{}
window.plannerArt={home,chapter,mount,printPoster,get,sync};
})();
