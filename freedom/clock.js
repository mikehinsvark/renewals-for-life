(() => {
  'use strict';
  const $ = s => document.querySelector(s);
  const all = s => Array.from(document.querySelectorAll(s));
  const hero = $('#dream'), dial = $('#fc-slider'), hand = $('#fc-hand');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const lite = Boolean(navigator.connection?.saveData || navigator.deviceMemory <= 2 || navigator.hardwareConcurrency <= 2);
  const times = [
    ['6:30 AM', 'Coffee at sunrise', -83],
    ['9:00 AM', 'Morning beach walk', -53],
    ['11:00 AM', 'Work from anywhere', -25],
    ['1:00 PM', 'Lunch by the sea', 10],
    ['3:00 PM', 'Explore the hills', 47],
    ['6:30 PM', 'Dinner with family', 84],
    ['9:00 PM', 'Under the stars', 133]
  ];
  const places = [
    ['tuscany','Tuscany, Italy','Tuscany','Explore the hills'],
    ['cabin','Mountain Cabin','Mountain Cabin','Canoe on the lake',true],
    ['amalfi','Amalfi Coast','Amalfi Coast','Sail the coast'],
    ['hawaii','Hawaiian Paradise','Hawaii','Sail the islands'],
    ['swiss','Swiss Alps','Swiss Alps','Hike the Alps',true],
    ['riviera','French Riviera','French Riviera','Explore by boat'],
    ['baja','Baja California','Baja Coast','Golf by the sea']
  ];
  let time = 5, place = 0, serial = 0;
  const mod = (n,m) => (n % m + m) % m;
  const delta = angle => mod(angle + 180,360) - 180;
  const readout = $('.fc-readout');
  const menu = $('#fc-menu'), open = $('#fc-open');
  const film = $('#dream-video'), video = film.querySelector('video');
  const front = () => $('.fc-scene.is-front');
  const description = () => time === 4 ? places[place][3] :
    (places[place][4] && time === 1) ? 'Morning lakeside walk' :
    (places[place][4] && time === 3) ? 'Lunch by the lake' : times[time][1];
  const sceneFor = (p,t) => {
    const name = places[p][0];
    if(t===5 && name==='tuscany') return ['tuscany',0,1];
    if(t<3) return [name+'Early',t,3];
    if(name==='tuscany') return ['tuscanyLate',t===6 ? 2 : t-3,3];
    return [name+'Late',t-3,4];
  };
  const source = key => '/freedom/'+key+'.jpg';
  let lastScene = 'tuscany0';
  function changeScene(){
    const [file,index,count] = sceneFor(place,time);
    const request=++serial;
    if(lastScene===file+index) return;
    const photo = new Image();
    photo.onload = async () => {
      try { await photo.decode() } catch {}
      if(request!==serial) return;
      const back = $('.fc-scene:not(.is-front)');
      const panel = document.createElement('div');
      // Each frame is an independent full-bleed panorama in a vertical photographic strip.
      const bounds = frames[file] || Array.from({length:count+1},(_,i)=>i/count);
      const inset = count>1 ? .003 : 0;
      const start = bounds[index]+inset, fraction=bounds[index+1]-bounds[index]-inset*2;
      panel.style.setProperty('--ratio',photo.naturalWidth/(photo.naturalHeight*fraction));
      panel.style.backgroundImage='url("'+source(file)+'")';
      panel.style.backgroundSize='100% '+100/fraction+'%';
      panel.style.backgroundPosition='center '+(count>1 ? start/(1-fraction)*100 : 50)+'%';
      back.replaceChildren(panel);
      front().classList.remove('is-front');
      back.classList.add('is-front');
      lastScene=file+index;
    };
    photo.onerror=()=>{if(request===serial) $('.fc-sr').textContent='This photograph could not be loaded. Choose another time or destination.'};
    photo.src=source(file);
  }
  const frames = {bajaEarly:[0,.34157,.66584,1],swissEarly:[0,.33663,.66337,1]};
  function sync(){
    const [clock]=times[time], activity=description();
    hero.dataset.time=String(time);
    hero.dataset.destination=places[place][0];
    readout.firstElementChild.textContent=clock;
    readout.lastElementChild.textContent=activity;
    dial.setAttribute('aria-valuenow',time);
    dial.setAttribute('aria-valuetext',clock+', '+activity);
    $('.fc-sr').textContent=places[place][1]+', '+clock+', '+activity;
    changeScene();
  }
  function destinations(){
    const reel=$('#fc-reel');
    for(const offset of [-1,0,1]){
      const button=document.createElement('button');
      button.append(document.createElement('span'),document.createElement('span'));
      button.firstChild.className='fc-photo';
      button.onclick=()=>choose(place+offset);
      reel.append(button);
    }
    places.forEach((item,i)=>{
      const button=document.createElement('button');
      button.textContent=item[1];
      button.onclick=()=>{toggleMenu(false);choose(i);goHome();dial.focus({preventScroll:true})};
      $('#fc-places').append(button);
    });
    $('.fc-prev').onclick=()=>choose(place-1);
    $('.fc-next').onclick=()=>choose(place+1);
    reel.onkeydown=e=>{
      if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
        e.preventDefault();choose(place+(e.key==='ArrowLeft'?-1:1));reel.children[1].focus();
      }
    };
    let from;
    reel.addEventListener('touchstart',e=>{from=e.touches[0]?.clientX},{passive:true});
    reel.addEventListener('touchend',e=>{
      const distance=e.changedTouches[0].clientX-from;
      if(Math.abs(distance)>34){if(e.cancelable)e.preventDefault();choose(place+(distance<0?1:-1))}
    },{passive:false});
    choose(0);
  }
  function choose(number){
    place=mod(number,places.length);
    $('.fc-location span').textContent=places[place][1];
    all('#fc-places button').forEach((button,i)=>button.setAttribute('aria-pressed',String(i===place)));
    all('#fc-reel button').forEach((button,i)=>{
      const p=mod(place+i-1,places.length);
      const [name,long,short]=places[p];
      button.setAttribute('aria-label',long);
      button.setAttribute('aria-pressed',String(i===1));
      button.lastChild.textContent=short;
      const tile=button.firstChild;
      tile.style.backgroundImage='url("'+source(name==='tuscany'?'tuscany':name+'Late')+'")';
      tile.style.backgroundSize=name==='tuscany'?'193% auto':'100% auto';
      tile.style.backgroundPosition=name==='tuscany'?'96% 45%':'center 65%';
    });
    sync();
  }
  // A 60-division gold chapter ring. The face is transparent all the way through.
  let marks='<svg viewBox="0 0 540 540" aria-hidden="true">';
  for(let i=0;i<60;i++){
    if([0,1,59,29,30,31,44,45,46].includes(i)) continue;
    marks+='<path transform="rotate('+i*6+' 270 270)" class="'+(i%5===0?'major':'minor')+'" d="M270 24v'+(i%5===0?23:15)+'"/>';
  }
  marks+='<g stroke-width="2"><circle cx="270" cy="39" r="9"/>';
  for(let i=0;i<12;i++)marks+='<path transform="rotate('+i*30+' 270 39)" d="M270 19v6"/>';
  marks+='<path d="M28 268a10 10 0 0 1 20 0m-29 1h38m-32 6h26m-20 6h14m-7-33v5m-17 0 5 5m24 0 5-5m-37 8 4 1m32 0 4-1"/></g><path stroke="none" fill="#ffda91" d="M276 486a16 16 0 1 0 10 25 15 15 0 0 1-10-25Z"/></svg>';
  $('#fc-marks').innerHTML=marks;
  let angle=times[time][2],velocity=0,raf=0,drag=null;
  function paint(){hand.style.transform='translateZ(1.3cqw) rotate('+angle+'deg)'}
  function nearest(a){
    const distance=i=>Math.abs(delta(times[i][2]-a));
    return times.reduce((best,_,i)=>distance(i)<distance(best)?i:best,0);
  }
  function jump(i,speed=0){
    cancelAnimationFrame(raf);
    time=mod(i,times.length);
    sync();
    const target=angle+delta(times[time][2]-angle);
    velocity=speed;
    if(reduce.matches){angle=target;paint();return}
    let prev=performance.now();
    function spring(now){
      const dt=Math.min(2,Math.max(.2,(now-prev)/16.667));prev=now;
      velocity=(velocity+(target-angle)*.094*dt)*Math.pow(.61,dt);
      angle+=velocity*dt;
      if(Math.abs(target-angle)+Math.abs(velocity)>.035)raf=requestAnimationFrame(spring);
      else angle=target;
      paint();
    }
    raf=requestAnimationFrame(spring);
  }
  function polar(e){
    const box=dial.getBoundingClientRect();
    const dx=e.clientX-box.left-box.width/2,dy=e.clientY-box.top-box.height/2;
    return {a:Math.atan2(dx,-dy)*180/Math.PI,r:Math.hypot(dx,dy)/box.width};
  }
  dial.addEventListener('pointerdown',e=>{
    if(e.button!==0||drag)return;
    cancelAnimationFrame(raf);
    const {a,r}=polar(e);
    dial.setPointerCapture(e.pointerId);
    dial.focus({preventScroll:true});
    drag={id:e.pointerId,a,x:e.clientX,y:e.clientY,start:e.timeStamp,at:e.timeStamp,ring:r>.3,moved:false};
    if(drag.ring){angle+=delta(a-angle);paint()}
    velocity=0;
  });
  dial.addEventListener('pointermove',e=>{
    if(!drag||drag.id!==e.pointerId)return;
    const {a,r}=polar(e),dx=e.clientX-drag.x;
    const diff=drag.ring && r>.1?delta(a-drag.a):dx*300/dial.clientWidth;
    if(Math.abs(diff)>0.05)drag.moved=true;
    angle+=diff;
    const m=diff*16.667/Math.max(8,e.timeStamp-drag.at);
    velocity=velocity*.65+Math.min(8,Math.max(-8,m))*.35;
    drag.x=e.clientX;drag.a=a;drag.at=e.timeStamp;paint();
    const index=nearest(angle);
    if(time!==index){time=index;sync()}
  });
  function finish(e){
    if(!drag||drag.id!==e.pointerId)return;
    if(e.timeStamp-drag.at>90||!drag.moved)velocity=0;
    const selected=nearest(angle+velocity*1.55);
    drag=null;jump(selected,velocity);
  }
  ['pointerup','pointercancel','lostpointercapture'].forEach(event=>dial.addEventListener(event,finish));
  dial.addEventListener('keydown',e=>{
    const keys={ArrowLeft:time-1,ArrowDown:time-1,ArrowRight:time+1,ArrowUp:time+1,Home:0,End:6,PageUp:time+2,PageDown:time-2};
    if(Object.hasOwn(keys,e.key)){e.preventDefault();jump(keys[e.key])}
  });
  $('.fc-hint button:first-child').onclick=()=>jump(time-1);
  $('.fc-hint button:last-child').onclick=()=>jump(time+1);
  paint();destinations();
  let reflect=null;
  function parallax(x,y){
    hero.style.setProperty('--panX',-x*.45+'%');
    hero.style.setProperty('--panY',-y*.42+'%');
    hero.style.setProperty('--tiltY',(-2+x*5)+'deg');
    hero.style.setProperty('--tiltX',(1.25-y*4)+'deg');
    if(reflect) reflect(x,y);
  }
  hero.addEventListener('pointermove',e=>{
    if(e.pointerType==='touch'||reduce.matches||lite)return;
    const b=hero.getBoundingClientRect();parallax((e.clientX-b.left)/b.width*2-1,(e.clientY-b.top)/b.height*2-1);
  });
  hero.addEventListener('pointerleave',()=>parallax(0,0));
  function loadMetal(){
    if(lite||reduce.matches||!window.WebGL2RenderingContext||reflect)return;
    import('./metal.js').then(m=>{reflect=m.mount($('#fc-metal'),hero,reduce)}).catch(()=>{});
  }
  if(window.requestIdleCallback) requestIdleCallback(loadMetal,{timeout:1800});else setTimeout(loadMetal,400);
  reduce.addEventListener('change',()=>{parallax(0,0);loadMetal()});

  const strip=$('#lifestyle-viewing');
  if(strip)$('#fc-switch').append(strip);
  function toggleMenu(active){
    menu.hidden=!active;open.setAttribute('aria-expanded',String(active));
    if(active)menu.querySelector('button').focus({preventScroll:true});
  }
  open.onclick=()=>toggleMenu(menu.hidden);
  document.addEventListener('click',e=>{if(!menu.hidden&&!menu.contains(e.target)&&!open.contains(e.target))toggleMenu(false)});
  document.addEventListener('focusin',e=>{if(!menu.hidden&&!menu.contains(e.target)&&!open.contains(e.target))toggleMenu(false)});
  function goHome(){
    if(hero.hidden)ST('dream',$('.nb'));
    window.scrollTo({top:0,behavior:'instant'});
  }
  all('.fc-nav [data-panel], [data-section]').forEach(control=>control.onclick=e=>{
    e.preventDefault();toggleMenu(false);
    const {panel,section}=control.dataset;
    if(panel){
      selectRailTab(panel);
      if(reduce.matches)window.scrollTo({top:0,behavior:'instant'});
      return;
    }
    if(hero.hidden)ST('dream',$('.nb'));
    const target=document.getElementById(section);
    if(!target)return;
    target.tabIndex=-1;
    target.focus({preventScroll:true});
    target.scrollIntoView({behavior:reduce.matches?'instant':'smooth',block:'start'});
    history.replaceState(null,'','#'+section);
  });
  let opener;
  function showFilm(link){
    opener=link;
    film.classList.add('fc-visible');
    for (const el of all('body > :not(.outer,script),.page > :not(#tab-dream),#tab-dream > :not(#dream-video)')) {
      if (!el.inert) {el.inert=true;el.dataset.filmInert=''}
    }
    document.body.classList.add('fc-film');
    film.querySelector('a').focus({preventScroll:true});
    video.play().catch(()=>{});
    updateSound();
  }
  function closeFilm(){
    video.pause();
    all('[data-film-inert]').forEach(el=>{el.inert=false;delete el.dataset.filmInert});
    film.classList.remove('fc-visible');
    document.body.classList.remove('fc-film');
    if(location.hash==='#dream-video')history.replaceState(null,'','#dream');
    opener?.focus({preventScroll:true});
    updateSound();
  }
  all('a[href="#dream-video"]').forEach(a=>a.onclick=e=>{e.preventDefault();showFilm(a)});
  $('.dream-video-close').onclick=e=>{e.preventDefault();closeFilm()};
  film.onclick=e=>{if(e.target===film)closeFilm()};
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape'){
      if(!menu.hidden){toggleMenu(false);open.focus()}
      if(film.classList.contains('fc-visible'))closeFilm();
    }
  });
  const scrollState=()=>document.body.classList.toggle('fc-scrolled',window.scrollY>hero.offsetHeight*.7||window.scrollY>innerHeight*.72);
  window.addEventListener('scroll',scrollState,{passive:true});scrollState();
  new MutationObserver(scrollState).observe(hero,{attributes:true,attributeFilter:['hidden']});
  // A softly filtered bed of surf. Create the graph only after a user gesture.
  let ctx,playing=false,visible=true;
  const sound=$('#fc-sound');
  function updateSound(){
    if(!ctx)return;
    const audible=playing && visible && !document.hidden && !film.classList.contains('fc-visible');
    (audible?ctx.resume():ctx.suspend()).catch(()=>{});
  }
  sound.onclick=()=>{
    if(!ctx){
      const AC=window.AudioContext||window.webkitAudioContext;
      if(!AC){sound.hidden=true;return}
      ctx=new AC();
      const source=ctx.createBufferSource(), filter=ctx.createBiquadFilter(), volume=ctx.createGain();
      const buf=ctx.createBuffer(2,ctx.sampleRate*9,ctx.sampleRate);
      for(let i=0;i<2;i++){
        const samples=buf.getChannelData(i);
        for(let n=0;n<samples.length;n++)samples[n]=Math.random()*2-1;
      }
      source.buffer=buf;source.loop=true;
      filter.type='lowpass';filter.frequency.value=660;
      volume.gain.value=.12;
      const wave=ctx.createOscillator(),depth=ctx.createGain();
      wave.frequency.value=.123;depth.gain.value=.072;
      wave.connect(depth).connect(volume.gain);
      source.connect(filter).connect(volume).connect(ctx.destination);source.start();wave.start();
    }
    playing=!playing;
    sound.setAttribute('aria-pressed',String(playing));
    updateSound();
  };
  document.addEventListener('visibilitychange',updateSound);
  new IntersectionObserver(([entry])=>{
    visible=entry.isIntersecting;
    hero.classList.toggle('fc-idle',!visible);
    updateSound();
  }).observe(hero);
  if(location.hash==='#dream-video')showFilm($('.fc-actions a:last-child'));
})();
