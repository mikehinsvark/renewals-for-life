/* One source for the editable starter, the fictional walkthrough and the downloadable example. */
(() => {
'use strict';
const inc=window.incomes, money=inc.format;
// Keep the spoken reading, print preview and exported plan in sync.
const repMission={
  title:"The DREAMS Rep Mission Statement",
  prompt:"Read this out loud every morning before your first call.",
  parts:[
    {
      heading:"Who I'm Becoming",
      symbol:"M2 18h20M6 21h12M6 15a6 6 0 0 1 12 0M12 2v3M2 6l2 2M22 6l-2 2M1 13h1M22 13h1",
      body:"My thoughts drive my actions, and my actions build my reality. I lock my mind on the person I am becoming, and I hold that vision until I grow into it."
    },
    {
      heading:"What I Stand On",
      symbol:"M12 2 3.5 5.5V11c0 5 4.5 9 8.5 11 4-2 8.5-6 8.5-11V5.5ZM8 12l2.7 2.7L16 9",
      body:"I stand on Integrity, Honesty, Courage, Determination, and Discipline. I tell the truth and treat people right—even when it costs me the sale. I guard my character with the people I choose and the habits I keep."
    },
    {
      heading:"How I Lead",
      symbol:"M14 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM2 21c0-9 16-9 16 0m-1-17q6 4 0 8m2 3q3 1 3 6",
      body:"I lead from the front. I am a Do-It-First Leader. I never ask my team to do what I haven't done myself. I believe in people before they believe in themselves—and that's why they trust me. I serve first, I help others win, and I build leaders. I am a Hero Maker."
    },
    {
      heading:"How I Work",
      symbol:"M21.5 12A9.5 9.5 0 1 1 12 2.5M17 12a5 5 0 1 1-5-5M12 12l6-6m0 0V3l3-2v2h2l-2 3Z",
      body:"I prospect and invite every single day. Rejection is just data. Objections are just questions. Procrastination is the only real enemy. I bring relentless passion, emotional drive, and razor-sharp focus to everything I do. I am the best producer & recruiter I know—and I'm still getting better."
    }
  ],
  declaration:"My Declaration",
  promise:"Quitting is not an option. I don't wait for success—I earn it through daily action.",
  refrain:["I DESERVE success.","I EARN success.","I WILL HAVE success!"]
};
const pages=['Cover','My direction','Income goals','12-week cycles','A week in focus','Reasons & leadership'];
const places=['plan','goals','goal','cycle','week','leadership'];
const seq=n=>Array.from({length:n},(_,i)=>i);
const iso=(w,d)=>new Date(Date.UTC(2026,11,28+7*w+d)).toISOString().slice(0,10);
const dayLabel=v=>{const d=new Date(v+'T12:00:00Z');return Number.isFinite(d.getTime())?d.toLocaleDateString('en-US',{month:'short',day:'numeric',timeZone:'UTC'}):v};
const range=(a,b=a)=>dayLabel(iso(a,0))+' – '+dayLabel(iso(b,6));
const agenda=[
  ['Invite local owners','Review open proposals'],
  ['Meet a referral partner','Prepare owner reviews'],
  ['Call four owners','Send meeting recaps'],
  ['Lead a team demo','Review introductions'],
  ['Review my scorecard','Recognize a teammate'],
  ['Take a family hike','Keep my phone off'],
  ['Plan next week','Dinner with family']
];
const appointments=[
  [[9,'Owner invitations'],[14,'Proposal reviews']],
  [[9,'Partner calls'],[14,'Meeting recaps']],
  [[9,'Owner calls'],[14,'Coaching call']],
  [[9,'Owner calls'],[13,'Team demo']],
  [[9,'Owner calls'],[11,'Weekly review'],[12,'Family afternoon']],
  [[9,'Trail walk'],[13,'Lunch together']],
  [[16,'Plan the week'],[18,'Family dinner']]
];
const buckets=[
  ['Chamber invitations','Contact local employers','Ask for introductions'],
  ['Renewal check-ins','Send meeting notes','Confirm next steps'],
  ['Cost reviews','Confirm owner agendas','Prepare comparisons'],
  ['Coach a new agent','Practice discovery calls','Recognize a teammate'],
  ['Practice the demo','Review a case study','Watch training replay'],
  ['Family hike','Protect Friday afternoon','Sunday dinner'],
  ['Morning walk','Plan meals','Strength training']
];
const cycles=[
 ['Help 12 employers review costs','Train two referral partners','Protect Friday afternoons'],
 ['Lead a benefits workshop','Coach two agents through a review','Schedule a family trip'],
 ['Visit six partner offices','Start a peer practice group','Take a week away from work'],
 ['Review every renewal date','Help a teammate lead a workshop','Plan January with my family']
];
const recurring=model=>model.recurring.reduce((sum,r)=>sum+Number(r.amount),0);
const sampleGoal=()=>recurring(inc.example('goal'));
const terms={per:200,close:25,weeks:44};
function paceFor(balance,per=terms.per,close=terms.close,weeks=terms.weeks){
  const groups=per>0?Math.ceil(Math.max(0,balance)/per):0;
  const meetings=close>0?Math.ceil(groups*100/close):0;
  return {groups,meetings,weekly:weeks>0?Math.ceil(meetings/weeks):0};
}
function checkpoints(opening,target){
  const start=Math.min(opening,target);
  return seq(12).map(i=>Math.round(start+(target-start)*(i+1)/12));
}
function weekPlan(w,meetings=paceFor(sampleGoal()).weekly){
  const d={},put=(k,x)=>d['w'+w+'_'+k]=String(x);
  const g=[20,12,meetings,4,1,1,1,3,1,1000];
  g.forEach((n,i)=>put('g'+i,n));
  Object.entries({
    focus:'Confirm the next step with every owner I meet.',
    trigger:'I start my weekday outreach',response:'call four owners before checking email.',
    affirm:'I listen before I offer a solution.',thanks:'My family and the partners who trust me.',
    health:'Walk before the first call.',family:'Keep Friday afternoon free.'
  }).forEach(([k,x])=>put(k,x));
  agenda.forEach((items,i)=>items.forEach((t,j)=>put('task'+i+j,t)));
  buckets.forEach((items,i)=>items.forEach((t,j)=>put('item'+i+j,t)));
  appointments.forEach((items,i)=>items.forEach(([h,t])=>put('at'+i+'_'+(h-6),t)));
  // Arrange up to two half-hour reviews per morning. Leave the remaining time flexible.
  [0,2,1,3,4].forEach((day,i)=>{
    const count=Number(meetings>i)+Number(meetings>i+5);
    if(count)put('at'+day+'_'+(day===4?4:5),count===2?'2 owner reviews':'1 owner review');
  });
  ['Owner review recap','New agent welcome','Partner introduction','Weekly coaching check'].forEach((t,i)=>{
    put('f'+i,t);put('fType'+i,[0,1,0,2][i]);put('fWhen'+i,iso(w,i)+'T'+['10','11','14','09'][i]+':00');
  });
  return d;
}
const missionLines=[
  'I lead from the front and set the pace through action.',
  'I help employers keep more of what they earn.',
  'And I build it all without ever trading my family, faith, or health for the hustle.'
];
const starterMission=missionLines.join(' ');
function starter(w=1,meetings=paceFor(sampleGoal()).weekly,opening=0){
  const d={
    edition:'starter',agentName:'DREAMS Agent',mission:starterMission,
    values:'Listen first. Explain the choices clearly. Keep every promise.',
    life:'On Tuesday I meet an owner and a referral partner before lunch. I send both recaps by three and make it home for dinner.',
    effort:'I will protect my first hour for outreach and end each conversation with a date for the next step.',
    promotion:'Coach two new agents through their first business reviews',deadline:'2027-03-26',
    saveGoal:'500',opening:String(opening),per:String(terms.per),close:String(terms.close),weeks:String(terms.weeks),
    example:'Show a new agent how to ask an owner about rising costs, then pause and listen.',
    coach:'Help two new agents prepare for an owner meeting. Let each lead the next one.',
    partner:'My accountability partner and I meet Fridays at 11 AM.',
    praise:'Thank a teammate who kept a difficult promise to a client.',
    stop0:'Check email first',start0:'Call four owners first',
    stop1:'Leave meetings open',start1:'Book the next step',
    stop2:'Work through dinner',start2:'Close my laptop at five'
  };
  ['Complete 12 employer reviews and introduce two referral partners.',
   'Help 24 businesses compare their costs and coach two agents.',
   'Have two agents leading reviews on their own and a full renewal calendar.',
   'Develop two team leaders who can coach the next group of agents.',
   'Take a month off with my family while the team leads weekly reviews.'
  ].forEach((v,i)=>d['horizon'+i]=v);
  ['Be there when school lets out on Fridays.',
   'Have the energy for a Saturday hike.',
   'Finish my follow-ups before dinner.',
   'Save for a kitchen where everyone can gather.',
   'Volunteer one afternoon each month.',
   'See a teammate lead a first meeting with confidence.',
   'Practice asking better questions every week.',
   'Build a reserve for quieter months.',
   'Take my family to a national park.',
   'Teach the next generation to serve others and keep their word.'
  ].forEach((v,i)=>d['why'+i]=v);
  cycles.forEach((items,i)=>items.forEach((v,j)=>d['c'+(i+1)+'_goal'+j]=v));
  return Object.assign(d,weekPlan(w,meetings));
}
function example(){
  const opening=recurring(inc.example('actual'));
  const count=paceFor(sampleGoal()-opening).weekly;
  const d=Object.assign(starter(5,count,opening),{
    edition:'sample',agentName:'Jordan Ellis',partner:'J. and I review the scorecard Fridays at 11 AM.',
    w5_focus:'Hold '+count+' owner reviews and agree on next steps.',w5_review0:'Two new introductions',w5_review1:'Too much admin before noon',
    w5_review2:'Make the first call by nine.',w5_task21:'Send recap to J.',w5_task22:'Book follow-up calls'
  });
  for(let w=1;w<=12;w++)[20,12,count,4,1,1,2,3,1,1000].forEach((g,i)=>{
    d['w'+w+'_g'+i]=String(g);
    if(w<=5)d['w'+w+'_a'+i]=String(Math.round(g*([.7,.82,.91,1,.58][w-1])));
  });
  for(const id of ['00','01','10','11','20'])d['w5_done'+id]='1';
  d.w5_at0_3='Outreach';d.w5_at6_11='Next week';delete d.w5_at6_10;
  return d;
}
const url='/dbr/assets/plan-2027/plan-cover.webp';
const photoKeys=['possibility','ripple','bridge','momentum','eagle'];
let ready;
async function loadArt(){
  if(!ready)ready=(async()=>{
    const sources=[url,document.querySelector('.brand-logo-image').src,...photoKeys.map(k=>window.plannerArt.get(k).src)];
    const imgs=await Promise.all(sources.map(async src=>{let img=new Image();img.src=src;await img.decode();return img}));
    await Promise.all(['600 29px "DREAMS Cormorant"','italic 600 20px "DREAMS Cormorant"','700 20px "DREAMS Inter"'].map(f=>document.fonts.load(f)));
    return imgs;
  })().catch(e=>{ready=null;throw e});
  return ready;
}


/* All layout dimensions are in US Letter points. The PDF preserves ordinary body
   copy as vector text. Art lettering uses the same locally served faces as the site. */
const navy='#071d38',ink='#0b2c4e',dim='#405873',teal='#006d68',blue='#155fa6',purple='#684195',gold='#985000',
 mint='#60f1d3',sun='#ffda82',sky='#82ceff',white='#ffffff',rule='#cfdeea';
const hue=[teal,blue,purple,gold],wash=['#e6f8f5','#edf5ff','#f3efff','#fff5df'];
const fonts={b:'bold @px Arial, sans-serif',r:'@px Arial, sans-serif',s:'600 @px "DREAMS Cormorant", Georgia, serif',i:'italic 600 @px "DREAMS Cormorant", Georgia, serif',x:'750 @px "DREAMS Inter", Arial, sans-serif'};
const win={'€':128,'‚':130,'ƒ':131,'„':132,'…':133,'†':134,'‡':135,'ˆ':136,'‰':137,'Š':138,'‹':139,'Œ':140,'Ž':142,'‘':145,'’':146,'“':147,'”':148,'•':149,'–':150,'—':151,'˜':152,'™':153,'š':154,'›':155,'œ':156,'ž':158,'Ÿ':159};
function encode(s){
 let z='';
 for(const c of s){const b=win[c]??c.codePointAt(0);if(b>255)return '';z+=b.toString(16).padStart(2,'0')}
 return z;
}
function paint(model,art,n,scale=1.75,pdf=false){
 const cv=document.createElement('canvas');cv.width=612*scale;cv.height=792*scale;
 const c=cv.getContext('2d',{alpha:false});c.scale(scale,scale);c.imageSmoothingQuality='high';
 const commands=[],readable=[];
 const {d,w,actual,goal,sample,labels,results,reasons,horizons}=model;
 const v=(k,empty='')=>String(d[k]??'').replace(/\s+/g,' ').trim()||empty;
 const wk=(k,f='')=>v('w'+w+'_'+k,f);
 const total=(t,k='recurring')=>t[k].reduce((sum,r)=>sum+Number(r.amount),0);
 const a=total(actual),g=total(goal),gap=Math.max(0,g-a);
 const name=v('agentName','DREAMS Agent');
 const cycle=Math.max(1,Math.ceil(w/13)),which=!w?'Kickoff':w%13?'Week '+((w-1)%13+1):'Review';
 const placeholder='To be decided';
 const text=(s,x,y,size=11,color=ink,face='r',max=542,align='left',spacing=0)=>{
   s=String(s);if(!s.trim())return;
   c.save();c.font=fonts[face].replace('@',size);c.letterSpacing=spacing+'px';
   const measured=c.measureText(s).width,wd=Math.min(max,measured),xx=x-(align==='center'?wd/2:align==='right'?wd:0);
   let hex=encode(s),vector=pdf&&hex&&['r','b'].includes(face)&&!spacing&&measured<=max&&/^#[a-f0-9]{6}$/i.test(color);
   if(!vector){
     c.fillStyle=color;c.textBaseline='alphabetic';c.fillText(s,xx,y,max);
   }
   if(pdf&&hex){
     const rgb=vector?color.match(/[\da-f]{2}/gi).map(h=>(parseInt(h,16)/255).toFixed(4)).join(' '):'0 0 0';
     let sx=100;
     if(!vector){
       c.letterSpacing='0px';c.font=fonts.r.replace('@',size);sx=Math.min(190,wd/Math.max(1,c.measureText(s).width)*100);
     }
     commands.push(`BT /${vector&&face==='b'?'F2':'F1'} ${size.toFixed(2)} Tf ${sx.toFixed(3)} Tz ${vector?0:3} Tr ${rgb} rg 1 0 0 1 ${xx.toFixed(2)} ${(792-y).toFixed(2)} Tm <${hex}> Tj ET`);
   }
   readable.push(s);c.restore();
 };
 function wrap(s,width,f,face){
   c.font=fonts[face].replace('@',f);
   const out=[];let line='';
   for(let part of String(s).trim().split(/\s+/)){
     if(line&&c.measureText(line+' '+part).width>width){out.push(line);line=''}
     if(c.measureText(part).width>width){
       for(const char of Array.from(part)){
         if(c.measureText(line+char).width>width){out.push(line);line=''}
         line+=char
       }
     }else line+=(line?' ':'')+part;
   }
   if(line)out.push(line);return out;
 }
 function para(str,x,y,width,height,size=11,col=ink,face='r',lead=1.28,align='left',middle=false){
   let f=size,lines=wrap(str,width,f,face);
   while(lines.length&&f*(1+(lines.length-1)*lead)>height&&f>3.5){f-=.25;lines=wrap(str,width,f,face)}
   const h=f*(1+(lines.length-1)*lead);
   lines.forEach((s,i)=>text(s,x+(align==='center'?width/2:0),y+f*.84+i*lead*f+(middle?(height-h)/2:0),f,col,face,width,align));
 }
 function rect(x,y,width,height,fill,r=0,border=null){
   c.beginPath();c.roundRect(x,y,width,height,r);c.fillStyle=fill;c.fill();
   if(border){c.strokeStyle=border;c.lineWidth=.7;c.stroke()}
 }
 function line(x,y,x2,y2,color=rule,lw=.75){
   c.beginPath();c.moveTo(x,y);c.lineTo(x2,y2);c.strokeStyle=color;c.lineWidth=lw;c.stroke()
 }
 function grad(x,y,x2,y2,colors){
   const g=c.createLinearGradient(x,y,x2,y2);colors.forEach(([at,col])=>g.addColorStop(at,col));return g
 }
 function photo(img,x,y,width,height,px=.5,py=.5){
   const a=img.naturalWidth,b=img.naturalHeight,r=Math.max(width/a,height/b),ww=width/r,hh=height/r;
   c.drawImage(img,(a-ww)*px,(b-hh)*py,ww,hh,x,y,width,height)
 }
 const tag=(s,x,y,col=teal,max=535,sz=8)=>text(s.toUpperCase(),x,y,sz,col,'x',max,'left',1.12);
 const title=(s,y,col=ink)=>text(s,36,y,22,col,'s',540);
 function topic(i,label,x,y,width){
   rect(x,y-7,5,5,hue[i],2.5);tag(label,x+11,y,hue[i],width-11,7.4);
 }
 function tile(i,x,y,width,height,label,value,size=20){
   rect(x,y,width,height,wash[i],6);rect(x+1,y+1,width-2,2,hue[i],1);
   tag(label,x+11,y+19,hue[i],width-20,7);text(value,x+11,y+height-12,size,ink,'x',width-22)
 }
 function panel(i,x,y,width,height,label,body,sz=11.5){
   rect(x,y,width,height,wash[i],6);topic(i,label,x+12,y+18,width-24);
   para(body,x+12,y+26,width-24,height-34,sz,ink);
 }
 function footer(){
   rect(0,757,612,35,navy);rect(0,756,612,1,'#16b9b9');
   tag('Dreams  /  2027',36,778,mint,110,7.7);
   text(sample?'SAMPLE PLAN   /   FICTIONAL FIGURES':name,306,778,8.7,white,'b',280,'center');
   text('0'+(n+1)+'   /   06',576,778,9.2,sun,'b',85,'right');
 }
 function banner(eyebrow,head,quote,position=.5){
   rect(0,0,612,148,navy);photo(art[n+1],138,0,474,148,.87,position);
   rect(0,0,612,148,grad(0,0,550,0,[[0,'#041931'],[.253,'#041931'],[.49,'#041931ee'],[.63,'#04193199'],[.82,'#04193112'],[1,'#04193100']]));
   rect(0,146,612,2,grad(0,0,612,0,[[0,'#3af5cc'],[.55,'#49cdff'],[1,'#ffc265']]));
   tag('0'+n+'   /   '+eyebrow,36,34,mint,292,8.4);
   text(head,36,78,35,white,'s',317);
   para(quote,36,91,284,40,15.6,sun,'i',1.13);
   footer()
 }
 rect(0,0,612,792,white);
 if(n===0){
   const m=repMission;
   // Reframe the existing sunrise, leaving the peak and the hiker in view.
   rect(0,0,612,232,navy);
   photo(art[0],153,0,459,232,.5,.508);
   rect(0,0,612,232,grad(153,0,427,0,[[0,navy],[.32,'#071d38ec'],[.69,'#071d3877'],[1,'#071d3800']]));
   rect(0,151,612,81,grad(0,151,0,232,[[0,'#03172e00'],[.43,'#03172ecc'],[1,'#03172eee']]));
   const logo=art[1];c.save();c.globalCompositeOperation='screen';c.filter='contrast(1.32)';c.drawImage(logo,0,0,362,132,27,12,132,48.13);c.restore();
   if(sample){line(169,26,169,46,'#4b7c91');tag('Sample edition',181,39,mint,118,7.6)}
   text('2027',33,112,55,grad(0,68,0,112,[[0,'#fff8cf'],[.6,'#ffda80'],[1,'#efad44']]),'x',166);
   text('Business Plan',33,158,51,white,'s',313,'left',-.7);
   line(36,173,411,173,'#ffffff59');
   tag('Prepared for',36,189,mint,165,7.6);
   para(name,36,191,227,30,19,white,'s',1.04,'left',true);
   line(274,184,274,216,'#74a8b7');
   tag('Dec 2027 recurring goal',290,189,mint,168,7.5);
   text(g?money(g)+' / month':'Goal open',290,213,16,sun,'b',176);
   rect(0,230,612,2,grad(0,0,612,0,[[0,'#3af5cc'],[.55,'#52ceff'],[1,'#ffc265']]));
   rect(0,232,612,60,'#ecf7fa');
   tag('My mission',36,265,teal,78,8.4);
   line(116,247,116,277,'#79c5c1',1);
   const personal=v('mission',placeholder);
   if(personal===starterMission){
     missionLines.forEach((s,i)=>text(s,130,251+i*14.6,11.5,ink,i===0?'b':'r',446));
   }else para(personal,130,239,446,46,11.5,ink,'r',1.24,'left',true);
   text(m.title,306,326,27,navy,'s',548,'center');
   line(36,342,128,342,'#d9ad52');line(484,342,576,342,'#d9ad52');
   text(m.prompt,306,347,15,teal,'i',343,'center');
   // Lay out the four readings at the same type size, using the available
   // white space between them even when a device's font metrics differ.
   const start=365,end=655,width=498;
   let f=11.65,parts,spare;
   do{
     parts=m.parts.map(p=>wrap(p.body,width,f,'r'));
     spare=end-start-parts.reduce((h,rows)=>h+19+rows.length*1.24*f,0);
     if(spare>=30||f<=9.5)break;
     f-=.15;
   }while(true);
   let y=start;
   parts.forEach((rows,j)=>{
     const item=m.parts[j];
     // Keep short stray words from sitting on a line by themselves.
     if(c.measureText(rows.at(-1)).width<width*.35){
       for(let w=width-6;w>width*.82;w-=6){
         const shorter=wrap(item.body,w,f,'r');
         if(shorter.length!==rows.length)break;
         rows=shorter;
         if(c.measureText(rows.at(-1)).width>=width*.6)break;
       }
     }
     rect(34,y,31,31,wash[j],15.5);
     c.save();c.translate(40,y+6);c.scale(.79,.79);c.strokeStyle=hue[j];c.lineWidth=1.7;c.lineJoin='round';c.lineCap='round';c.stroke(new Path2D(item.symbol));c.restore();
     text(item.heading,78,y+11.3,13,hue[j],'b',width);
     rows.forEach((row,i)=>text(row,78,y+19+f*.83+i*f*1.24,f,ink,'r',width));
     y+=19+rows.length*f*1.24;
     if(j<3){line(78,y+spare/6-1,576,y+spare/6-1,'#dae5ee',.6);y+=spare/3}
   });
   rect(34,666,544,90,grad(34,666,578,756,[[0,navy],[.58,'#0c394c'],[1,navy]]),9);
   line(127,688,218,688,'#b5a063');line(394,688,485,688,'#b5a063');
   text(m.declaration,306,694,18.5,sun,'s',166,'center');
   text(m.promise,306,715,11.7,white,'r',516,'center');
   text(m.refrain.join(' '),306,740,15,sun,'b',513,'center');
   text(sample?'Fictional example for planning purposes. Results will vary.':'Personal planning copy   /   Goals are estimates. Results will vary.',306,777,8.6,dim,'r',535,'center');
 }


 if(n===1){
   banner('Vision & milestones','My direction','“Your attitude almost always determines your altitude in life.”',.47);
   tag('What I stand for',36,178);
   para(v('values',placeholder),36,187,540,43,20,ink,'s',1.06);
   panel(0,36,237,264,98,'My ideal Tuesday',v('life',placeholder));
   panel(1,312,237,264,98,'What I will give',v('effort',placeholder));
   title('Five milestones',371);
   const at=[teal,blue,purple,gold,teal];
   line(48,397,48,557,rule,1.4);
   horizons.forEach((h,i)=>{
     const y=398+40*i;
     rect(43.5,y-5,9,9,at[i],4.5);
     tag(h,66,y+2,at[i],85,7.7);
     para(v('horizon'+i,placeholder),153,y-16,420,31,11.4,ink,'r',1.19,'left',true);
     if(i<4)line(66,y+19,576,y+19)
   });
   rect(36,587,540,49,navy,6);tag('Next milestone',49,605,mint,355,7.1);
   para(v('promotion',placeholder),49,611,382,20,11.2,white,'b',1.05);
   text(v('deadline')?dayLabel(v('deadline'))+', '+v('deadline').slice(0,4):'Date open',561,616,13,sun,'b',110,'right');
   tag('Habits I am replacing',36,664,gold,235,7.7);tag('What I will do instead',307,664,teal,255,7.7);
   seq(3).forEach(i=>{
     const y=686+22*i;
     text(v('stop'+i,placeholder),36,y,10.5,dim,'r',222);
     line(267,y-3,284,y-3,teal,1.2);line(280,y-7,284,y-3,teal,1.2);line(280,y+1,284,y-3,teal,1.2);
     text(v('start'+i,placeholder),307,y,10.5,ink,'b',269);
     if(i<2)line(36,y+7,576,y+7)
   });
 }
 if(n===2){
   banner('By December 31, 2027','Income goals','“A positive attitude has a ripple effect.”');
   tile(0,36,172,170,66,sample?'Sample current / mo.':'Actual entered / mo.',money(a));
   tile(1,221,172,170,66,'Recurring goal / mo.',money(g));
   tile(3,406,172,170,66,a>g?'Above goal / mo.':'Gap / mo.',money(Math.abs(g-a)));
   title('Where the goal comes from',271);
   tag('Monthly recurring',36,298,dim,168,7.5);text('DECEMBER GOAL',575,298,8.4,blue,'b',116,'right');
   const all=goal.recurring.map(r=>({name:r.name,amount:r.amount}));
   const rows=all.length<=7?all:all.slice(0,6).concat({name:'Other streams ('+(all.length-6)+')',amount:all.slice(6).reduce((t,r)=>t+r.amount,0)});
   const max=Math.max(1,...rows.map(r=>r.amount));
   const colors=['#008c79','#217bbb','#7252c6','#da8927','#0282a0','#a84460','#337d57'];
   rows.forEach(({name,amount},i)=>{
     let y=321+21*i;
     text(name,36,y,10.6,ink,'b',162);rect(212,y-7,274,7,'#e4edf5',3.5);
     if(amount)rect(212,y-7,274*amount/max,7,colors[i],3.5);
     text(money(amount),576,y,11.1,ink,'b',81,'right');
   });
   if(!rows.length)text('Use 2027 Goal to add a recurring stream.',36,331,11,dim);
   rect(36,469,540,61,navy,7);
   const strip=[['Annualized goal',money(12*g)],['One-time goal for Dec.',money(total(goal,'linear'))],['Savings goal / mo.',money(Number(v('saveGoal')))]];
   strip.forEach(([s,value],i)=>{
     const x=51+i*180;if(i)line(x-15,482,x-15,518,'#305374');
     tag(s,x,490,[mint,sky,sun][i],151,7.1);text(value,x,516,17,white,'x',150)
   });
   title('What will it take?',566);
   const per=+v('per'),close=+v('close'),weeks=+v('weeks')||Math.max(1,53-Math.max(1,w));
   const ok=per>0&&close>0&&close<=100&&weeks>0&&g>0;
   const {groups:clients,meetings:held,weekly:need}=paceFor(gap,per,close,weeks);
   para(ok?`At ${money(per)} a month per new relationship, a ${close}% closing rate and ${weeks} working weeks, I need the following pace if existing renewals hold.`:'Set a monthly target, dollars per relationship, closing rate and working weeks in Income to calculate the pace.',36,578,540,34,11,dim);
   [['New relationships',clients],['Held meetings',held],['Meetings per week',need]].forEach(([k,val],i)=>{
     tile([0,1,2][i],36+184*i,620,172,64,k,ok?val.toLocaleString('en-US'):'Pending',19)
   });
   para('Annualized recurring income is the December monthly goal multiplied by 12. One-time receipts are separate. Each step rounds up. Income depends on actual business and retention. These figures are planning estimates.',36,700,540,43,9.6,dim);
 }
 if(n===3){
   banner('Execution','Four 12-week cycles','“Discipline is the bridge between goals and accomplishments.”',.52);
   tag('Use week 13 for review   /   Monthly recurring targets',36,167);
   const marks=checkpoints(Number(v('opening'))||0,g);
   seq(4).forEach(i=>{
     const x=36+(i%2)*276,y=177+Math.floor(i/2)*128,start=1+13*i;
     rect(x,y,264,120,wash[i],6);rect(x+1,y,262,2,hue[i],1);
     text('Cycle '+(i+1),x+12,y+19,13,hue[i],'b',86);
     text(range(start,start+11),x+252,y+19,9.5,hue[i],'b',149,'right');
     seq(3).forEach(j=>{
       rect(x+13,y+32+j*22,4.4,4.4,hue[i],2.2);
       para(v('c'+(i+1)+'_goal'+j,placeholder),x+24,y+24+j*22,228,21,10.5,ink,'r',1.075,'left',true)
     });
     line(x+12,y+92,x+252,y+92,hue[i],.45);
     tag(['Mar 31','Jun 30','Sep 30','Dec 31'][i]+' target',x+12,y+110,hue[i],102,7.1);
     text(g?money(marks[i*3+2])+' / month':'Goal open',x+252,y+110,11.3,hue[i],'b',143,'right');
   });
   title('My weekly scorecard',453);
   text(range(w)+'   /   '+which,576,451,10,teal,'b',270,'right');
   rect(36,467,540,24,navy,4);
   tag('Action',48,483,mint,218,7.4);
   text('GOAL',358,483,8.2,sky,'b',78,'right');text('DONE',429,483,8.2,mint,'b',68,'right');
   text('PROGRESS',562,483,8.2,sun,'b',105,'right');
   let target=0,done=0;
   labels.forEach((label,i)=>{
     const y=507+21*i,t=+wk('g'+i)||0,a=+wk('a'+i)||0,part=t?Math.min(1,a/t):0;
     target+=t;done+=Math.min(a,t);
     if(i%2)rect(36,y-14,540,21,'#f1f6fa');
     text(wk('label'+i,label),48,y,10.6,ink,'r',235);text(t?t.toLocaleString('en-US'):'—',358,y,10.4,blue,'b',65,'right');
     text(wk('a'+i)?a.toLocaleString('en-US'):'—',429,y,10.4,teal,'b',67,'right');
     rect(454,y-7,108,6,'#dbe7ef',3);if(part)rect(454,y-7,108*part,6,'#0d9c8b',3)
   });
   rect(36,628,540,33,'#e3f5f3',5);
   text('Weekly execution',48,649,11,teal,'b',144);
   text(target?done+' of '+target+' planned actions   /   '+Math.round(100*done/target)+'%':'Set weekly action goals on the scorecard',563,649,11.3,teal,'b',340,'right');
   tag('Results I am aiming for this week',36,686,purple);
   results.forEach((s,i)=>{
     const x=36+i*136;
     para(wk('label'+(i+6),s),x,694,126,23,9.6,dim,'r',1.06);
     text(wk('g'+(i+6))?Number(wk('g'+(i+6))).toLocaleString('en-US'):'—',x,735,15,ink,'b',126)
   });
 }


 if(n===4){
   banner('Cycle '+cycle+'   /   '+which,'A week in focus','“Some people want it to happen, some wish it would happen, others make it happen.”',.34);
   tag(range(w)+'   /   My focus',36,177);
   para(wk('focus',v('c'+cycle+'_goal0',placeholder)),36,185,540,43,20,ink,'s',1.03);
   rect(36,235,540,27,navy,4);
   tag('Day',47,253,mint,62,7.5);tag('Priorities',115,253,white,177,7.5);tag('First two time blocks',344,253,sun,220,7.5);
   const names=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
   seq(7).forEach(i=>{
     const y=262+i*43;
     if(i%2===0)rect(36,y,540,43,i===6?'#f3eeff':'#f0f7fc');
     text(names[i],47,y+17,11,i>=5?purple:teal,'b',53);
     text(dayLabel(iso(w,i)),47,y+32,9.2,dim,'r',52);
     const tasks=seq(3).map(j=>wk('task'+i+j)).filter(Boolean);
     if(!tasks.length)tasks.push('Open for planning');
     tasks.forEach((t,j)=>text(t,115,y+(tasks.length===3?13+j*11.8:tasks.length===1?25:18+j*14),10.15,ink,'r',212));
     const booked=seq(15).map(j=>[j+6,wk('at'+i+'_'+j)]).filter(t=>t[1]);
     if(!booked.length)text('Open time',344,y+25,10.15,dim);
     booked.slice(0,2).forEach(([h,t],j)=>{
       let ty=y+(booked.length===1?25:18+j*14);
       text((h%12||12)+(h<12?' AM':' PM'),344,ty,9.2,teal,'b',39);text(t,387,ty,10,ink,'r',177)
     });
   });
   const trigger=wk('trigger'),response=wk('response');
   rect(36,575,540,65,navy,7);tag('My if-then plan',49,595,mint,255);
   para([trigger?'If '+trigger.replace(/[.,;!?]$/,''):'',response?'then I will '+response:''].filter(Boolean).join(', ')||placeholder,49,604,514,29,11.8,white,'b',1.15);
   [['Affirmation','affirm'],['Grateful for','thanks'],['Health','health'],['Family time','family']].forEach(([label,key],i)=>{
     let x=36+i%2*276,y=651+Math.floor(i/2)*46;
     topic(i,label,x,y+10,260);para(wk(key,placeholder),x,y+16,262,24,10.5,ink,'r',1.1);
   });
 }
 if(n===5){
   banner('Leadership & legacy','What drives me','“A true leader has the confidence to stand alone, the courage to make tough decisions, and the compassion to listen to the needs of others.”',.22);
   title('My ten reasons',185);
   reasons.forEach((r,i)=>{
     const col=i>=5?1:0,x=36+col*276,y=201+i%5*58,k=i%4;
     rect(x,y+1,25,25,wash[k],5);
     text(String(i+1).padStart(2,'0'),x+12.5,y+17.6,10.8,hue[k],'b',21,'center');
     tag(r,x+34,y+10,hue[k],225,7.2);para(v('why'+i,placeholder),x+34,y+16,227,33,10.9,ink,'r',1.12);
     if(i%5!==4)line(x,y+51,x+264,y+51);
   });
   title('How I will lead',516);
   [['Set an example','example'],['Coach someone','coach'],['Check in every week','partner'],['Recognize good work','praise']].forEach(([l,key],i)=>{
     panel(i,36+i%2*276,533+Math.floor(i/2)*78,264,71,l,v(key,placeholder),10.8)
   });
   rect(36,696,540,47,navy,6);tag('Family legacy',49,715,sun,165);
   text('Which part of this plan will my family notice first?',49,731,10.7,white,'r',377);
   text('familylegacy.pro',561,724,12.4,mint,'b',135,'right');
 }
 cv.setAttribute('role','img');
 cv.setAttribute('aria-label',readable.join(' • '));
 return {cv,commands}
}
/* Local, deterministic PDF output, without uploading a plan or relying on a print dialog.
   Each page combines a high-resolution art layer with selectable WinAnsi copy. */
const bytes=s=>new TextEncoder().encode(s);
const serial=async(model,art)=>{
 const objects=[null],add=obj=>{objects.push(obj);return objects.length-1};
 const catalog=add('<< /Type /Catalog /Pages 2 0 R /PageLayout /SinglePage >>'),tree=add('');
 const font=style=>'<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica'+style+' /Encoding /WinAnsiEncoding >>';
 add(font(''));add(font('-Bold'));
 const ids=[];
 const stream=(dictionary,body)=>[bytes('<< '+dictionary+' /Length '+body.byteLength+' >>\nstream\n'),body,bytes('\nendstream')];
 for(const n of seq(pages.length)){
   const {cv,commands}=paint(model,art,n,3,true);
   const blob=await new Promise((resolve,reject)=>cv.toBlob(x=>x?resolve(x):reject(Error('Image unavailable')),'image/jpeg',.95));
   const im=add(stream('/Type /XObject /Subtype /Image /Width '+cv.width+' /Height '+cv.height+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode',new Uint8Array(await blob.arrayBuffer())));
   cv.width=cv.height=1;
   const ops=add(stream('',bytes('q 612 0 0 792 0 0 cm /Image Do Q\n'+commands.join('\n')+'\n')));
   const link=n===5?' /Annots [<< /Type /Annot /Subtype /Link /Rect [448 56 572 97] /Border [0 0 0] /A << /S /URI /URI (https://familylegacy.pro/) >> >>]':'';
   ids.push(add(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> /XObject << /Image ${im} 0 R >> >> /Contents ${ops} 0 R${link} >>`))
 }
 objects[tree]='<< /Type /Pages /Kids ['+ids.map(i=>i+' 0 R').join(' ')+'] /Count '+ids.length+' >>';
 const info=add('<< /Title (DREAMS 2027 '+(model.sample?'Sample ':'')+'Business Plan) /Creator (DREAMS Business Resources) >>');
 const parts=[],offset=[0];let length=0;
 function emit(s){const b=typeof s==='string'?bytes(s):s;parts.push(b);length+=b.byteLength}
 emit('%PDF-1.5\n%âãÏÓ\n');
 for(let i=1;i<objects.length;i++){
   offset.push(length);emit(i+' 0 obj\n');const obj=objects[i];if(Array.isArray(obj))obj.forEach(emit);else emit(obj);
   emit('\nendobj\n')
 }
 const start=length;
 emit('xref\n0 '+objects.length+'\n0000000000 65535 f \n');
 for(const off of offset.slice(1))emit(String(off).padStart(10,'0')+' 00000 n \n');
 emit(`trailer\n<< /Size ${objects.length} /Root ${catalog} 0 R /Info ${info} 0 R >>\nstartxref\n${start}\n%%EOF\n`);
 return new Blob(parts,{type:'application/pdf'})
};
window.DreamsBook={starter,example,weekPlan,loadArt,paint,serial,pages,places,url,paceFor,terms,sampleGoal,checkpoints,repMission,starterMission};
})();
