/* DREAMS Business Resources • 2027 agent planner. No remote storage or analytics. */
(()=>{
'use strict';
const $=id=>document.getElementById(id), all=s=>[...document.querySelectorAll(s)];
const rep=document.documentElement.dataset.repCode;
const inc=window.incomes, {format:money,toast,download}=inc;
const book=window.DreamsBook;
let untouched=false;
const KEY='dreams-plan-2027-v1-'+rep;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const range=n=>Array.from({length:n},(_,i)=>i);
const list=(n,fn)=>range(n).map(fn).join('');
const path={
  calculator:'M6 2h12a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2ZM8 6h8v3H8zM8 13h.1m3.9 0h.1m3.9 0h.1M8 17h.1m3.9 0h.1m3.9 0h.1',
  cloud:'M7 18h11a4 4 0 1 0-1.1-7.84A6 6 0 0 0 5.2 9 4.6 4.6 0 0 0 7 18Z',
  external:'M6 18 18 6M7 6h11v11',
  zoom:'M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Zm-2 5 6 6M7 10h6m-3-3v6',
  fit:'M8 4v4H4m12-4v4h4M8 20v-4H4m12 4v-4h4',
  expand:'M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5',
  report:'M14 3H5v18h14V8l-5-5Zm0 0v6h5M9 17v-3m3 3v-6m3 6v-4',
  arrow:'M4 12h16m-6-6 6 6-6 6',prev:'m15 6-6 6 6 6',next:'m9 6 6 6-6 6',down:'m6 9 6 6 6-6',
  calendar:'M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm3-3v6m8-6v6M3 11h18M8 15h1m3 0h1m3 0h1M8 18h1m3 0h1',
  target:'M18 9a8 8 0 1 1-4-4m1 7a4 4 0 1 1-4-4m0 5 9-10m-3 3 .4-3.4L21 1l-.3 3 2 .4L20 7Z',
  flag:'M5 21V4m0 0c6-5 8 4 15 0v10c-7 4-9-5-15 0',
  bars:'M4 20V11m6 9V5m6 15V9m5 11H2',
  repeat:'M4 9a8.7 8.7 0 0 1 15-3l2 2V3m0 5h-5M3 16h5m-5 5v-5l2 2a8.7 8.7 0 0 0 15-3',
  check:'m5 12 4 4L19 6',sun:'M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0ZM12 1v2m0 18v2M1 12h2m18 0h2M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2',
  moon:'M20 15A9 9 0 0 1 9 3a9 9 0 1 0 11 12Z',
  print:'M6 9V3h12v6M6 17H3V9h18v8h-3M6 14h12v7H6zM17 11.5h1',
  save:'M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4',cross:'m6 6 12 12M6 18 18 6',plus:'M4 12h16M12 4v16',
  clock:'M21 12a9 9 0 1 0-18 0 9 9 0 1 0 18 0M12 7v6l4 2',
  book:'M12 6v15M3 4q6-1 9 2 4-3 9-2v15q-5-1-9 2-4-3-9-2Z',
  star:'m12 3 3 6 6 .8-4.5 4.6 1 6.5-5.5-3-5.6 3 1.1-6.5L3 9.8 9 9Z',
  users:'M14 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM2 21c0-9 16-9 16 0m-1-17q6 4 0 8m2 3q3 1 3 6',
  trend:'M2 18 9 11l4 4 8-9m-6 0h6v6',edit:'m4 16 12-12 4 4-12 12-5 1Zm9-9 4 4',
  play:'M6 4v16l13-8Z',copy:'M8 8h12v13H8ZM4 16V4h12'
};
const ic=(id,z=19)=>`<svg width="${z}" height="${z}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${path[id]}"/></svg>`;
const btn=(label,act,cl='secondary',title='')=>`<button type="button" class="${cl}" data-do="${act}" ${title?`aria-label="${esc(title)}" title="${esc(title)}"`:''}>${label}</button>`;
const link=(label,href,cl='textlink')=>`<a class="${cl}" href="#${href}">${label}</a>`;
const external=(label,url,icon,classes)=>`<a href="${url}" class="${classes}" target="_blank" rel="noopener noreferrer" title="Open ${label} in a new tab">${ic(icon,18)}${label}${ic('external',15)}</a>`;
const lab=(name,field)=>`<label class="field"><span>${name}</span>${field}</label>`;
const days=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
const months=['January','February','March','April','May','June','July','August','September','October','November','December'];
const colors=['teal','blue','violet','amber','coral','green','indigo'];
const cats=['Prospecting','Follow-up','Appointments','Team building','Training','Family','Health'];
const actions=['Personal invitations','Follow-ups within 48 hours','Owner appointments held','Referral requests','Coaching sessions','Weekly accountability meeting'];
const results=['New personal recruits','Businesses helped','New referral partners','Production points'];
const steps=['Write the goal and name the deadline.','Choose the action you can repeat.','Put the work on your calendar.','Review the numbers with a partner.'];
const reasons=['My family','My health','My time','My home','My community','My team','My personal growth','My financial goals','An experience I want','My legacy'];
const defaultPrompts=['Why is this year worth the effort?','What change would I notice?','What will I protect?'];
const horizons=['90 days','6 months','1 year','3 years','5 years'];
const metricLabels=['Personal recruits','Team recruits','Points','Recurring $','One-time $','Savings $'];
const dayms=86400000,first=Date.UTC(2026,11,28);
const now=new Date(),today=Date.UTC(now.getFullYear(),now.getMonth(),now.getDate());
const clamp=(n,a,b)=>Math.min(b,Math.max(a,n));
const weekOf=date=>clamp(Math.floor((date-first)/dayms/7),0,52);
const thisWeek=today<first?1:weekOf(today);
const date=(w,d=0)=>new Date(first+(w*7+d)*dayms);
const iso=d=>d.toISOString().slice(0,10);
const short=d=>months[d.getUTCMonth()].slice(0,3)+' '+d.getUTCDate();
const period=(w,end=w)=>short(date(w))+' – '+short(date(end,6));
const hour=h=>((h%12)||12)+(h<12?' AM':' PM');
const slotName=(w,d)=>short(date(w,d))+' '+days[d];
const which=w=>!w?'Kickoff':(w%13===0?'Review':'Week '+((w-1)%13+1));
const cycle=w=>w?Math.ceil(w/13):1;
const cycleAt=c=>1+(c-1)*13;
const weekLabel=w=>!w?'2027 kickoff':`Cycle ${cycle(w)} · ${which(w)}`;
const dayToday=(now.getDay()+6)%7;
let demo=false,mode='',sub='mission',theme='light',week=thisWeek,day=week===weekOf(today)&&today>=first&&today<=+date(52,6)?dayToday:0;
const W=(k,w=week)=>'w'+w+'_'+k,C=(k,c=cycle(week))=>'c'+c+'_'+k;
const blank=()=>Object.create(null);
let data=blank();
function verify(o){
  if(!o||typeof o!=='object'||Array.isArray(o))throw Error('Missing planner data.');
  const r=blank();
  for(const [key,v] of Object.entries(o)){
    if(!/^[a-zA-Z][a-zA-Z0-9_]{0,48}$/.test(key)||typeof v!=='string'||v.length>600)throw Error('Invalid planner entry.');
    if((key==='wk'&&!/^(?:[0-9]|[1-4]\d|5[0-2])$/.test(v))||(key==='day'&&!/^[0-6]$/.test(v)))throw Error('Invalid date selection.');
    r[key]=v;
  }
  return r;
}
function warning(s){$('warning').hidden=!s;$('warning').textContent=s;}
function read(){
  data=blank();untouched=false;
  try{
    const old=localStorage.getItem(KEY);
    if(old!==null)data=verify(JSON.parse(old));
    // Refresh only the previous starter text. Preserve personal edits and intentionally blank fields.
    if(data.edition==='starter'&&data.mission==='I help local employers find savings and take better care of their teams. I keep Friday afternoons free for my family.')data.mission=book.starterMission;
    const noGoal=!inc.stored('goal');
    untouched=old===null;
    if(untouched){week=thisWeek;data=Object.assign(blank(),suggested())}
    if(noGoal)inc.suggest(data.edition==='starter'?inc.example('goal'):inc.empty());
    theme=localStorage.getItem('dbr-planner-theme')==='dark'?'dark':'light';
  }
  catch{warning('Browser storage could not be read. Use Back up all to keep your edits.');}
  week=Number(data.wk??thisWeek);day=Number(data.day??(today>=first&&today<=+date(52,6)&&weekOf(today)===week?dayToday:0));
}
const v=(key,fallback='')=>data[key]??fallback;
const num=k=>Math.max(0,Number(data[k])||0);
const text=k=>esc(v(k));
function save(){
  if(demo)return;
  untouched=false;all('[data-do=blankEdition]').forEach(b=>b.hidden=true);
  try{localStorage.setItem(KEY,JSON.stringify(data));warning('');}
  catch{warning('Your browser could not save changes. Choose the rep code above and back up all before closing.');}
}
function field(key,name,hint='',len=90,value='',type='text',extras=''){
  const opts=`data-key="${key}" aria-label="${esc(name)}" placeholder="${esc(hint)}" maxlength="${len}" ${extras}`;
  const val=esc(v(key,value));
  return type==='area'?`<textarea ${opts} rows="3">${val}</textarea>`:`<input type="${type}" ${opts} value="${val}" autocomplete="off">`;
}
const int=(k,n,ph='0',max=9999999,min=0)=>field(k,n,ph,12,'','number',`min="${min}" max="${max}" inputmode="numeric" step="1"`);
const check=(k,n,ex='')=>`<input class="tick" data-key="${k}" aria-label="${esc(n)}" type="checkbox" ${v(k)==='1'?'checked':''} ${ex}>`;
const A=()=>inc.total('actual'),G=()=>inc.total('goal'),gap=()=>Math.max(0,G()-A());
const incomeView=()=>mode==='goal2030'?'goal2030':mode==='goal'?'goal':'actual';
const viewTarget=()=>mode==='goal2030'?inc.total('goal2030'):G();
function pct(a,b){return b?Math.round(100*a/b):null;}
const rate=(a,b)=>b?Math.min(100,pct(a,b)):0;
const bar=(val,tone='')=>`<div class="meter ${tone}"><i style="width:${clamp(val||0,0,100)}%"></i></div>`;
function score(w=week){
  let set=0,done=0;
  for(let i=0;i<6;i++){const g=num(W('g'+i,w)),a=num(W('a'+i,w));set+=g;done+=Math.min(g,a);}
  return {set,done,p:pct(done,set)};
}
const badge=(p)=>p===null?'—':p+'%';
const printBtn=name=>btn(ic('print')+' Print '+name,'print','secondary');
function weekBar(){
  return `<div class="weekSelect">${btn(ic('prev'),'prevWeek','iconBtn','Previous week').replace('<button',week?'<button':'<button disabled')}<label class="picker">${ic('calendar',17)} <span>${period(week)}</span><select data-pick="week" aria-label="Select a 2027 week">${list(53,w=>`<option value="${w}" ${w===week?'selected':''}>${period(w)} · ${weekLabel(w)}</option>`)}</select>${ic('down',14)}</label>${btn(ic('next'),'nextWeek','iconBtn','Next week').replace('<button',week<52?'<button':'<button disabled')}${week!==thisWeek&&today>=first&&today<=+date(52,6)?btn(ic('target',16),'today','iconBtn','Jump to this week'):''}</div>`;
}
function header(kicker,title,actions=''){
  return window.plannerArt.chapter(mode,sub,kicker,title,actions);
}
function metric(href,tone,icon,label,value,desc){
  return link(`<div class="mini ${tone}">${ic(icon,21)}</div><div><span>${label}</span><strong>${value}</strong><small>${desc}</small></div>`,href,'metric27');
}
function metrics(){
  const sc=score(),over=A()>G()&&G();
  return `<div class="metrics27">
    ${metric('calculator','teal','repeat','Actual recurring',money(A()),'per month')}
    ${metric('goal','blue','target','2027 Goal',money(G()),'per month by Dec 31')}
    ${metric('goal','amber','trend',over?'Above goal':'Recurring gap',G()?money(Math.abs(G()-A())):'—',G()?(over?'per month':gap()?'per month to go':'Goal reached'):'Set a monthly goal')}
    ${metric('cycle','violet','bars','Weekly execution',badge(sc.p),sc.set?sc.done+' of '+sc.set+' actions':'Choose weekly actions')}
  </div>`;
}
function dateStrip(){
  return `<div class="dates">${list(7,d=>`<button data-do="day-${d}" aria-pressed="${day===d}" class="${+date(week,d)===today?'today':''}" title="${slotName(week,d)}"><span>${days[d].slice(0,3)}</span><b>${date(week,d).getUTCDate()}</b>${range(3).some(i=>v(W('task'+d+i)))||range(15).some(i=>v(W('at'+d+'_'+i)))?'<i></i>':''}</button>`)}</div>`;
}
function priorities(d){
  return list(3,i=>{
    const tk=W('task'+d+i);
    return `<div class="priority">${check(W('done'+d+i),days[d]+' priority '+(i+1)+' complete',v(tk).trim()?'':'disabled')}${field(tk,days[d]+' priority '+(i+1),'Priority '+(i+1),28)}</div>`;
  });
}
function progressCard(){
  let sc=score();
  const tasks=[['plan','Write your mission',v('mission').trim()],['goal','Set a recurring income goal',G()>0],['cycle','Name a 12-week outcome',v(C('goal0')).trim()],['cycle','Choose weekly actions',sc.set],['week','Schedule your first time block',range(7).some(d=>range(15).some(i=>v(W('at'+d+'_'+i)).trim()))]];
  const n=tasks.filter(t=>t[2]).length;
  return `<article class="box"><div class="row between"><h2>${n===5?'Plan in motion':'Get started'}</h2><span class="count27">${n} / 5</span></div>${bar(n*20)}
   <div class="steps27">${tasks.map(([href,label,ok],i)=>link(`<b class="${ok?'ready':''}">${ok?ic('check',16):i+1}</b>${label}${ic('next',17)}`,href,'step27')).join('')}</div></article>`;
}
function agentEntry(id){
  return `<form class="agentEntry" novalidate>
    <label for="${id}">Enter your agent code</label>
    <div class="agentControls">
      <input type="text" class="codeInput" id="${id}" value="${rep}" placeholder="AA0233" autocomplete="off" autocapitalize="characters" spellcheck="false" enterkeyhint="go" aria-describedby="${id}Hint ${id}Error">
      <button type="submit" class="primary">Use code ${ic('arrow',17)}</button>
    </div>
    <small id="${id}Hint">Enter four digits with or without AA.</small>
    <span id="${id}Error" class="codeError" role="alert" hidden></span>
  </form>`;
}
function agentNumber(value){
  const match=value.trim().match(/^#?\s*(?:AA[ -]?)?(\d{4})$/i);
  return match?'AA'+match[1]:'';
}
function changeAgent(form){
  const input=form.querySelector('.codeInput'),error=form.querySelector('.codeError');
  const next=agentNumber(input.value);
  if(!next){
    error.textContent='Use four digits, for example 0233 or AA0233.';
    error.hidden=false;input.setAttribute('aria-invalid','true');input.focus();input.select();return;
  }
  if(next===rep){
    input.value=rep;
    if($('settings').open)$('settings').close();
    if(demo)changeDemo();else toast(rep+' is already active.');
    return;
  }
  if(demo&&!confirm('Leave the walkthrough and discard temporary changes to open '+next+'?'))return;
  if((!$('warning').hidden||$('storageStatus').classList.contains('storage-warning'))&&
     !confirm('Some entries may be unsaved. Cancel to back up your plan, or continue to '+next+'?'))return;
  // Reopen through the shared page so all data, links and print views use the same code.
  const dest=location.protocol==='file:'?new URL(location.href):new URL('/dbr/',location.origin);
  dest.searchParams.set('refid',next);
  dest.hash=location.hash;
  location.assign(dest.href);
}
function overview(){
  const appts=range(15).filter(i=>v(W('at'+day+'_'+i)).trim());
  const links=btn(ic('book',18)+(demo?' View example':' View my plan'),'edition','primary')+link(ic('calendar')+' Weekly planner','week','glass');
  const sample=demo?'':btn(ic('play',15)+' Try a walkthrough','demo','demoBtn');
  const entry=`<section class="agentBar" aria-label="Agent code and page link">
    ${agentEntry('agentCode')}
    <div class="agentShare"><span>renewalsforlifestyle.com/<b>${rep}</b>/</span>${btn(ic('copy',16)+' Copy link','link','secondary','Copy page link for '+rep)}</div>
  </section>`;
  return window.plannerArt.home(links,sample,text('mission'))+`  ${metrics()}
  ${planShelf()}
  ${entry}
  <div class="homeGrid">
  <article class="box"><div class="row between"><div><div class="kicker">${weekLabel(week)}</div><h2>My week</h2></div>${weekBar()}</div>
    ${dateStrip()}<div class="row between"><h3>${days[day]}’s priorities</h3>${link('Open planner '+ic('arrow',16),'week')}</div>
    ${priorities(day)}
    <div class="row between padtop"><h3>${ic('clock',16)} Time blocks</h3>${link(appts.length?'Edit':'Schedule time','week')}</div>
    ${appts.length?appts.map(i=>`<div class="agenda"><span>${hour(6+i)}</span>${text(W('at'+day+'_'+i))}</div>`).join(''):'<p>Choose a time for your first invitation or follow-up.</p>'}
  </article><div class="col" id="homeRight">${progressCard()}<article class="box quote27"><div class="kicker">Leadership notes</div><blockquote>“Think big and keep it simple.”</blockquote><b>Rich Thawley</b><p>Which person will you help take their next step this week?</p>${link('Make a commitment '+ic('arrow',16),'leadership')}</article></div></div>`;
}


function plan(){
  const tabNames={mission:'My mission',goals:'Milestones',reasons:'Top 10 reasons',leadership:'Leadership',months:'Monthly results'};
  const tabs=Object.entries(tabNames).map(([id,name])=>link(name,id==='mission'?'plan':id,'tab '+(id===sub?'chosen':''))).join('');
  let body='';
  if(sub==='mission')body=`<div class="two"><article class="box"><div class="kicker">01 / Direction</div><h2>Who am I building this for?</h2>
  ${lab('My mission',field('mission','My mission','How do I lead, who do I serve, and what do I protect?',200,'','area'))}
  ${lab('My core values',field('values','My core values','Integrity, courage, discipline…',96))}
  ${lab('What would an ordinary Tuesday look like if my plan worked?',field('life','Ideal Tuesday','Describe where you are, who is there and how you spend the day.',180,'','area'))}
  </article><article class="box"><div class="kicker">02 / Commitment</div><h2>What will I give in return?</h2>
  ${lab('The effort I will commit to',field('effort','What I will give','I will protect the first hour of my day for invitations and follow-up.',170,'','area'))}
  <h3>Three habits to change</h3><div class="pair labels"><span>Do less of</span><span>Replace with</span></div>
  ${list(3,i=>`<div class="pair">${field('stop'+i,'Stop habit '+(i+1),['Inbox first','Working through lunch','Leaving calls open'][i],50)}${field('start'+i,'New habit '+(i+1),['Invite before email','Walk at noon','Book the next call'][i],50)}</div>`)}
  <div class="row between padtop">${link('Next · Milestones '+ic('arrow',17),'goals','primary')}</div></article></div>`;
  if(sub==='goals')body=`<div class="two"><article class="box"><h2>What will be different?</h2><p>Write a measurable result at each milestone. Include the promotion, number of people helped or savings you want.</p>${horizons.map((label,i)=>lab(label,field('horizon'+i,label,['Train two new agents','Hold 24 owner reviews','Build a second leadership team','Pay off a business loan','Take a month off with family'][i],110))).join('')}</article>
  <div class="col"><article class="box"><div class="kicker">December 31, 2027</div><h2>${money(G())} recurring / month</h2>${bar(rate(A(),G()))}<p>${money(A())} actual · ${G()?money(gap())+' still to build':'Enter your goal to see the gap.'}</p><div class="row between">${link('Edit my 2027 Goal '+ic('arrow'),'goal','primary')}${link('See monthly targets '+ic('arrow',16),'months')}</div></article>
  <article class="box"><h2>My deadline</h2>${lab('Promotion or milestone',field('promotion','Promotion or milestone','The next step in my business',84))}${lab('Target date',field('deadline','Target date','',10,'','date','min="2027-01-01" max="2027-12-31"'))}${lab('Monthly savings target ($)',int('saveGoal','Monthly savings target'))}
  ${link('Choose my reasons '+ic('arrow',16),'reasons')}</article></div></div>`;
  if(sub==='reasons')body=`<article class="box"><div class="kicker">Personal motivation</div><h2>My top ten reasons</h2><p>Make each reason specific enough that reading it before your first call brings someone or something to mind.</p><div class="two reasons">${reasons.map((r,i)=>lab(`${String(i+1).padStart(2,'0')}   ${r}`,field('why'+i,r,defaultPrompts[i]||'Write your own reason…',105))).join('')}</div>${link('Plan how to lead '+ic('arrow',16),'leadership','primary')}</article>`;
  if(sub==='leadership')body=`<div class="two"><article class="box"><div class="kicker">Inspired by Rich Thawley</div><h2>Lead by example</h2><p>Model the work yourself, follow up promptly and help a teammate pursue a goal they chose.</p>
    ${lab('What skill will I demonstrate personally?',field('example','Personal example','Run a first appointment with a new agent',98))}
    ${lab('Who will I coach, and what do they want?',field('coach','Coaching commitment','Use initials. Capture their goal in their own words.',140,'','area'))}
    ${lab('My weekly check-in partner and time',field('partner','Accountability partner and time','Initials and meeting time',72))}
    ${lab('What will I recognize publicly?',field('praise','Recognition','A teammate who followed through on a promise',96))}</article>
    <article class="box"><div class="kicker">${weekLabel(week)} · ${period(week)}</div><h2>Follow-up list</h2><p>Use initials or a business nickname only. Choose when to follow up or guide a new agent through their first 72 hours.</p>
    ${list(4,i=>`<div class="follow">${check(W('fOk'+i),'Follow-up '+(i+1)+' complete')}<div>${field(W('f'+i),'Follow-up '+(i+1),'Initials and next step',27)}<div class="pair"><select data-key="${W('fType'+i)}" aria-label="Follow-up window ${i+1}">${['48h follow-up','72h fast start','Weekly coaching'].map((n,j)=>`<option value="${j}" ${num(W('fType'+i))===j?'selected':''}>${n}</option>`).join('')}</select>${field(W('fWhen'+i),'Start time for contact '+(i+1),'',20,'','datetime-local','min="2026-12-28T00:00" max="2028-01-02T23:59"')}</div><small id="due${i}">${due(i)}</small></div>${btn(ic('calendar',17),'follow-'+i,'iconBtn','Schedule deadline on planner')}</div>`)}
    ${link('View weekly planner '+ic('arrow',16),'week')}</article></div>`;
  if(sub==='months')body=yearPath()+`<article class="box"><div class="row between"><h2>2027 results</h2>${btn(ic('save')+' CSV','yearCSV')}</div><p>Log actual receipts for each month. Use the arrow to copy the current calculator amounts into a month. An empty month is unreported.</p><div class="scroll"><table class="months"><thead><tr><th>Month</th>${metricLabels.map(s=>`<th>${s}</th>`).join('')}<th>Copy</th></tr></thead><tbody>
    ${months.map((m,i)=>`<tr><th>${m.slice(0,3)}</th>${metricLabels.map((s,j)=>`<td>${int('m'+i+'_'+j,m+' '+s,'—',99999999999)}</td>`).join('')}<td>${btn(ic('copy',16),'capture-'+i,'iconBtn','Copy actual amounts to '+m)}</td></tr>`).join('')}</tbody><tfoot id="yearSum">${yearSum()}</tfoot></table></div></article>`;
  const bundle=external('Dreams Cloud Bundle','https://aileveragelab.pro/bundle/','cloud','secondary cloudBundle');
  const tools=`<nav class="subnav" aria-label="Plan chapters">${tabs}</nav><div class="group planActions">${bundle}${btn(ic('book',17)+' View full plan','edition','primary')}${printBtn('plan')}</div>`;
  return header('2027 / Business plan','My business plan',tools)+(sub==='mission'?planShelf(true):'')+body+(sub==='mission'?window.PlanEdition.showcase():'');
}
const sums=()=>metricLabels.map((s,j)=>months.reduce((acc,m,i)=>acc+num('m'+i+'_'+j),0));
const yearSum=()=>`<tr><th>Total</th>${sums().map((v,j)=>`<td>${j>=3?money(v):v}</td>`).join('')}<td></td></tr>`;
function deadline(i){
  let d=new Date(v(W('fWhen'+i)));
  if(!Number.isFinite(+d))return null;
  return new Date(d.getTime()+[48,72,168][num(W('fType'+i))%3]*3600000);
}
function due(i){const d=deadline(i);return d?('Due '+d.toLocaleString('en-US',{weekday:'short',month:'short',day:'numeric',hour:'numeric',minute:'2-digit'})):'Set a start time to see the deadline.';}
function yearPathBars(){
  const target=G();
  if(!target)return '<p>Set a monthly recurring goal to see all twelve targets.</p>';
  const points=book.checkpoints(num('opening'),target);
  const actuals=months.map((_,i)=>num('m'+i+'_3'));
  const high=Math.max(target,...actuals);
  return '<div class="paceMonths">'+months.map((name,i)=>{
    const logged=v('m'+i+'_3')!=='',actual=actuals[i];
    return `<div class="paceMonth" title="${name} 2027">
      <b>${money(points[i])}</b>
      <div class="paceColumns" aria-hidden="true"><i style="height:${points[i]/high*100}%"></i>${logged?'<i style="height:'+actual/high*100+'%"></i>':''}</div>
      <strong>${name.slice(0,3)}</strong>
      <span>${logged?money(actual):'—'}</span>
    </div>`;
  }).join('')+'</div>';
}
function yearPath(){
  return `<article class="box yearPath">
    <div class="row between"><div><div class="kicker">Monthly recurring income</div>
      <h2>${G()?'The path to '+money(G())+' a month':'My 12-month plan'}</h2></div>
      ${link('Edit my 2027 Goal '+ic('arrow',16),'goal','secondary')}</div>
    <div class="pathStart"><div>${lab('January starting amount ($)',int('opening','January starting amount','0',99999999999))}
      ${btn('Use current amount · '+money(A()),'useOpening','textlink')}</div>
      <div><p>These targets spread any increase evenly over 12 months. Enter actual recurring income below to compare your results.</p>
        <div class="paceKey"><span>Month-end target</span><span>Actual recurring</span></div></div></div>
    <div id="yearPathBars">${yearPathBars()}</div>
  </article>`;
}
function pace(){
  const weeks=num('weeks')||Math.max(1,53-Math.max(1,week));
  return book.paceFor(gap(),num('per'),num('close'),weeks);
}
function paceResult(){
  const {groups,meetings,weekly}=pace();
  return weekly?`<div class="paceLine"><strong>${groups.toLocaleString()} new relationships</strong>${ic('arrow')}<strong>${meetings.toLocaleString()} meetings</strong>${ic('arrow')}<strong>${weekly.toLocaleString()} per week</strong>${btn('Use this week','apply','primary')}</div>`:`<p>${!G()?'Enter a recurring goal in the calculator below.':!gap()?'Your current recurring income meets the target.':'Enter your expected income per relationship and closing rate.'}</p>`;
}
function gapLine(){
  const target=viewTarget(),year=inc.years[incomeView()]||'2027',diff=target-A();
  return `<div class="gapStats"><div><span>Actual / month</span><b>${money(A())}</b></div><div><span>${year} Goal / month</span><b>${money(target)}</b></div><div><span>${target&&diff<0?'Above goal / month':'Monthly gap'}</span><b>${target?money(Math.abs(diff)):'—'}</b></div><div><span>${target?pct(A(),target)+'% of goal':'No target yet'}</span>${bar(rate(A(),target))}</div></div>`;
}
function yearlyTargets(){
  const from=G(),to=inc.total('goal2030');
  return range(4).map(i=>i===0?from:i===3?to:from&&to?Math.round(from+(to-from)*i/3):0);
}
function longRange(){
  const marks=yearlyTargets(),from=marks[0],to=marks[3];
  const message=!to?'Enter a December 2030 target below or copy your 2027 amounts to get started.':!from?'Add a 2027 goal to see the two intervening years.':to===from?'Both goals call for the same monthly recurring income.':money(Math.abs(to-from))+(to>from?' more':' less')+' per month than your 2027 goal. The change is spread evenly over three years.';
  return `<div class="horizonTop"><div><h3>Three years beyond 2027</h3><p>${message}</p></div>
    <div class="group">${btn(ic('copy',15)+' Copy 2027 Goal','longBase-goal','secondary')}${btn('Use actuals','longBase-actual','textlink')}</div></div>
    <div class="horizonMarks">${marks.map((val,i)=>`<div><span>Dec ${2027+i}</span><strong>${val?money(val)+'<small> / mo</small>':'—'}</strong><i aria-hidden="true" style="--level:${rate(val,Math.max(from,to))}%"></i></div>`).join('')}</div>`;
}
function incomeHead(){
  const tabs=[['calculator','Actual income'],['goal','2027 Goal'],['goal2030','2030 Goal']].map(([id,label])=>{
    const current=id===mode;
    const a=link(label,id,'tab'+(id==='goal2030'?' horizonTab':'')+(current?' chosen':''));
    return current?a.replace('<a ','<a aria-current="page" '):a;
  }).join('');
  const score=external('My Dreams Score Report','https://dreamsscoreai.pro/','report','tab scoreLink');
  const calculator=external('DBR Income Calculator','https://dbrincomecalc.com/','calculator','tab dbrCalcLink');
  const kicker=mode==='goal2030'?'2030 Goal / Three-year outlook':mode==='goal'?'2027 Goal / Monthly income':'Actuals / Monthly income';
  const intro=header(kicker,'Income calculator',`<nav class="switcher incomeTabs" aria-label="Income views and tools">${tabs}${score}${calculator}</nav>`)+
    `<div class="box calcGap"><div id="gapLine">${gapLine()}</div>`;
  if(mode==='goal2030')return intro+`<div id="longRange">${longRange()}</div></div>`;
  return intro+`<details id="pace"><summary>${ic('target')} How many appointments would close the gap?</summary>
    <p>Assume current renewals stay in place and each new relationship contributes the same monthly amount by December. Change these estimates to match your own experience.</p>
    <div class="tri">${lab('Monthly recurring $ per new relationship',int('per','Monthly dollars per relationship','e.g. 200',1000000,1))}${lab('Held meetings that close (%)',int('close','Closing rate percent','e.g. 25',100,1))}${lab('Working weeks left in 2027',int('weeks','Working weeks',String(Math.max(1,53-Math.max(1,week))),52,1))}</div><div id="paceResult">${paceResult()}</div>
    <small>Each step rounds up. These are planning assumptions. Timing and actual commissions can vary.</small></details>
    ${mode==='goal'?'<div class="row between">'+btn(ic('copy',16)+' Start with actuals','base','textlink')+link('See monthly targets '+ic('arrow',16),'months')+'</div>':''}</div>`;
}
function activityRows(outcomes=false){
  const rows=outcomes?results:actions;
  return rows.map((s,j)=>{
    let i=j+(outcomes?6:0),label='Weekly measure '+(i+1);
    return `<div class="activity"><div>${field(W('label'+i),label,s,42,s)}</div><i class="mobileMeasure">Goal</i><i class="mobileMeasure">Actual</i><i class="mobileMeasure">Score</i>${int(W('g'+i),s+' goal')}${int(W('a'+i),s+' actual')}<span id="ratio${i}">${progress(i)}</span></div>`;
  }).join('');
}
function progress(i){
  let p=pct(num(W('a'+i)),num(W('g'+i)));
  return `<b>${badge(p)}</b>${bar(p,p>=85?'':'low')}`;
}
const legend=()=>'<div class="activity labels"><span>Measure</span><span>Goal</span><span>Actual</span><span>Score</span></div>';
function timeline(){
  let start=cycleAt(cycle(week));
  return list(13,i=>{
    let w=start+i,p=score(w).p;
    return btn(`<span>${badge(p)}</span><i style="--fill:${p||0}%"></i><b>${i===12?'Review':i+1}</b>`,'jump-'+w,'weekTile '+(week===w?'here ':'')+(p>=85?'hit':''),period(w)+' · '+which(w));
  });
}
function summaryScore(){
  const s=score();
  return `<div class="row between"><h2>Weekly actions</h2><b class="scorePill">${badge(s.p)}</b></div><p>${s.set?s.done+' of '+s.set+' planned actions completed. ':''}Aim for 85%. Each action counts up to its target so extra calls can’t cover missed coaching.</p>`;
}

const yearGuide=()=>`<a class="primary yearGuide" data-rep-link href="https://dreamsfaststart.com/brian-moran-12-week-year.html?refid=${rep}" target="_blank" rel="noopener noreferrer">${ic('book',18)} The 12 Week Year <span aria-hidden="true">↗</span></a>`;
const focusForWeek=()=>v(W('focus'),v(C('goal0')).slice(0,65));
function progressText(){
  const sc=score();
  return sc.set?sc.done+' of '+sc.set+' planned actions completed ('+badge(sc.p)+')':'Record weekly actions on the 12-week scorecard.';
}
function showPractice(){
  const section=$('goalScience');
  section.hidden=!['home','cycle'].includes(mode);
  $('workSteps').innerHTML='';
  $('goalGuide').innerHTML='';
  if(section.hidden)return;
  $('goalGuide').innerHTML=mode==='home'?yearGuide():link(ic('calendar',17)+' Open weekly planner','week','secondary');
  const row=(i,title,body)=>`<div class="practiceRow"><b aria-hidden="true">${i}</b><div><h3>${title}</h3>${body}</div></div>`;
  $('workSteps').innerHTML=`<div class="kicker">${weekLabel(week)} · ${period(week)}</div>
    ${row(1,'Write it.',field(W('focus'),'This week’s focus','What will you finish this week?',65,focusForWeek()))}
    ${row(2,'Plan it.',`<div class="ifThen">${lab('If',field(W('trigger'),'If this happens','It’s 9 AM on a weekday',72))}${lab('then I will',field(W('response'),'Then I will','Call ten business owners',90))}</div>`)}
    ${row(3,'Share it.',field('partner','Accountability partner and time','Partner’s initials and check-in time',72))}
    ${row(4,'Report it.',`<p id="practiceScore">${progressText()}</p><div class="group">${btn(ic('edit',16)+' Review my update','draftReport','secondary')}${mode==='home'?link('12-week scorecard '+ic('arrow',15),'cycle') : btn('Go to scorecard '+ic('clock',15),'toScore','textlink')}</div>`)}
  `;
}
function draftReport(){
  const lines=[(demo?'Example · ':'')+'DREAMS weekly update · '+period(week)+' · '+weekLabel(week)];
  const add=(label,val)=>{if(val.trim())lines.push(label+' — '+val.trim());};
  add('This week',focusForWeek());
  const trigger=v(W('trigger')).trim(),response=v(W('response')).trim();
  if(trigger&&response)lines.push('If '+trigger+', then I will '+response+'.');
  else add('Planned action',response);
  if(score().set)lines.push(progressText());
  ['Win','Obstacle','Next commitment'].forEach((label,i)=>add(label,v(W('review'+i))));
  if(lines.length===1)lines.push('My goal for this week was …\nI completed …\nMy next step is …');
  dialog('Weekly update',`<p>${v('partner').trim()?'Check-in with '+text('partner')+'. ':''}Edit this draft, then copy it into a message. Only the text below is copied. Nothing is sent automatically.</p>
    <textarea id="weeklyDraft" aria-label="Weekly update draft" rows="9">${esc(lines.join('\n'))}</textarea>
    <p class="draftNote">Draft edits last until you close this window.</p>
    <div class="group">${btn(ic('copy',17)+' Copy update','copyReport','primary')}${btn('Done','close')}</div><p id="draftStatus" role="status"></p>`);
}
async function copyReport(){
  const box=$('weeklyDraft'),status=$('draftStatus');
  if(!box.value.trim()){status.textContent='Enter an update to copy.';box.focus();return;}
  try{await navigator.clipboard.writeText(box.value);status.textContent='Copied. Paste the update into a message to your partner.';}
  catch{box.focus();box.select();status.textContent='Use Ctrl+C or ⌘C to copy the selected text.';}
}

function cycleView(){
  const c=cycle(week),start=cycleAt(c);
  return header('2027 / '+weekLabel(week),'12-week scorecard',yearGuide()+'<div class="group">'+weekBar()+printBtn('review')+'</div>')+
   `<article class="box cycleBox"><div class="row between"><nav class="subnav">${list(4,i=>btn('Cycle '+(i+1),'jump-'+cycleAt(i+1),'tab '+(c===i+1&&week?'chosen':'')))}</nav><span class="muted">${period(start,start+11)} · Review ${period(start+12)}</span></div>
   ${week===0?'<p>December 28 to January 3 is a kickoff week. Cycle 1 begins January 4. Set your outcomes now.</p>':week%13===0?'<p>Review week. Look back at the cycle, recognize progress and plan your next move.</p>':''}
   <div class="tri">${list(3,i=>lab('Outcome '+(i+1),field(C('goal'+i),'Cycle '+c+' outcome '+(i+1),['Serve 12 new businesses','Train three new partners','Protect Friday afternoons'][i],91)))}</div>
   <div id="timeline">${timeline()}</div></article>
   <div class="two"><article class="box"><div id="weeklyScore">${summaryScore()}</div>${legend()}${activityRows()}
   <div class="group padtop">${btn('Repeat goals through week 12','repeat','secondary')}${link('Schedule actions '+ic('arrow',16),'week')}</div>
   <p class="note27">Edit any measure name. Repeat fills completely empty weeks in this cycle, leaving existing entries alone.</p></article>
   <article class="box"><h2>Results</h2><p>Track what happened separately from what you did.</p>${legend()}${activityRows(true)}
   <h3 class="padtop">Accountability meeting</h3><p><span id="reviewPartner">${text('partner')||'Choose a partner and a regular meeting time.'}</span> ${link('Edit','leadership')}</p>
   ${['Win to celebrate','Obstacle to solve','My next commitment'].map((n,i)=>lab(n,field(W('review'+i),n,'',105))).join('')}${btn(ic('edit',16)+' Review my update','draftReport','secondary')}
   </article></div>`;
}


const hourKey=(d,h,w=week)=>W('at'+d+'_'+h,w);
const thoughts=['Choose the most important call before opening your inbox.','Protect the hours you promised your family.','Ask one more question before offering a solution.','Close each conversation with a clear next step.','Notice a teammate doing something right.','Review your promises before making new ones.','Give your best work a time and a place.'];
function quickActions(){
  const active=range(6).filter(i=>num(W('g'+i))>0);
  const s=score();
  if(!active.length)return `<div class="quick empty"><b>${ic('bars',17)} Weekly actions</b>${!demo?btn(ic('calendar',16)+' Add a starter week','starterWeek','secondary'):''}${link('Set targets in the scorecard '+ic('arrow',16),'cycle')}</div>`;
  return `<div class="quick">
    <div class="row between"><h3>${ic('bars',17)} Weekly actions</h3><span class="count27">${s.done} / ${s.set}   ·   ${badge(s.p)}</span></div>
    <div class="actionGrid">${active.map(i=>{
      const g=num(W('g'+i)),a=num(W('a'+i)),title=v(W('label'+i),actions[i])||actions[i];
      return `<div class="quickRow"><span>${esc(title)}</span><div>${btn('−','minus-'+i,'counter','Subtract one from '+title)}<strong>${a} / ${g}</strong>${btn('+','plus-'+i,'counter','Add one to '+title)}${btn(ic('calendar',17),'book-'+i,'counter','Schedule '+title)}</div>${bar(rate(a,g))}</div>`;
    }).join('')}</div>
    <small>Use + when you complete an action. The calendar button reserves time for it. Daily checkmarks track priorities separately.</small></div>`;
}
function template(){
  let has=Object.keys(data).some(k=>k.startsWith('ideal_'));
  dialog('My ideal week',`<p>Save the category names and time blocks you want to repeat. Your priorities, scores and notes stay with the original week.</p>
    <div class="col">${has?btn('Fill open times this week','loadIdeal','primary'):''}${btn(has?'Replace my ideal week':'Save this schedule as my ideal week','saveIdeal',has?'secondary':'primary')}</div>
    <p>${has?'Only empty time slots and unedited category names will be filled.':'Add your usual appointments, family time and training before saving.'}</p>`);
}
function ideal(copyIn){
  const keys=range(7).flatMap(d=>['cat'+d,...range(15).map(i=>'at'+d+'_'+i)]);
  if(!copyIn){
    if(!keys.some(k=>v(W(k)).trim()))return toast('Add time blocks or rename categories first.');
    if(keys.some(k=>v('ideal_'+k))&&!confirm('Replace the saved ideal week?'))return;
  }
  let n=0;
  for(let k of keys){
    let src=W(k),dest='ideal_'+k;
    if(copyIn)[src,dest]=[dest,src];
    if(copyIn&&(v(dest).trim()||!v(src).trim()))continue;
    if(!v(src).trim())delete data[dest];else{data[dest]=v(src);n++;}
  }
  save();render();toast(copyIn?'Filled '+n+' open entries.':'Ideal week saved.');
}
function weekView(){
  const tools=`<div class="group weekTools">${btn(ic('copy',16)+' Carry unfinished priorities','carry')}${btn(ic('clock',16)+' My ideal week','ideal')}${btn(ic('save',16)+' Calendar file','ics')}${link('Review my week '+ic('arrow',16),'cycle')}</div>`;
  return header('2027 / '+weekLabel(week),'Weekly planner',weekBar()+tools+printBtn('week'))+`
  <div class="box weekBox">
    <div class="tri missionLine">${lab('This week’s focus',field(W('focus'),'This week’s focus','One thing to finish',65,v(C('goal0')).slice(0,65)))}
      ${lab('Affirmation',field(W('affirm'),'Affirmation','I follow through on my promises.',44))}
      ${lab('Grateful for',field(W('thanks'),'Gratitude','A person or moment to remember',42))}
    </div>
    <div id="quickActions">${quickActions()}</div><div class="hline"><h3>01   Group your work</h3><small>Rename categories, then use the arrow to assign an item to a day.</small></div>
    <div class="buckets">${cats.map((n,i)=>`<div class="bucket ${colors[i]}">${field(W('cat'+i),'Category '+(i+1),n,16,n)}
      ${list(3,j=>`<div>${field(W('item'+i+j),n+' item '+(j+1),'Add item',27)}${btn(ic('arrow',14),'assign-'+i+'-'+j,'little','Assign '+n+' item '+(j+1))}</div>`)}</div>`).join('')}</div>
    <div class="hline"><h3>02   Pick daily priorities</h3><small>Mark priorities as you finish them.</small></div>
    <div class="justMobile">${dateStrip()}</div>
    <div class="weekgrid prios">${list(7,d=>`<div class="dayCol ${d===day?'viewDay':''}"><button class="dayName" data-do="day-${d}" aria-pressed="${d===day}">${days[d].slice(0,3)} <b>${short(date(week,d))}</b></button>${priorities(d)}</div>`)}</div>
    <div class="hline"><h3>03   Block the time</h3><small>Use local time. Calendar files include these one-hour blocks.</small></div>
    <div class="weekgrid schedule">
      ${list(7,d=>`<div class="dayCol ${d===day?'viewDay':''}"><div class="dayName">${days[d]}</div>${list(15,i=>`<label><span>${hour(i+6).replace(' ','').toLowerCase()}</span>${field(hourKey(d,i),days[d]+' '+hour(i+6),'',27)}</label>`)}</div>`)}
    </div>
    <div class="tri">${lab('Health or movement',field(W('health'),'Health or movement','Morning walk',42))}${lab('Family time',field(W('family'),'Family time','Sunday dinner',42))}${lab('End-of-week win',field(W('review0'),'Week win','Celebrate a win',105))}</div>
    <div class="row between"><p>${thoughts[week%7]}</p>${printBtn('week')}</div>
  </div>`;
}
function pick(w,d=day){
  week=clamp(w,0,52);day=clamp(d,0,6);data.wk=String(week);data.day=String(day);save();render();
}
function assign(i,j){
  let key=W('item'+i+j),item=j===-1?(v(W('label'+i),actions[i])||actions[i]).trim():v(key).trim();
  if(!item)return toast('Enter a task before assigning it.');
  dialog('Schedule this item',`${lab('Priority or appointment',`<input type="text" id="newItem" maxlength="27" value="${esc(item.slice(0,27))}">`)}${lab('Choose a day',`<select id="newDay">${days.map((n,d)=>`<option value="${d}" ${d===day?'selected':''}>${n} · ${short(date(week,d))}</option>`).join('')}</select>`)}
  ${lab('Time block',`<select id="newTime"><option value="-1">Priority only</option>${list(15,h=>`<option value="${h}">${hour(6+h)}</option>`)}</select>`)}
  <p>Add to the first empty priority slot. You can also reserve an hour without changing the score.</p>${btn('Add to planner','place','primary')}<p id="msg" role="status"></p>`);
  $('settings').querySelector('[data-do=place]').onclick=e=>{
    e.stopPropagation();
    item=$('newItem').value.trim();
    if(!item){$('msg').textContent='Enter a priority.';return;}
    const d=+$('newDay').value,t=+$('newTime').value,k=hourKey(d,t);
    const exist=range(3).find(a=>v(W('task'+d+a))===item);
    const a=exist??range(3).find(a=>!v(W('task'+d+a)).trim());
    if(a===undefined||t>=0&&v(k)&&v(k)!==item){$('msg').textContent='This day or time is full. Pick another opening.';return;}
    data[W('task'+d+a)]=item;
    if(t>=0)data[k]=item;
    $('settings').close();pick(week,d);toast('Added to '+days[d]+'.');
  };
}
function calendarFile(){
  let ev=[];
  for(let d=0;d<7;d++)for(let i=0;i<15;i++){
    const name=v(hourKey(d,i)).trim();if(!name)continue;
    const when=iso(date(week,d)).replaceAll('-','');
    const time=h=>when+'T'+String(h).padStart(2,'0')+'0000';
    const stamp=new Date().toISOString().replace(/[-:]/g,'').replace(/\.\d{3}/,'');
    const summary=name.replace(/\\/g,'\\\\').replace(/[\r\n]+/g,' ').replace(/[,;]/g,'\\$&');
    ev.push('BEGIN:VEVENT','UID:'+rep+'-'+time(i+6)+'@renewalsforlifestyle.com','DTSTAMP:'+stamp,'DTSTART:'+time(i+6),'DTEND:'+time(i+7),'SUMMARY:'+summary,'END:VEVENT');
  }
  if(!ev.length)return toast('Enter at least one time block first.');
  download('DREAMS-'+iso(date(week))+'.ics',['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//DREAMS//Agent Planner 2027//EN',...ev,'END:VCALENDAR',''].map(s=>{
    let line='',len=0;for(const c of s){const bytes=new TextEncoder().encode(c).length;if(len+bytes>74){line+='\r\n ';len=1;}line+=c;len+=bytes;}return line;
  }).join('\r\n'),'text/calendar;charset=utf-8');
}
function carry(){
  if(!week)return toast('This is the first week in the planner.');
  const tasks=[];
  for(let d=0;d<7;d++)for(let j=0;j<3;j++){
    const t=v(W('task'+d+j,week-1)).trim();
    if(t&&v(W('done'+d+j,week-1))!=='1')tasks.push({d,t});
  }
  if(!tasks.length)return toast('No unfinished priorities from the prior week.');
  const keys=range(7).flatMap(d=>range(3).map(j=>W('task'+d+j)));
  let added=0,full=0;
  for(const {d,t} of tasks){
    if(keys.some(k=>v(k).trim()===t))continue;
    const k=keys.find(k=>k.startsWith(W('task'+d))&&!v(k).trim())||keys.find(k=>!v(k).trim());
    if(k){data[k]=t;added++;}else full++;
  }
  save();render();toast('Copied '+added+' unfinished priorities.'+(full?' No space for '+full+'.':''));
}
function repeat(){
  const stop=cycleAt(cycle(week))+11;
  if(week>=stop)return toast('Choose an earlier week in this cycle.');
  if(!range(10).some(i=>num(W('g'+i))))return toast('Enter this week’s goals first.');
  let filled=0;
  for(let w=week+1;w<=stop;w++){
    if(range(10).some(i=>['label','a','g'].some(prefix=>v(W(prefix+i,w))!=='')))continue;
    for(let i=0;i<10;i++)for(const k of ['g','label'])if(v(W(k+i)))data[W(k+i,w)]=v(W(k+i));
    filled++;
  }
  save();render();toast('Repeated your goals in '+filled+' empty weeks.');
}
function toFollow(i){
  const end=deadline(i),name=v(W('f'+i)).trim();
  if(!end||!name)return toast('Enter the next step and start time first.');
  let t=Date.UTC(end.getFullYear(),end.getMonth(),end.getDate()),w=weekOf(t),d=(end.getDay()+6)%7,h=end.getHours()-6;
  if(t<first||t>+date(52,6)||h<0||h>14)return toast('The deadline is outside planner hours. Choose an earlier block manually.');
  const k=hourKey(d,h,w);if(v(k))return toast('Time already booked. Choose an earlier block manually.');
  data[k]=name;pick(w,d);location.hash='week';toast('Added to the hour containing your deadline.');
}


/* Print from a text snapshot so scroll position and input viewport cannot clip entries. */
function printhead(title,sub){
  return `<header><div class="printLogo"><img src="/dbr/assets/site/dreams-brand-logos.png" alt="DREAMS Business Resources"></div><div><h1>${title}</h1><small>${sub}</small></div><div class="code27">${demo?'EXAMPLE · ':''}${rep}<br><b>${title==='2030 Goal'?'2030':'2027'}</b></div></header>`;
}
function note(label,s=''){return `<div class="printNote"><b>${label}</b><span>${esc(s)}</span></div>`;}
function printWeek(){
  const sc=score();
  return `<section class="sheet27 landscape">${printhead('Weekly planner',weekLabel(week)+'   /   '+period(week))}
  <div class="paperTri">${note('Focus',v(W('focus'),v(C('goal0')).slice(0,65)))}${note('Affirmation',v(W('affirm')))}${note('Grateful for',v(W('thanks')))}</div>
  ${sc.set?`<div class="printedActions">${list(6,i=>num(W('g'+i))?`<div><span>${esc(v(W('label'+i),actions[i]))}</span><b>${num(W('a'+i))} / ${num(W('g'+i))}</b></div>`:'')}</div>`:''}
  <div class="printTitle">01   Group your work</div>
  <div class="seven">${cats.map((n,i)=>`<div class="pcolumn ${colors[i]}"><h4>${esc(v(W('cat'+i),n))}</h4>${list(3,j=>`<div class="pline"><span>${text(W('item'+i+j))}</span></div>`)}</div>`).join('')}</div>
  <div class="printTitle">02   Daily priorities</div>
  <div class="seven">${list(7,d=>`<div class="pcolumn"><h4>${days[d].slice(0,3)}   ${short(date(week,d))}</h4>${list(3,i=>`<div class="pline"><i class="pcheck">${v(W('done'+d+i))==='1'?'✓':''}</i><span>${text(W('task'+d+i))}</span></div>`)}</div>`)}</div>
  <div class="printTitle times"><b>03   Time blocks</b>${days.map(n=>`<span>${n}</span>`).join('')}</div>
  <div class="seven lined">${list(7,d=>`<div class="pcolumn">${list(15,h=>`<div class="pline"><b>${hour(6+h).replace(' ','').toLowerCase()}</b><span>${text(hourKey(d,h))}</span></div>`)}</div>`)}</div>
  <div class="paperTri last">${note('Health',v(W('health')))}${note('Family',v(W('family')))}${note('Win',v(W('review0')))}</div>
  <footer><b>${thoughts[week%7]}</b><span>Weekly actions   ${sc.set?sc.done+' / '+sc.set:'____ / ____'}     Execution   ${sc.set?sc.p+'%':'____%'}</span></footer></section>`;
}
function printPlan(){
  return `<section class="sheet27 portrait">${printhead('My business plan','Year ending December 31, 2027')}
  <div class="paperTri">${note('Actual recurring / mo',money(A()))}${note('Goal recurring / mo',money(G()))}${note('Target savings / mo',money(num('saveGoal')))}</div>
  <h3>My mission</h3>${note('Purpose',v('mission'))}${note('Core values',v('values'))}${note('My ideal Tuesday',v('life'))}${note('In return, I will',v('effort'))}
  <h3>My milestones</h3>${horizons.map((n,i)=>note(n,v('horizon'+i))).join('')}${note('Milestone & deadline',[v('promotion'),v('deadline')].filter(Boolean).join(' · '))}
  <h3>Habits I will change</h3>${list(3,i=>note('Change '+(i+1),[v('stop'+i),v('start'+i)].filter(Boolean).join(' → ')))}
  </section><section class="sheet27 portrait">${printhead('What keeps me going','My reasons and leadership commitments')}
  <h3>My top ten reasons</h3>${reasons.map((n,i)=>note((i+1)+'. '+n,v('why'+i))).join('')}
  <h3>Leading by example</h3>${note('Personal example',v('example'))}${note('Who I will coach',v('coach'))}${note('Weekly check-in',v('partner'))}${note('Recognition',v('praise'))}
  <h3>My commitment</h3>${note('Signed','')}${note('Date','')}</section>`;
}
function printCycle(){
  const sc=score();
  return `<section class="sheet27 portrait">${printhead('Weekly review',weekLabel(week)+'   /   '+period(week))}
    <h3>Cycle ${cycle(week)} outcomes</h3>${list(3,i=>note('Outcome '+(i+1),v(C('goal'+i))))}
    <h3>Actions and results</h3><table><thead><tr><th>Measure</th><th>Goal</th><th>Actual</th><th>Score</th></tr></thead><tbody>${[...actions,...results].map((s,i)=>`<tr><td>${i<6?'Action':'Result'} · ${esc(v(W('label'+i),s))}</td><td>${text(W('g'+i))}</td><td>${text(W('a'+i))}</td><td>${badge(pct(num(W('a'+i)),num(W('g'+i))))}</td></tr>`).join('')}</tbody></table>
    ${note('Execution',sc.set?sc.done+' of '+sc.set+' actions · '+badge(sc.p):'')}
    <h3>Accountability meeting</h3>${note('Partner',v('partner'))}${['Win','Obstacle','Next commitment'].map((n,i)=>note(n,v(W('review'+i)))).join('')}</section>`;
}
function printIncome(){
  const view=incomeView(),m=inc.models[view],year=inc.years[view],target=viewTarget();
  return `<section class="sheet27 portrait">${printhead(year?year+' Goal':'Actual income',year?'December '+year+' targets':'Current monthly income')}
    <div class="paperTri">${note('Actual recurring',money(A()))}${note((year||2027)+' goal recurring',money(target))}${note('Recurring gap',target?money(Math.max(0,target-A())):'—')}</div>
    ${['recurring','linear'].map(kind=>`<h3>${kind==='recurring'?'Recurring / month':'One-time / month'}   ${money(inc.total(view,kind))}</h3><table>${m[kind].map(r=>`<tr><td>${esc(r.name)}</td><td>${money(r.amount)}</td></tr>`).join('')}</table>`).join('')}
    ${year==='2030'?'<h3>Monthly recurring targets from 2027 to 2030</h3><div class="paperTri printYears">'+yearlyTargets().map((value,i)=>note('Dec '+(2027+i),value?money(value):'—')).join('')+'</div>':''}
    ${note('Annualized recurring',money(inc.total(view)*12))}${note('Income equivalent',money(inc.total(view)*1200/m.rate)+' at '+m.rate+'%')}
    <p>Illustration only. The annualized rate assumes twelve equal months. The income equivalent divides that rate by a hypothetical yield. It does not represent an asset value or a guaranteed return.</p></section>`;
}
let outlineOnly=false;
function paper(){
  const wall=window.plannerArt.printPoster();
  if(!wall&&!outlineOnly&&window.PlanEdition.print())return;
  const wide=!!wall||mode==='week'||mode==='home';
  $('paperSize').textContent='@page { size: letter '+(wide?'landscape':'portrait')+'; margin: 0.3in }';
  $('paper').innerHTML=wall||(wide?printWeek():mode==='plan'?printPlan():mode==='cycle'?printCycle():mode==='ecosystem'?printVision():printIncome());
  document.body.classList.add('printing');
  for(const e of all('#paper .landscape span,#paper .pcolumn h4')){
    if(!e.textContent)continue;
    for(let f=parseFloat(getComputedStyle(e).fontSize);(e.scrollWidth>e.clientWidth+1||e.scrollHeight>e.clientHeight+1)&&f>7.5;){f-=.5;e.style.fontSize=f+'px';}
    if(e.scrollWidth>e.clientWidth+1&&e.clientWidth>0){
      const ratio=e.clientWidth/e.scrollWidth;
      e.style.transformOrigin='left center';e.style.transform='scaleX('+ratio+')';
    }
  }
  for(const el of all('#paper .portrait:not(.unbound)')){
    if(el.offsetHeight>993&&el.offsetHeight<1340)el.style.zoom=(986/el.offsetHeight);
  }
}
function printVision(){return ['vision-2027','lead-2027'].map((s,i)=>`<section class="sheet27 portrait">${printhead('DREAMS Vision',i?'Lead by example':'My 2027 plan')}<img style="width:100%;margin:24px 0" src="${document.querySelectorAll('[data-image-viewer] img')[i].src}" alt=""><h3>Notes</h3>${list(8,()=>note('',''))}</section>`).join('');}
window.addEventListener('beforeprint',paper);
window.addEventListener('afterprint',()=>{outlineOnly=false;document.body.classList.remove('printing');$('paper').replaceChildren();});
async function doPrint(){
  if(mode==='plan'&&!outlineOnly&&!$('posterView').open){
    try{await window.PlanEdition.prepare()}catch{toast('The full plan could not load. Try the outline.');return}
  }
  paper();window.print();
}


function dialog(title,content){
  $('settings').innerHTML=`<div class="row between"><h2>${title}</h2>${btn(ic('cross'),'close','iconBtn','Close')}</div>${content}`;
  $('settings').showModal();
}
function settings(){
  dialog('Agent tools',`${agentEntry('toolsCode')}
  <p>Current code <strong>${rep}</strong>. Each code has a separate plan in this browser. Switching codes leaves your saved entries here.</p>
  <div class="col">
  ${btn(ic('book')+' View 2027 plan','edition','primary')}
  ${btn(ic('save')+' Download sample PDF','samplePDF')}
  ${mode==='plan'?btn(ic('print')+' Print two-page outline','printOutline'):''}
  ${btn(ic('save')+' Back up all','backup','primary')}
  ${btn('Import backup','import')}
  ${btn(ic('copy')+' Copy agent page link','link')}
  ${btn(ic('play')+(demo?' Return to my plan':' Explore an example'),'demo')}
  </div><p>Your code is public. A shared link includes only the code. Use a private backup to move your entries to another browser.</p>${location.protocol==='file:'?'<p>Private preview. The copied URL opens the current public site. This version has not been published.</p>':''}`);
  $('toolsCode').focus({preventScroll:true});$('toolsCode').select();$('settings').scrollTop=0;
}
function backup(){
  const obj={format:'DREAMS-planner-2027',version:2,rep,example:demo,exportedAt:new Date().toISOString(),planner:data,...inc.models};
  download('DREAMS-'+rep+'-2027-'+(demo?'Example-':'')+'Backup.json',JSON.stringify(obj,null,2),'application/json');
  toast('Full backup downloaded.');
}
function validIncome(m){
  for(const k of ['recurring','linear'])if(!Array.isArray(m?.[k])||m[k].length>100||m[k].some(e=>!e||typeof e.name!=='string'||!Number.isFinite(e.amount)||e.amount<0||e.amount>1e9))throw Error('Invalid income entries.');
  return inc.validate(m);
}
async function restore(e){
  const file=e.target.files[0];if(!file)return;
  try{
    if(demo)throw Error('Leave the example first.');
    if(file.size>3000000)throw Error('Choose a smaller backup.');
    const raw=JSON.parse(await file.text());
    if(raw.format==='DREAMS-planner-2027'&&[1,2].includes(raw.version)){
      const next=verify(raw.planner),actual=validIncome(raw.actual),goal=validIncome(raw.goal);
      const long=raw.version===2?validIncome(raw.goal2030):null;
      const changes=long?'your plan and all three income views':'your plan, actual income and 2027 goal';
      if(!confirm('Replace '+changes+' for '+rep+' with '+(raw.example?'example data':('the backup for '+String(raw.rep).slice(0,8)))+'?'+(long?'':' Your 2030 goal will stay unchanged.')))return;
      const before=[KEY,...Object.values(inc.keys)].map(k=>[k,localStorage.getItem(k)]);
      try{
        localStorage.setItem(KEY,JSON.stringify(next));inc.replace('actual',actual);inc.replace('goal',goal);
        if(long)inc.replace('goal2030',long);
        read();
      }catch(err){for(const [k,x] of before){if(x===null)localStorage.removeItem(k);else localStorage.setItem(k,x);}inc.demo(false);read();throw err;}
    }else{
      const only=validIncome(raw);
      if(!confirm('Import this legacy income backup into Actual income only? This replaces the actual amounts.'))return;
      inc.replace('actual',only);
    }
    render();toast('Backup restored.');
  }catch(err){toast('Import failed. '+err.message);}finally{e.target.value='';}
}

function readMission(){
  const m=book.repMission,view=$('morningReading');
  if(!view.firstElementChild){
    view.innerHTML=`<div class="readingCover">
      <img src="${book.url}" alt="">
      <div><h2 id="morningTitle">${esc(m.title)}</h2><p>${esc(m.prompt)}</p></div>
      <button type="button" aria-label="Close morning mission" class="iconBtn" autofocus>${ic('cross',21)}</button>
    </div>
    <div class="readingBody" tabindex="0" role="region" aria-labelledby="morningTitle">
      ${m.parts.map(p=>`<section>
        <h3><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${p.symbol}"/></svg>${esc(p.heading)}</h3>
        <p>${esc(p.body)}</p>
      </section>`).join('')}
      <div class="readingPledge">
        <h3>${esc(m.declaration)}</h3><p>${esc(m.promise)}</p>
        <strong>${m.refrain.map(line=>`<span>${esc(line)}</span>`).join(' ')}</strong>
      </div>
    </div>`;
    view.querySelector('button').onclick=()=>view.close();
  }
  view.showModal();
  view.querySelector('.readingBody').scrollTop=0;
}
function planShelf(inPlan=false){
  const edit=inPlan?lab('Name on the cover',field('agentName','Name on the cover','DREAMS Agent',65)):link(ic('edit',16)+' Personalize','plan','secondary');
  const fresh=untouched&&!demo;
  const title=demo?'Explore a fictional plan':fresh?'Your starter plan is ready.':'Your 2027 business plan';
  const info=demo?'Edits here are temporary. Return to your own plan to save changes.':v('edition')==='starter'?'Edit the suggested goals and schedule. Record your own results as you go.':'Your entries stay in this browser. Add starter ideas from My mission.';
  return `<section class="planShelf" aria-label="Business plan library">
    <button class="bookThumb" data-do="edition" aria-label="Preview your full-color plan"><img src="${book.url}" alt=""><span>2027<small>Business Plan</small></span></button>
    <div class="shelfCopy">
      <div class="shelfLead"><div class="shelfLabel">2027 &nbsp; / &nbsp; Six-page plan</div>
        <button type="button" class="morningLink" data-do="readMission" aria-haspopup="dialog">${ic('sun',16)} Read morning mission</button>
      </div>
      <h3>${title}</h3><p>${info}${fresh?' '+btn('Start blank','blankEdition','inlineEdition'):''}</p>
    </div>
    <div class="shelfActs">${edit}
    <div class="shelfSample">${btn(ic('book',16)+' View sample','viewSample','secondary')}${btn(ic('save',16)+' Sample PDF','samplePDF','primary','Download the generic sample PDF')}</div>
    ${inPlan&&!demo&&!fresh?btn('Fill open fields with starter ideas','useStarter','textlink'):''}
    </div></section>`;
}
function suggested(){
  const target=inc.stored('goal')?G():book.sampleGoal();
  const {weekly:count}=book.paceFor(target-A(),num('per')||book.terms.per,num('close')||book.terms.close,num('weeks')||book.terms.weeks);
  return book.starter(week,Math.min(9999999,count||3),A());
}
function blankEdition(){
  if(!untouched||demo){render();return}
  if(!confirm('Remove the suggested goals and schedule to start with a blank plan? Your actual income stays as entered.'))return;
  data=blank();if(!inc.stored('goal'))inc.suggest(inc.empty());save();render();toast('Blank plan ready. The sample is always available.');
}
function fillStarter(weekOnly=false){
  if(demo)return;
  if(!confirm(weekOnly?'Add suggested goals, priorities and time blocks to open slots for '+period(week)+'? Existing entries stay in place.':'Fill open planning fields, including the selected week, with editable suggestions? Your entries, recorded results and saved calculator values stay in place.'))return;
  let count=0;
  try{
    const fields=suggested();
    for(const [k,val] of Object.entries(fields)){
      if(weekOnly&&!k.startsWith(W('')))continue;
      if(!(k in data)||data[k].trim()===''){
        if(k.includes('_task')&&data[k.replace('_task','_done')]==='1')continue;
        if(/_f(When|Type)\d$/.test(k)&&v(k.replace(/When|Type/,'')).trim()!==fields[k.replace(/When|Type/,'')])continue;
        data[k]=val;count++;
      }
    }
    if(!weekOnly&&!inc.stored('goal'))inc.suggest(inc.example('goal'));
    save();render();toast(count?'Starter ideas added to open fields.':'All the planning fields already have entries.');
  }catch{toast('Unable to load suggestions. Your saved plan is unchanged.')}
}
function snapshot(generic=false){
  const sample=generic||demo;
  const models=generic?{actual:inc.example('actual'),goal:inc.example('goal')}:inc.models;
  return {d:generic?book.example():{...data},w:generic?5:week,sample,
    actual:structuredClone(models.actual),goal:structuredClone(models.goal),labels:actions,results,reasons,horizons};
}
window.PlanEdition.connect(snapshot,ic,()=>demo);
$('leaveDemo').addEventListener('edition-return',()=>{
  if(!demo)return;
  demo=false;inc.demo(false);read();render();
});
function changeDemo(){
  if(demo){
    if(!confirm('Leave the example and discard changes to its fictional figures?'))return;
    demo=false;inc.demo(false);read();
  }else{
    demo=true;week=5;day=2;data=Object.assign(blank(),book.example());inc.demo(true);
  }
  if(location.hash!=='#home')location.hash='home';else{render();window.scrollTo(0,0);}
}
function update(){
  if($('practiceScore'))$('practiceScore').textContent=progressText();
  if($('reviewPartner'))$('reviewPartner').textContent=v('partner').trim()||'Choose a partner and a regular meeting time.';
  if(mode==='cycle'&&data[W('focus')]===undefined){
    const focus=$('workSteps').querySelector('input');
    if(focus)focus.value=focusForWeek();
  }
  if($('weeklyScore')){
    $('weeklyScore').innerHTML=summaryScore();$('timeline').innerHTML=timeline();
    range(10).forEach(i=>$('ratio'+i).innerHTML=progress(i));
  }
  if($('homeRight'))$('homeRight').firstElementChild.outerHTML=progressCard();
  if($('yearSum')){$('yearSum').innerHTML=yearSum();$('yearPathBars').innerHTML=yearPathBars();}
  if($('gapLine'))$('gapLine').innerHTML=gapLine();
  if($('paceResult'))$('paceResult').innerHTML=paceResult();
  if($('longRange'))$('longRange').innerHTML=longRange();
  if($('due0'))range(4).forEach(i=>$('due'+i).textContent=due(i));
}
function edit(e){
  const el=e.target,k=el.dataset.key;
  if(!k)return;
  let val=el.type==='checkbox'?(el.checked?'1':''):el.value;
  if(el.type==='number'&&val!==''){
    val=String(clamp(Math.round(+val||0),Number(el.min)||0,+el.max));
    if(el.value!==val)el.value=val;
  }
  data[k]=val;
  if(k.includes('_task')){
    const box=el.closest('.priority').querySelector('.tick');box.disabled=!val.trim();
    if(box.disabled){box.checked=false;data[box.dataset.key]='';}
    const old=document.querySelector('.dates');
    if(old)old.outerHTML=dateStrip();
  }
  save();update();
}
document.addEventListener('input',edit);
document.addEventListener('change',e=>{
  if(e.target.dataset.pick==='week')pick(+e.target.value);
  else if(e.target.tagName==='SELECT'&&e.target.dataset.key)edit(e);
});
document.addEventListener('income-change',update);
document.addEventListener('income-edited',()=>{if(!demo&&untouched)save()});
function style(){
  document.documentElement.dataset.theme=theme;
  $('theme').innerHTML=ic(theme==='dark'?'sun':'moon');
  $('theme').title=theme==='dark'?'Light mode':'Dark mode';
}
function render(){
  const hash=location.hash.slice(1);
  sub=['goals','reasons','leadership','months'].includes(hash)?hash:'mission';
  const section=['goal-compare','goal2030-compare'].includes(hash)?hash.split('-')[0]:hash;
  mode=sub!=='mission'?'plan':['plan','week','cycle','calculator','goal','goal2030','ecosystem'].includes(section)?section:['compare','income-streams'].includes(hash)?'calculator':['lifestyle','mindset','dream-carousel'].includes(hash)?'ecosystem':'home';
  const vision=mode==='ecosystem',income=['calculator','goal','goal2030'].includes(mode);
  document.body.dataset.view=mode;
  if(mode==='plan')window.PlanEdition.prepare().catch(()=>{});
  document.title='DREAMS 2027 | '+({plan:'Business plan',week:'Weekly planner',cycle:'12-week scorecard',calculator:'Actual income',goal:'2027 Goal',goal2030:'2030 Goal',ecosystem:'Vision',home:'Overview'})[mode];
  style();
  $('demoLine').hidden=!demo;
  if(location.protocol==='file:')$('copyPageLink').title='Copies the existing live agent link. This private preview is available locally only.';
  all('.desktop-nav a,.mobile-nav a').forEach(a=>{
    if(a.hash==='#'+(income?'calculator':mode))a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');
  });
  const a=$('planner'),b=$('incomeHead'),c=$('visionHead');
  a.hidden=vision||income;b.hidden=!income;c.hidden=!vision;
  for(const id of ['calculator','compare'])$(id).hidden=!income;
  document.querySelector('.next-step').hidden=!income;
  for(const id of ['ecosystem','mindset','lifestyle','dream-carousel'])$(id).hidden=!vision;
  if(income){
    const view=incomeView(),year=inc.years[view];
    inc.open(view);
    document.querySelector('.next-step a').href=year?'#'+view+'-compare':'#compare';
    document.querySelector('.next-step a').textContent=year?'Test the '+year+' goal ↓':'Test actual income ↓';
    document.querySelector('.next-step span').textContent=year?'Start the illustration at your December '+year+' target.':'Start the illustration at your current income.';
  }
  a.innerHTML=a.hidden?'':({home:overview,plan,cycle:cycleView,week:weekView})[mode]();
  b.innerHTML=income?incomeHead():'';
  c.innerHTML=vision?header('DREAMS Business Resources','Vision','<div class="group">'+btn(ic('target',16)+' Written goals','science')+link('Dream destinations '+ic('down',15),'dream-carousel','secondary')+'</div>'+printBtn('slides')):'';
  window.plannerArt.mount();
  if($('sampleReader'))window.PlanEdition.mountShowcase($('sampleReader'));
  showPractice();
  $('rise').disabled=window.scrollY<=2;
}
function navigate(){
  if($('morningReading').open)$('morningReading').close();
  if($('bookView').open)$('bookView').close();
  render();
  const id=location.hash.slice(1);
  requestAnimationFrame(()=>{
    if(['goal-compare','goal2030-compare','compare','income-streams','mindset','lifestyle','dream-carousel'].includes(id))$(id.endsWith('-compare')?'compare':id).scrollIntoView({behavior:'instant'});
    else window.scrollTo({top:0,behavior:'instant'});
  });
}
function act(key){
  const [what,a,b]=key.split('-'),i=+a;
  const menu=$('settings');
  if(menu.open&&what!=='place'&&what!=='copyReport')menu.close();
  switch(what){
   case 'edition':window.PlanEdition.open(false);break;
   case 'readMission':readMission();break;
   case 'printOutline':outlineOnly=true;doPrint();break;
   case 'viewSample':window.PlanEdition.open(true);break;
   case 'samplePDF':window.PlanEdition.download(true);break;
   case 'useStarter':fillStarter();break;
   case 'starterWeek':fillStarter(true);break;
   case 'blankEdition':blankEdition();break;
   case 'toScore':$('weeklyScore').scrollIntoView({block:'start'});break;
   case 'draftReport':draftReport();break;
   case 'copyReport':copyReport();break;
   case 'science':$('studyGraphic').click();break;
   case 'day':pick(week,i);break;
   case 'prevWeek':pick(week-1);break;
   case 'nextWeek':pick(week+1);break;
   case 'jump':pick(i);break;
   case 'assign':assign(i,+b);break;
   case 'book':assign(i,-1);break;
   case 'plus':case 'minus':{
     const k=W('a'+i);
     data[k]=String(clamp(num(k)+(what==='plus'?1:-1),0,9999999));
     save();$('quickActions').innerHTML=quickActions();
     $('quickActions').querySelector('[data-do="'+key+'"]')?.focus({preventScroll:true});break;
   }
   case 'ideal':template();break;
   case 'saveIdeal':ideal(false);break;
   case 'loadIdeal':ideal(true);break;
   case 'today':pick(thisWeek,dayToday);break;
   case 'follow':toFollow(i);break;
   case 'print':doPrint();break;
   case 'repeat':repeat();break;
   case 'carry':carry();break;
   case 'ics':calendarFile();break;
   case 'demo':changeDemo();break;
   case 'link':$('copyPageLink').click();break;
   case 'backup':backup();break;
   case 'import':if(demo)toast('Leave the example before importing.');else $('backupFile').click();break;
   case 'longBase':{
    if(mode!=='goal2030'||!['actual','goal'].includes(a))break;
    const source=a==='actual'?'actual income':'your 2027 goal';
    if(confirm('Replace the 2030 amounts and settings with a separate copy of '+source+'? The original will stay unchanged.')){
      try{inc.replace('goal2030',inc.models[a]);toast('Copied. Adjust the 2030 targets below.')}catch{toast('Unable to save. Back up your work.')}
    }break;
   }
   case 'base':
    if(confirm('Replace both sets of goal streams with a copy of actual income? Your actuals stay unchanged.')){
      try{inc.replace('goal',inc.models.actual);toast('Starting amounts copied. Adjust your goal below.');}catch{toast('Unable to save. Back up your work.');}
    }break;
   case 'apply':{
    const n=pace().weekly;
    if(n>9999999){toast('This target exceeds the scorecard limit. Check your assumptions.');break;}
    if(n&&confirm('Use '+n+' owner appointments held as the goal for '+period(week)+'? This updates action 3.')){
      data[W('g2')]=String(n);data[W('label2')]=actions[2];save();location.hash='cycle';
    }break;
   }
   case 'useOpening':{
    if(!num('opening')||confirm('Change the January starting amount to '+money(A())+' per month?')){
      data.opening=String(A());save();render();
    }break;
   }
   case 'capture':
    if(confirm('Copy the current actual recurring and one-time figures to '+months[i]+'?')){
      data['m'+i+'_3']=String(A());data['m'+i+'_4']=String(inc.total('actual','linear'));save();render();
    }break;
   case 'yearCSV':{
    const rows=[['Month',...metricLabels],...months.map((m,i)=>[m,...metricLabels.map((_,j)=>v('m'+i+'_'+j)===''?'':num('m'+i+'_'+j))]),['Total',...sums()]];
    download('DREAMS-'+rep+'-2027-results.csv',rows.map(row=>row.join(',')).join('\r\n'),'text/csv');break;
   }
  }
}
document.addEventListener('click',e=>{
  if(e.target.closest('[data-to-top]')){
    e.preventDefault();window.scrollTo({top:0,behavior:'instant'});$('main-content').focus({preventScroll:true});return;
  }
  const b=e.target.closest('[data-do]');if(b)act(b.dataset.do);
  const link=e.target.closest('a[href^="#"]');
  if(link&&link.hash!=='#main-content'&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey){
    e.preventDefault();
    if(location.hash===link.hash)navigate();else location.hash=link.hash;
  }
});
$('repTools').onclick=settings;
document.addEventListener('submit',e=>{
  if(!e.target.matches('.agentEntry'))return;
  e.preventDefault();changeAgent(e.target);
});
document.addEventListener('focusin',e=>{if(e.target.matches('.codeInput'))e.target.select()});
document.addEventListener('input',e=>{
  if(!e.target.matches('.codeInput'))return;
  e.target.removeAttribute('aria-invalid');
  e.target.form.querySelector('.codeError').hidden=true;
  // Don't let an agent copy the previous page link while entering a new code.
  const copy=e.target.form.parentElement.querySelector('[data-do="link"]');
  if(copy)copy.disabled=agentNumber(e.target.value)!==rep;
});
window.addEventListener('pageshow',e=>{
  if(!e.persisted)return;
  if($('settings').open)$('settings').close();
  all('.agentEntry').forEach(form=>{
    form.reset();form.querySelector('.codeInput').dispatchEvent(new Event('input',{bubbles:true}));
  });
});
$('saveBackup').onclick=backup;$('importBackup').onclick=()=>act('import');$('backupFile').onchange=restore;
$('printBtn').onclick=doPrint;$('leaveDemo').onclick=changeDemo;
$('theme').onclick=()=>{theme=theme==='dark'?'light':'dark';try{localStorage.setItem('dbr-planner-theme',theme);}catch{}style();};
$('rise').onclick=()=>window.scrollBy(0,-innerHeight*.77);$('fall').onclick=()=>window.scrollBy(0,innerHeight*.77);
const scrollNav=()=>{$('rise').disabled=scrollY<=2;$('fall').disabled=scrollY+innerHeight>=document.documentElement.scrollHeight-2;};
window.addEventListener('scroll',scrollNav,{passive:true});new ResizeObserver(scrollNav).observe(document.body);
window.addEventListener('hashchange',navigate);
$('visionHead').after($('ecosystem'));
$('lifestyle').before($('dream-carousel'));
read();navigate();
})();
