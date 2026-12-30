(function(){
'use strict';
const KEY='marah-tracker-v1';
const AR_DAYS=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
const MONTHS=['كانون الثاني','شباط','آذار','نيسان','أيار','حزيران','تموز','آب','أيلول','تشرين الأول','تشرين الثاني','كانون الأول'];
const ORDER=[6,0,1,2,3,4,5];

const WARM={n:'Warm-up',a:'إحماء',r:'5 دقائق مشي بمكانك + تحريك المفاصل',sets:1,single:true};
const WALK=[{n:'مشي مريح',a:'',r:'15–20 دقيقة',sets:1,single:true}];
const PLAN={
 6:{title:'Full Body A',kind:'strength',items:[WARM,
   {n:'Bodyweight Squat',a:'سكوات بوزن الجسم',r:'10',sets:2},
   {n:'Wall Push-ups',a:'ضغط على الحيط',r:'10',sets:2},
   {n:'Glute Bridge',a:'رفع الحوض',r:'12',sets:2},
   {n:'Bird Dog',a:'',r:'10 لكل جهة',sets:2},
   {n:'Calf Raises',a:'رفع السمانة',r:'15',sets:2}]},
 0:{title:'مشي خفيف',kind:'walk',items:[WALK[0],{n:'تنفس بطني هادئ',a:'',r:'5 دقائق',sets:1,single:true}]},
 1:{title:'يوم راحة',kind:'rest',items:[]},
 2:{title:'Full Body B',kind:'strength',items:[WARM,
   {n:'Reverse Lunges',a:'اندفاع للخلف',r:'8 لكل رجل',sets:2},
   {n:'Incline Push-ups',a:'ضغط بميلان',r:'8',sets:2},
   {n:'Donkey Kicks',a:'',r:'12 لكل رجل',sets:2},
   {n:'Wall Sit',a:'جلسة الحيط',r:'20 ثانية',sets:2},
   {n:'Dead Bug',a:'',r:'8 لكل جهة',sets:2}]},
 3:{title:'مشي خفيف',kind:'walk',items:[WALK[0]]},
 4:{title:'Full Body C',kind:'strength',items:[WARM,
   {n:'Sumo Squat',a:'سكوات سومو',r:'12',sets:2},
   {n:'Glute Bridge Hold',a:'ثبات رفع الحوض',r:'20 ثانية',sets:2},
   {n:'Wall Push-ups',a:'ضغط على الحيط',r:'10',sets:2},
   {n:'Superman',a:'',r:'10',sets:2},
   {n:'Side Leg Raises',a:'رفع الرجل جانباً',r:'12 لكل رجل',sets:2}]},
 5:{title:'يوم راحة',kind:'rest',items:[]}
};
const HOW={
'Warm-up':['warm up exercises at home','مشي بمكانك دقيقتين|لفي الكتفين والمعصمين|لفي الحوض والركب بهدوء'],
'Bodyweight Squat':['bodyweight squat proper form','قفي والرجلين بعرض الكتفين|انزلي لورا كأنك بتقعدي على كرسي والظهر مستقيم|اطلعي بدفع الكعبين'],
'Wall Push-ups':['wall push ups proper form','قفي قدام الحيط بمسافة خطوة|حطي كفيك على الحيط بعرض الكتفين|قربي صدرك من الحيط وادفعي لورا'],
'Glute Bridge':['glute bridge proper form','استلقي على ظهرك والركب مثنية|ارفعي الحوض لحد ما يصير خط مستقيم|شدّي المؤخرة ثانية ونزلي ببطء'],
'Bird Dog':['bird dog exercise proper form','ابدئي على أربع واليدين تحت الكتفين|مدّي يد ورجل من الجهة المعاكسة|ثبتي ثانيتين وارجعي والظهر ثابت'],
'Calf Raises':['calf raises at home','قفي وامسكي حيط للتوازن|ارفعي كعبيك على أطراف الأصابع|نزّلي ببطء'],
'Reverse Lunges':['reverse lunge proper form','قفي واخطي خطوة لورا برجل|انزلي لحد ما الركبتين تقاربوا 90 درجة|ادفعي بالرجل الأمامية وارجعي وبدّلي'],
'Incline Push-ups':['incline push ups proper form','حطي كفيك على سطح ثابت مرتفع متل الكنب أو الطاولة|الجسم خط مستقيم من الراس للكعب|انزلي بصدرك وادفعي لفوق'],
'Donkey Kicks':['donkey kicks proper form','ابدئي على أربع|ارفعي رجل لفوق والركبة مثنية وكعبك للسقف|شدّي المؤخرة ونزّلي بدون ما تقوّسي ظهرك'],
'Wall Sit':['wall sit proper form','ظهرك على الحيط وانزلي لحد ما الركبتين 90 درجة|الفخذين موازيين للأرض|ثبتي المدة وتنفسي عادي'],
'Dead Bug':['dead bug exercise proper form','استلقي على ظهرك والذراعين لفوق والركب 90 درجة|نزّلي يد ورجل من الجهة المعاكسة ببطء|ظهرك لازق بالأرض وبدّلي'],
'Sumo Squat':['sumo squat proper form','قفي والرجلين أوسع من الكتفين والأصابع للجنب|انزلي والركب باتجاه الأصابع|اطلعي وشدّي المؤخرة'],
'Glute Bridge Hold':['glute bridge hold','ارفعي الحوض متل وضع الجسر|ثبتي فوق المدة المطلوبة|شدّي المؤخرة ولا تقوّسي الظهر'],
'Superman':['superman exercise proper form','استلقي على بطنك والذراعين قدام|ارفعي الذراعين والرجلين شوي عن الأرض|ثبتي ثانيتين ونزّلي ببطء'],
'Side Leg Raises':['side leg raises proper form','استلقي على جنبك والجسم مستقيم|ارفعي الرجل العلوية لفوق ببطء|نزّليها بتحكم وبدّلي الجنب'],
'تنفس بطني هادئ':['diaphragmatic breathing tutorial','استلقي أو اقعدي براحة ويد على بطنك|شهقي من الأنف وخلي بطنك يطلع|ازفري ببطء من الفم']
};
const VIDEO_IDS={
  'Warm-up':'oLu9kwDzBdg','مشي مريح':'hapNhZNM0jQ',
  'Bodyweight Squat':'Ul2idJKmpAc','Wall Push-ups':'ZUuYbRgcHmg',
  'Glute Bridge':'XLXGydU5DdU','Bird Dog':'ZdAHe9_HeEw',
  'Calf Raises':'k8ipHzKeAkQ','Reverse Lunges':'xrPteyQLGAo',
  'Incline Push-ups':'0JUrOH--Kdk','Donkey Kicks':'r4evpATDe2c',
  'Wall Sit':'cWTZ8Am1Ee0','Dead Bug':'bxn9FBrt4-A',
  'Sumo Squat':'knnnvCNZBcM','Glute Bridge Hold':'XLXGydU5DdU',
  'Superman':'kTMBsUwEGPM','Side Leg Raises':'xVSwJhJCsgo',
  'تنفس بطني هادئ':'9jpchJcKivk'
};
function videoLink(name){
  const id=VIDEO_IDS[name];
  const url=id?'https://www.youtube.com/watch?v='+id:'https://www.youtube.com/results?search_query='+encodeURIComponent(name+' exercise tutorial');
  return '<a class="video-link" href="'+esc(url)+'" target="_blank" rel="noopener noreferrer"><span aria-hidden="true">▶</span> شرح الحركة على YouTube</a>';
}
function howHtml(it){const w=HOW[it.n];if(!w)return '';
 return '<details class="how"><summary>كيف أنفذه؟</summary><ol>'+w[1].split('|').map(x=>'<li>'+esc(x)+'</li>').join('')+'</ol><a href="https://www.youtube.com/results?search_query='+encodeURIComponent(w[0])+'" target="_blank" rel="noopener">فيديو الشرح على يوتيوب</a></details>';}
const KIND_LABEL={strength:'تمرين مقاومة',walk:'نشاط خفيف',rest:'استشفاء'};
const STATUS=[
 {k:'ok',l:'طبيعي',msg:'يوم طبيعي، نفذي الجدول متل ما هو.',cls:''},
 {k:'mild',l:'انتفاخ بسيط',msg:'خففي شدة التمرين وارتاحي شوي أكثر بين المجموعات.',cls:'mild'},
 {k:'gas',l:'غازات',msg:'إذا الغازات مزعجة، اختاري مشي خفيف اليوم.',cls:'gas'},
 {k:'pain',l:'مغص أو ألم',msg:'ريحي اليوم من التمرين. إذا الألم شديد أو مستمر تواصلي مع طبيب.',cls:'pain'}
];
const SYM=[{k:'none',l:'ولا شي'},{k:'bloat',l:'انتفاخ'},{k:'gas',l:'غازات'},{k:'pain',l:'مغص/ألم'}];
const SYM_L=Object.fromEntries(SYM.map(s=>[s.k,s.l]));
const MEAL_KINDS=['فطور','غداء','عشاء','سناك','مشروب'];
const WEEK_CHECKS=['تسجيل الوزن مرة بالأسبوع','تسجيل التمارين والتكرارات','مراقبة الانتفاخ والألم','تسجيل الأطعمة اللي بتثير الأعراض','مراجعة التقدم بعد 4 أسابيع','تسجيل اليوغا خلال الأسبوع'];

/* ---------- helpers ---------- */
const pad=n=>String(n).padStart(2,'0');
const ymd=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const parse=s=>{const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d,12)};
const addDays=(d,n)=>{const x=new Date(d.getFullYear(),d.getMonth(),d.getDate()+n,12);return x};
const weekStart=d=>{const x=new Date(d.getFullYear(),d.getMonth(),d.getDate(),12);x.setDate(x.getDate()-((x.getDay()+1)%7));return x};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $=s=>document.querySelector(s);
const nowHM=()=>{const d=new Date();return pad(d.getHours())+':'+pad(d.getMinutes())};
const norm=s=>s.trim().toLowerCase().replace(/\s+/g,' ');

/* ---------- state ---------- */
function fresh(){return {days:{},weeks:{},trig:[],goal:2500,start:ymd(weekStart(new Date())),profile:{height:160,initialWeight:'',age:'',targetWeight:'',restTimer:true,companion:true},advanced:{}}}
function normalize(x){
  const f=fresh();
  x=x&&typeof x==='object'?x:{};
  const days=Object.fromEntries(Object.entries(x.days||{}).map(([date,r])=>[date,{...r,sets:r.sets||{},water:r.water||0,status:r.status||'',meals:r.meals||[],yoga:r.yoga??null}]));
  return {days,weeks:x.weeks||{},trig:Array.isArray(x.trig)?x.trig:[],goal:+x.goal>0?+x.goal:2500,start:x.start||f.start,profile:{...f.profile,...x.profile},advanced:x.advanced||{}};
}
const BACKUP_KEY=KEY+'-previous', RAW_KEY=KEY+'-recovery';
let lastRaw,loadIssue='',dirty=false;
function decode(raw){
  if(!raw)return null;
  try{
    const x=JSON.parse(raw),obj=v=>!!v&&typeof v==='object'&&!Array.isArray(v);
    if(!obj(x)||!obj(x.days)||Object.entries(x.days).some(([d,r])=>
      !/^\d{4}-\d{2}-\d{2}$/.test(d)||!obj(r)||(r.sets!=null&&!obj(r.sets))||
      (r.meals!=null&&(!Array.isArray(r.meals)||r.meals.some(m=>!obj(m)||typeof m.t!=='string')))))return null;
    if(x.weeks!=null&&(!obj(x.weeks)||Object.values(x.weeks).some(w=>!obj(w))))return null;
    if(x.start!=null&&(typeof x.start!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(x.start)))return null;
    if(x.trig!=null&&(!Array.isArray(x.trig)||x.trig.some(t=>typeof t!=='string')))return null;
    return normalize(x);
  }catch(e){return null}
}
function load(){
  loadIssue='';
  try{
    lastRaw=localStorage.getItem(KEY);
    const current=decode(lastRaw);
    if(current)return current;
    const previous=decode(localStorage.getItem(BACKUP_KEY));
    if(lastRaw!==null||previous){
      loadIssue=previous?'recovered':'unreadable';
      return previous||fresh();
    }
    return fresh();
  }catch(e){lastRaw=undefined;loadIssue='unavailable';return fresh()}
}
function storageWarning(message){
  $('#storage-message').textContent=message;
  $('#storage-warning').classList.remove('hidden');
}
function showLoadIssue(){
  if(loadIssue==='recovered')storageWarning('تعذّرت قراءة السجل الأخير. عُرضت النسخة السابقة. صدّريها قبل المتابعة، وسيُحفظ السجل التالف عند أول تعديل.');
  if(loadIssue==='unreadable')storageWarning('تعذّرت قراءة السجل المحفوظ. تم إيقاف الكتابة لحماية البيانات. صدّري السجل الحالي أو حمّلي السجل المحفوظ مجدداً.');
  if(loadIssue==='unavailable')storageWarning('تعذّر الوصول إلى التخزين. صدّري التعديلات قبل إغلاق الصفحة.');
}
function save(){
  dirty=true;
  try{
    const current=localStorage.getItem(KEY),next=JSON.stringify(db);
    if(current===next){lastRaw=current;dirty=false;loadIssue='';$('#storage-warning').classList.add('hidden');return true}
    if(lastRaw===undefined||current!==lastRaw){
      storageWarning('تغيّر السجل في نافذة أخرى أو تعذّر قراءته. لم تُكتب تعديلات هذه النافذة. صدّريها أو حمّلي السجل المحفوظ.');return false;
    }
    if(loadIssue==='unreadable'||loadIssue==='unavailable'){
      showLoadIssue();return false;
    }
    if(current!==null){
      if(decode(current)){
        try{localStorage.setItem(BACKUP_KEY,current)}catch(e){} // A full quota must not prevent the primary write.
      }else{
        localStorage.setItem(RAW_KEY,current); // Preserve the unreadable original before replacing it.
      }
    }
    localStorage.setItem(KEY,next);lastRaw=next;dirty=false;loadIssue='';
    $('#storage-warning').classList.add('hidden');return true;
  }catch(e){storageWarning('تعذّر حفظ البيانات على الجهاز. صدّري السجل الحالي قبل إغلاق الصفحة.');return false}
}
let db=load();
let cur=ymd(new Date());
let tab='today';

const rec=date=>db.days[date]||{sets:{},water:0,status:'',meals:[],yoga:null};
function upd(date,fn,noRender){
  const r=db.days[date]||(db.days[date]={sets:{},water:0,status:'',meals:[]});
  fn(r);save();if(!noRender)render();
}
function planOf(date){return PLAN[parse(date).getDay()]}
function advanceRanges(name){
  const a=db.advanced[name];
  return !a?[]:Array.isArray(a)?a:[a===true?{from:db.start}:a];
}
function advancedOn(date,name){
  return advanceRanges(name).some(a=>date>=a.from&&(!a.until||date<a.until));
}
function setCount(date,it){return !it.single&&advancedOn(date,it.n)?3:it.sets}
function prog(date){
  const p=planOf(date),r=rec(date);let done=0,total=0;
  p.items.forEach((it,i)=>{const count=setCount(date,it);total+=count;done+=Math.min(r.sets[parse(date).getDay()+'-'+i]||0,count)});
  return {done,total,pct:total?Math.round(done/total*100):0};
}
function fmtDate(date){const d=parse(date);return d.getDate()+' '+MONTHS[d.getMonth()]}
function weekNo(date){
  const a=parse(db.start),b=weekStart(parse(date));
  return Math.max(1,Math.round((b-a)/(7*864e5))+1);
}

/* ---------- toast & rest timer ---------- */
let toastT;
function toast(msg){
  const t=$('#toast');t.firstElementChild.textContent=msg;t.classList.remove('hidden');
  clearTimeout(toastT);toastT=setTimeout(()=>t.classList.add('hidden'),2200);
}
let restEnd=0,restIv=null,restClose=null,restDone=false,restAction=null;
function startRest(sec,action){
  if(!db.profile.restTimer)return;
  stopRest();
  restEnd=Date.now()+sec*1000;restDone=false;restAction=action||null;
  const el=$('#rest');
  el.innerHTML='<div class="p"><span>راحة</span><b id="rest-clock" role="timer"></b>'+
    '<button data-act="restAdd">+15ث</button>'+
    (restAction?'<button data-act="restUndo">تراجع</button>':'')+
    '<button data-act="restStop">تخطي</button></div>';
  el.classList.remove('hidden');
  restIv=setInterval(tickRest,250);tickRest();
}
function stopRest(){
  clearInterval(restIv);clearTimeout(restClose);
  restIv=null;restClose=null;restEnd=0;restDone=false;restAction=null;
  $('#rest').classList.add('hidden');$('#rest').innerHTML='';
}
function tickRest(){
  if(!restEnd||restDone)return;
  const left=Math.ceil((restEnd-Date.now())/1000);
  const el=$('#rest');
  if(left<=0){
    restDone=true;try{navigator.vibrate&&navigator.vibrate([200,100,200])}catch(e){}
    companionSay('restEnd');
    el.innerHTML='<div class="p"><span>خلصت الراحة، يلا للمجموعة الجاية 💪</span><button data-act="restStop">تمام</button></div>';
    clearInterval(restIv);restIv=null;restClose=setTimeout(stopRest,4000);
    return;
  }
  // Keep the controls mounted so taps and keyboard focus survive each tick.
  $('#rest-clock').textContent=Math.floor(left/60)+':'+pad(left%60);
}
function undoRestSet(){
  const action=restAction;
  if(!action){stopRest();return}
  const r=rec(action.date);
  if((r.sets[action.id]||0)!==action.completed){stopRest();toast('تغيّر تسجيل المجموعة بالفعل');return}
  remember();upd(action.date,day=>{day.sets[action.id]=action.previous});
  stopRest();toast('تم التراجع عن المجموعة');companionSay('undo');
}

/* ---------- renderers ---------- */
function renderHeader(){
  $('#wk').textContent='الأسبوع '+weekNo(cur);
  if(undoState){$('#wk').innerHTML='الأسبوع '+weekNo(cur)+' <button data-act="undo" style="text-decoration:underline">تراجع</button>'}
  const d=parse(cur),isToday=cur===ymd(new Date());
  $('#datebar').innerHTML=
   '<div class="datebar"><button class="arrow" data-act="nav" data-n="1" aria-label="اليوم السابق">›</button>'+
   '<div class="mid"><b>'+AR_DAYS[d.getDay()]+'</b><small>'+fmtDate(cur)+(isToday?' • اليوم':'')+'</small></div>'+
   '<button class="arrow" data-act="nav" data-n="-1" aria-label="اليوم التالي">‹</button></div>'+
   (isToday?'':'<button class="todaybtn" data-act="goToday">الرجوع لليوم</button>');
}

function allFoodStats(){
  const m=new Map();
  Object.values(db.days).forEach(day=>(day.meals||[]).forEach(e=>{
    const key=norm(e.t||'');if(!key)return;
    const o=m.get(key)||{name:e.t.trim(),n:0,bad:0};
    o.n++;if(e.s&&e.s!=='none')o.bad++;m.set(key,o);
  }));
  return [...m.values()].filter(o=>o.bad>0).sort((a,b)=>b.bad-a.bad||b.n-a.n);
}

function renderWeek(){
  const ws=weekStart(parse(cur)),wk=ymd(ws);
  const w=db.weeks[wk]||{weight:'',checks:[false,false,false,false,false]};
  const n=weekNo(wk);
  let h='<section class="card"><div class="row"><button class="btn soft sm" data-act="wnav" data-n="-1">‹</button>'+
        '<div class="grow" style="text-align:center"><b style="font-size:17px">الأسبوع '+n+'</b><div class="sub" style="margin:0">'+fmtDate(wk)+' إلى '+fmtDate(ymd(addDays(ws,6)))+'</div></div>'+
        '<button class="btn soft sm" data-act="wnav" data-n="1">›</button></div>';
  if(n<=2)h+='<div class="note good">أول أسبوعين: مجموعتين لكل تمرين.</div>';
  else h+='<div class="note good">من الأسبوع الثالث ممكن ترفعي بعض التمارين لـ3 مجموعات إذا جسمك متعافي.</div>';
  h+='</section>';

  h+='<section class="card"><h2>أيام الأسبوع</h2>';
  ORDER.forEach(dow=>{
    const date=ymd(addDays(ws,ORDER.indexOf(dow))),p=PLAN[dow],pr=prog(date),st=STATUS.find(s=>s.k===rec(date).status);
    const badge=p.kind==='rest'?'🌙':(pr.pct===100?'✅':(pr.pct>0?'🌱':''));
    h+='<button class="dayrow'+(date===cur?' cur':'')+'" data-act="goDay" data-d="'+date+'"><span class="dn">'+AR_DAYS[dow]+'</span>'+
       '<span class="dt">'+esc(p.title)+(st?' • '+st.l.split(' ')[0]:'')+'</span>'+
       (p.kind==='rest'?'':'<span class="mini"><i style="width:'+pr.pct+'%"></i></span>')+'<span>'+badge+'</span></button>';
  });
  h+='</section>';

  const dates=Array.from({length:7},(_,i)=>ymd(addDays(ws,i)));
  const checks=[!!w.weight,dates.some(d=>prog(d).done>0),dates.some(d=>!!rec(d).status||(rec(d).meals||[]).some(e=>e.s!=='none')),
    dates.some(d=>(rec(d).meals||[]).some(e=>e.s&&e.s!=='none')),!!(w.checks||[])[4],dates.some(d=>rec(d).yoga===true)];
  const cnt=checks.filter(Boolean).length;
  h+='<section class="card"><div class="row"><h2 class="grow" style="margin:0">قائمة المتابعة الأسبوعية</h2><span class="count">'+cnt+'/6</span></div><div style="margin-top:8px">';
  WEEK_CHECKS.forEach((t,i)=>{h+='<button class="check'+(checks[i]?' on':'')+'" '+(i===4?'data-act="wcheck" data-i="4"':'disabled')+'><span class="box">'+(checks[i]?'✓':'')+'</span><span class="t">'+(i===3?'تسجيل الأكل والأعراض':t)+'</span></button>'});
  h+='</div></section>';

  h+='<section class="card"><h2>وزن الأسبوع</h2><p class="sub">مرة وحدة بالأسبوع، بنفس الوقت تقريباً.</p>'+
     (db.profile.initialWeight?'<p class="sub">الوزن الابتدائي: '+esc(db.profile.initialWeight)+' كغ · الطول: '+esc(db.profile.height)+' سم</p>':'<p class="sub">يمكنك ضبط الوزن الابتدائي والطول من الإعدادات.</p>')+
     '<div class="row"><input id="wt" class="field" style="margin:0" type="number" inputmode="decimal" step="0.1" min="20" max="200" placeholder="كغ" value="'+esc(w.weight)+'" data-change="weight"><span style="font-weight:800">كغ</span></div>';
  const hist=Object.entries(db.weeks).filter(([k,v])=>v.weight!==''&&v.weight!=null&&!isNaN(+v.weight)).sort((a,b)=>a[0]<b[0]?-1:1);
  if(hist.length>=2){
    const vals=hist.map(x=>+x[1].weight),mn=Math.min(...vals)-0.5,mx=Math.max(...vals)+0.5,W=300,H=80;
    const pts=vals.map((v,i)=>(i/(vals.length-1)*(W-20)+10).toFixed(1)+','+(H-10-(v-mn)/(mx-mn)*(H-20)).toFixed(1));
    h+='<svg viewBox="0 0 '+W+' '+H+'" style="width:100%;margin-top:12px" aria-hidden="true"><polyline points="'+pts.join(' ')+'" fill="none" stroke="#e2678f" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>'+
       pts.map(p=>'<circle cx="'+p.split(',')[0]+'" cy="'+p.split(',')[1]+'" r="4.5" fill="#fff" stroke="#e2678f" stroke-width="2.5"/>').join('')+'</svg>';
  }
  if(hist.length){
    h+='<div style="margin-top:8px">'+hist.slice(-6).reverse().map(([k,v])=>'<div class="meal"><div class="grow">أسبوع '+weekNo(k)+'</div><b>'+esc(v.weight)+' كغ</b></div>').join('')+'</div>';
  }
  h+='</section>';
  h+=fourWeekSummary(ws);
  $('#app').innerHTML=h;
}

function renderNav(){
  const icons={
    today:'<path d="M12 3v2m0 14v2M3 12h2m14 0h2M5.6 5.6 7 7m10 10 1.4 1.4m0-12.8L17 7M7 17l-1.4 1.4"/><circle cx="12" cy="12" r="5"/>',
    week:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18m-13 5h3m3 0h3"/>',
    food:'<path d="M5 3v7c0 2 4 2 4 0V3M7 3v18m11 0V3c-4 3-5 8-4 11h4"/>',
    tips:'<circle cx="12" cy="12" r="3"/><path d="m9 3 .5 2a8 8 0 0 0-2 1L5.5 5 3 9l2 1a9 9 0 0 0 0 3l-2 1 2.5 4 2-1a8 8 0 0 0 2 1l.5 3h5l.5-3a8 8 0 0 0 2-1l2 1 2.5-4-2-1a9 9 0 0 0 0-3l2-1-2.5-4-2 1a8 8 0 0 0-2-1L14 3Z"/>'
  };
  const T=[['today','اليوم'],['week','الأسبوع'],['food','الأكل والمي'],['tips','الإعدادات']];
  $('#navin').innerHTML=T.map(([key,label])=>'<button data-act="tab" data-t="'+key+'" aria-current="'+(tab===key?'page':'false')+'" class="'+(tab===key?'on':'')+'"><span><svg viewBox="0 0 24 24" aria-hidden="true">'+icons[key]+'</svg></span>'+label+'</button>').join('');
}
function render(){
  renderHeader();renderNav();
  ({today:renderToday,week:renderWeek,food:renderFood,tips:renderTips})[tab]();
  $('#app').innerHTML='<div class="companion-anchor" id="companion-slot"></div>'+$('#app').innerHTML;
  $('#datebar').style.display=(tab==='tips'||tab==='week')?'none':'';
  const r=rec(cur),p=prog(cur);
  const mode=tab!=='today'?tab:
    r.status==='pain'?'pain':
    planOf(cur).kind==='rest'?'rest':
    p.pct===100?'done':'exercise';
  window.MochiCompanion?.context({enabled:db.profile.companion!==false,tab,mode,yoga:r.yoga});
  window.WaterPush?.refresh();
}
function companionSay(key){window.MochiCompanion?.say(key)}

/* ---------- updated views ---------- */
function streak(){
  const active=date=>{
    if(date<db.start)return false;
    if(planOf(date).kind!=='rest')return !!rec(date).recovery||rec(date).yoga===true||prog(date).pct===100;
    if(rec(date).yoga===true)return true;
    let prev=addDays(parse(date),-1);
    while(planOf(ymd(prev)).kind==='rest')prev=addDays(prev,-1);
    return ymd(prev)>=db.start&&active(ymd(prev));
  };
  let d=new Date(),n=0;
  if(!active(ymd(d)))d=addDays(d,-1);
  while(n<3650&&active(ymd(d))){n++;d=addDays(d,-1)}
  return n;
}
function recentFoods(){
  const seen=new Set(),out=[];
  Object.entries(db.days).sort((a,b)=>b[0].localeCompare(a[0])).forEach(([,r])=>{
    [...(r.meals||[])].reverse().forEach(e=>{const k=norm(e.t||'');if(k&&!seen.has(k)){seen.add(k);out.push(e)}});
  });
  return out.slice(0,6);
}
function renderToday(){
  const dow=parse(cur).getDay(),plan=planOf(cur),r=rec(cur),pr=prog(cur);
  let h='<section class="card hero"><div class="row"><div class="grow"><h2>'+esc(plan.title)+'</h2><p class="sub">'+(plan.kind==='rest'?'يوم راحة':pr.done+' من '+pr.total+' مجموعة مكتملة')+'</p></div><b class="streak-pill"><span aria-hidden="true">🔥</span> '+streak()+' أيام التزام</b></div>'+ 
    (pr.total?'<div class="bar rosebar"><i style="width:'+pr.pct+'%"></i></div>':'')+
    '<p class="sub" style="margin:8px 0 0">التمرين واليوغا يسجلان كلٌّ على حدة.</p></section>';
  if(plan.kind!=='rest'){
    h+='<section class="card"><h2>تمارين اليوم</h2>';
    plan.items.forEach((it,i)=>{
      const id=dow+'-'+i,count=setCount(cur,it),dn=Math.min(r.sets[id]||0,count);
      let buttons='';
      for(let k=1;k<=count;k++)buttons+='<button class="set'+(dn>=k?' on':'')+'" data-act="set" data-id="'+id+'" data-k="'+k+'" data-single="'+(it.single?1:0)+'" aria-label="مجموعة '+k+'">'+(it.single?'✓':k)+'</button>';
      const rate=(r.ratings||{})[it.n]||'';
      h+='<div class="ex'+(dn===count?' done':'')+'"><div class="grow"><div class="name">'+esc(it.n)+'</div><div class="ar">'+esc(it.a)+'</div><div class="reps">'+(it.single?esc(it.r):count+' × '+esc(it.r))+'</div>'+
        '<details class="how"><summary>شرح الحركة</summary>'+poseHtml(it.n)+videoLink(it.n)+ '<ol>'+((HOW[it.n]||[])[1]||'').split('|').filter(Boolean).map(s=>'<li>'+esc(s)+'</li>').join('')+'</ol></details>'+
        (!it.single&&plan.kind==='strength'&&dn===count?'<div class="rating" aria-label="صعوبة التمرين">'+[['easy','سهل'],['ok','مناسب'],['hard','صعب']].map(([k,l])=>'<button class="'+(rate===k?'on':'')+'" data-act="rate" data-i="'+i+'" data-k="'+k+'">'+l+'</button>').join('')+'</div>':'')+
        (!it.single&&plan.kind==='strength'&&weekNo(cur)>=3&&!advancedOn(ymd(addDays(parse(cur),1)),it.n)&&readyForThird(it.n)?'<button class="btn soft sm" data-act="advance" data-i="'+i+'">جرّبي 3 مجموعات من الحصة القادمة</button>':'')+
        '</div><div class="sets" style="flex-wrap:wrap;max-width:100px">'+buttons+'</div></div>';
    });
    h+='<div class="note'+(r.recovery?' good':'')+'"><p class="sub">'+(r.recovery?'هذا اليوم مسجّل كيوم تعافٍ ويُحسب ضمن الستريك.':'إذا احتجتي راحة بسبب الأعراض أو الإرهاق، سجّلي يوم تعافٍ ليُحسب ضمن الالتزام.')+'</p>'+
      '<button class="btn soft" data-act="recovery">'+(r.recovery?'إلغاء يوم التعافي':'تسجيل يوم تعافٍ')+'</button></div></section>';
  }
  h+='<section class="card yoga-task"><h2>اليوغا</h2><label class="yoga-check">'+
    '<input type="checkbox" data-act="yoga" data-v="'+(r.yoga===true?'0':'1')+'" '+(r.yoga===true?'checked':'')+'>'+ 
    '<span>أنجزت اليوغا اليوم</span></label></section>';
  const st=STATUS.find(s=>s.k===r.status);
  h+='<section class="card compact"><h3>حالة القولون</h3><div class="chips">'+STATUS.map(s=>'<button class="chip'+(r.status===s.k?' on':'')+'" data-act="status" data-k="'+s.k+'">'+s.l+'</button>').join('')+'</div>'+
    (st?'<div class="react '+st.cls+'">'+st.msg+'</div>':'')+'</section>';
  h+='<section class="card compact"><div class="inline-water"><b>المي</b><span>'+r.water+' / '+db.goal+' مل</span><div class="bar"><i style="width:'+Math.min(100,r.water/db.goal*100)+'%"></i></div></div>'+waterButtons()+'</section>';
  $('#app').innerHTML=h;
}
function readyForThird(name){
  const ratings=Object.entries(db.days).filter(([date,r])=>date<=cur&&(r.ratings||{})[name]).sort((a,b)=>b[0].localeCompare(a[0])).slice(0,2);
  return ratings.length===2&&ratings.every(([,r])=>r.ratings[name]==='easy');
}
function waterButtons(){
  return '<div class="wbtns" style="margin-top:8px"><button class="btn blue" data-act="water" data-n="250">+250</button><button class="btn blue" data-act="water" data-n="500">+500</button><button class="btn soft" data-act="undoWater">تراجع</button></div>';
}
function waterBlock(){
  const r=rec(cur);
  return '<div class="inline-water"><b>'+r.water+' / '+db.goal+' مل</b><div class="bar"><i style="width:'+Math.min(100,r.water/db.goal*100)+'%"></i></div></div>'+waterButtons();
}
function symptomSummary(){
  const start=weekStart(parse(cur)),days=[];
  for(let i=0;i<7;i++){const date=ymd(addDays(start,i));days.push([date,rec(date)])}
  const counts={bloat:0,gas:0,pain:0};
  const foods=new Map();
  days.forEach(([,r])=>{
    const symptoms=new Set((r.meals||[]).map(e=>e.s));
    if(r.status==='mild')symptoms.add('bloat');
    if(r.status==='gas')symptoms.add('gas');
    if(r.status==='pain')symptoms.add('pain');
    Object.keys(counts).forEach(k=>{if(symptoms.has(k))counts[k]++});
    const meals=[...(r.meals||[])].sort((a,b)=>(a.time||'').localeCompare(b.time||''));
    meals.forEach(e=>{
      if(!e.s||e.s==='none')return;
      const k=norm(e.t||'');if(!k)return;
      const v=foods.get(k)||{name:e.t,n:0};v.n++;foods.set(k,v);
    });
  });
  const top=[...foods.values()].sort((a,b)=>b.n-a.n)[0];
  return '<section class="card"><h2>أعراض الأسبوع</h2><p>'+counts.bloat+' أيام انتفاخ · '+counts.gas+' أيام غازات · '+counts.pain+' أيام ألم</p>'+
    (top?'<p>الأكثر تكراراً مع أعراض مسجلة بعدها: <b>'+esc(top.name)+'</b> ('+top.n+' مرات).</p>':'<p class="sub">ما في سجلات كافية لربط الأكل بالأعراض بعد.</p>')+
    '<p class="sub">التزامن لا يثبت أن الأكلة سببت الأعراض، وقد تتأخر الأعراض عدة ساعات.</p></section>';
}
function renderFood(){
  const r=rec(cur),recent=recentFoods();
  let h='<section class="card"><h2>المي</h2>'+waterBlock()+'</section>';
  h+='<section class="card"><h2>تسجيل الأكل</h2><div class="two"><select id="mk" class="field">'+MEAL_KINDS.map(k=>'<option>'+k+'</option>').join('')+'</select><select id="ms" class="field">'+SYM.map(s=>'<option value="'+s.k+'">'+s.l+'</option>').join('')+'</select></div>';
  if(recent.length)h+='<p class="sub" style="margin-top:10px">أطعمة أخيرة</p><div class="recent">'+recent.map((e,i)=>'<button data-act="recent" data-i="'+i+'">'+esc(e.t)+'</button>').join('')+'</div>';
  h+='<input id="mt" class="field" placeholder="مثلاً: شوفان مع حليب" maxlength="80" autocomplete="off"><button class="btn" style="width:100%;margin-top:10px" data-act="addMeal">إضافة</button></section>';
  h+='<section class="card"><h2>سجل اليوم</h2>';
  if(!(r.meals||[]).length)h+='<p class="sub">ما في أكل مسجل لهاليوم.</p>';
  (r.meals||[]).forEach((e,i)=>{h+='<div class="meal"><div class="grow"><b>'+esc(e.t)+'</b><div class="ar">'+esc(e.k)+' · '+esc(e.time||'')+'</div></div><span class="tag '+esc(e.s)+'">'+esc(SYM_L[e.s]||'')+'</span><button class="x" data-act="delMeal" data-i="'+i+'" aria-label="حذف">×</button></div>'});
  h+='</section>'+symptomSummary();
  const merged=new Map(db.trig.map((t,i)=>[norm(t),{name:t,manual:i}]));
  allFoodStats().forEach(o=>{const k=norm(o.name);merged.set(k,{...merged.get(k),...o})});
  h+='<section class="card"><h2>أطعمة قد تزعجني</h2><div class="row"><input id="tg" class="field" style="margin:0" placeholder="اسم الأكلة" maxlength="40"><button class="btn" data-act="addTrig">إضافة</button></div>';
  if(!merged.size)h+='<p class="sub">القائمة فاضية.</p>';
  merged.forEach(o=>{h+='<div class="meal"><div class="grow"><b>'+esc(o.name)+'</b>'+(o.bad?'<div class="ar">أعراض في '+o.bad+' من '+o.n+' مرات</div>':'')+'</div>'+
    (o.manual!==undefined?'<button class="x" data-act="delTrig" data-i="'+o.manual+'" aria-label="حذف من القائمة اليدوية">×</button>':'')+'</div>'});
  $('#app').innerHTML=h+'</section>';
}
function fourWeekSummary(ws){
  const rows=Array.from({length:4},(_,i)=>{
    const start=addDays(ws,(i-3)*7),key=ymd(start);
    const dates=Array.from({length:7},(_,j)=>ymd(addDays(start,j)));
    const possible=dates.filter(d=>planOf(d).kind!=='rest'&&d<=ymd(new Date()));
    const completed=possible.filter(d=>prog(d).pct===100).length;
    const symptoms=dates.filter(d=>{const r=rec(d);return ['mild','gas','pain'].includes(r.status)||(r.meals||[]).some(e=>e.s&&e.s!=='none')}).length;
    return {key,weight:db.weeks[key]?.weight||'',completed,total:possible.length,symptoms};
  });
  const weights=rows.filter(r=>r.weight!==''&&Number.isFinite(+r.weight));
  let h='<section class="card"><h2>التقدم خلال 4 أسابيع</h2>';
  if(weights.length>=2){
    const vals=weights.map(r=>+r.weight),min=Math.min(...vals)-0.5,max=Math.max(...vals)+0.5;
    const pts=weights.map(r=>{const i=rows.indexOf(r);return (15+i*90)+','+(85-(+r.weight-min)/(max-min)*65)});
    h+='<p class="sub">الوزن بالكيلو</p><svg viewBox="0 0 300 100" role="img" aria-label="تغير الوزن" style="width:100%"><polyline points="'+pts.join(' ')+'" fill="none" stroke="#ad365f" stroke-width="3"/>'+pts.map(p=>'<circle cx="'+p.split(',')[0]+'" cy="'+p.split(',')[1]+'" r="4" fill="#ad365f"/>').join('')+'</svg>';
  }
  rows.forEach(r=>{h+='<div class="meal"><div class="grow"><b>'+fmtDate(r.key)+'</b><div class="ar">'+r.completed+'/'+r.total+' حصص · '+r.symptoms+' أيام أعراض</div>'+
    '<div class="bar" aria-label="نسبة الالتزام"><i style="width:'+(r.total?r.completed/r.total*100:0)+'%"></i></div>'+
    '<div class="bar" style="margin-top:4px" aria-label="أيام الأعراض"><i style="width:'+r.symptoms/7*100+'%;background:#d98a3d"></i></div></div>'+(r.weight?'<b>'+esc(r.weight)+' كغ</b>':'')+'</div>'});
  h+='<p class="sub">الشريط الأول للالتزام بالحصص، والثاني لأيام الأعراض.</p>';
  return h+'</section>';
}
function renderTips(){
  const p=db.profile;
  const input=(key,label,value,min,max,step,unit)=>'<label for="p-'+key+'">'+label+' ('+unit+')</label><input class="field" id="p-'+key+'" data-profile="'+key+'" type="number" inputmode="decimal" min="'+min+'" max="'+max+'" step="'+step+'" value="'+esc(value??'')+'">';
  let h='<section class="card settings"><h2>الإعدادات الشخصية</h2><p class="sub">عدّلي القياسات حسب بياناتك. الوزن الأسبوعي يبقى محفوظاً في سجل الأسبوع.</p>'+
    input('height','الطول',p.height,80,250,1,'سم')+input('initialWeight','الوزن الابتدائي',p.initialWeight,20,300,0.1,'كغ')+
    input('age','العمر',p.age,13,120,1,'سنة')+input('targetWeight','الوزن المستهدف',p.targetWeight,20,300,0.1,'كغ')+
    '<label for="p-goal">هدف المي اليومي (مل)</label><input class="field" id="p-goal" data-change="goal" type="number" min="500" max="6000" step="250" value="'+db.goal+'">'+
    '<label><input type="checkbox" data-change="timer" '+(p.restTimer?'checked':'')+'> تشغيل عداد الراحة تلقائياً</label>'+
    '<label><input type="checkbox" data-change="companion" '+(p.companion!==false?'checked':'')+'> إظهار موتشي المتحركة</label></section>';
  h+='<section class="card"><h2>إشعارات المي</h2><p class="sub" id="water-push-status" role="status">جاري تجهيز خدمة الإشعارات…</p>'+
    '<button class="btn" id="water-push-button" data-act="waterPush" disabled>تفعيل إشعارات المي</button></section>';
  h+='<section class="card"><h2>تنزيل بياناتك</h2><p class="sub">التقرير المقروء مناسب للعرض والمشاركة. نسخة JSON مخصصة لاسترجاع بياناتك داخل التطبيق.</p>'+ 
    '<div class="wbtns"><button class="btn" data-act="exportReadable">تنزيل تقرير مقروء</button><button class="btn soft" data-act="export">نسخة استرجاع JSON</button><button class="btn soft" data-act="import">استرجاع نسخة</button></div>'+ 
    '<input type="file" id="file" accept="application/json,.json" class="hidden"></section>';
  h+='<section class="card"><h2>تدرّج التمارين</h2><p class="sub">من الأسبوع الثالث يظهر اقتراح 3 مجموعات بعد تقييم تمرينك سهلاً في حصتين. اختاري الاقتراح عندما تكوني مستعدة.</p>'+
    Object.keys(db.advanced).filter(k=>advancedOn(ymd(addDays(new Date(),1)),k)).map(k=>'<div class="meal"><span class="grow">'+esc(k)+'</span><button class="btn soft" data-act="resetAdvance" data-name="'+esc(k)+'">العودة لمجموعتين</button></div>').join('')+'</section>';
  h+='<section class="card"><h2>إعادة ضبط التطبيق</h2><p class="sub">يمسح كل التقدم والقياسات والإعدادات والنسخ المحلية لهذا التطبيق. نزّلي نسخة أولاً إذا احتجتيها.</p>'+
    '<button class="btn danger" data-act="resetAll">مسح جميع البيانات</button></section>';
  $('#app').innerHTML=h;
}
let undoState=null;
function remember(){undoState=JSON.stringify(db)}
function exportReport(){
  const describe=(it,date,i)=>({التمرين:it.a||it.n,الاسم:it.n,التكرارات:it.r,المجموعات:date?setCount(date,it):it.sets,
    ...(date?{المكتمل:rec(date).sets[parse(date).getDay()+'-'+i]||0,الصعوبة:({easy:'سهل',ok:'مناسب',hard:'صعب'})[(rec(date).ratings||{})[it.n]]||'غير مسجل'}:{}),
    خطوات_الشرح:((HOW[it.n]||[])[1]||'').split('|').filter(Boolean),
    فيديو:VIDEO_IDS[it.n]?'https://www.youtube.com/watch?v='+VIDEO_IDS[it.n]:''});
  const schedule=ORDER.map(dow=>{
    const next=ymd(addDays(new Date(),(dow-new Date().getDay()+7)%7));
    return {اليوم:AR_DAYS[dow],العنوان:PLAN[dow].title,التمارين:PLAN[dow].items.map((it,i)=>({...describe(it,null,i),المجموعات:setCount(next,it)}))};
  });
  const days=Object.keys(db.days).sort().map(date=>{
    const r=rec(date);
    return {التاريخ:date,نوع_اليوم:planOf(date).title,حالة_القولون:STATUS.find(s=>s.k===r.status)?.l||'غير مسجل',يوم_تعافٍ:!!r.recovery,
      اليوغا:r.yoga===true?'تم':r.yoga===false?'ما تم':'غير مسجل',
      الماء_مل:r.water,هدف_الماء_مل:db.goal,إضافات_الماء_مل:r.waterHistory||[],التمارين:planOf(date).items.map((it,i)=>describe(it,date,i)),
      الوجبات:r.meals.map(m=>({النوع:m.k,الطعام:m.t,الوقت:m.time,الأعراض:SYM_L[m.s]||'غير مسجل'}))};
  });
  return {تاريخ_التصدير:new Date().toISOString(),القياسات:{الطول_سم:db.profile.height,الوزن_الابتدائي_كغ:db.profile.initialWeight,
    الوزن_المستهدف_كغ:db.profile.targetWeight,العمر:db.profile.age},هدف_الماء_اليومي_مل:db.goal,
    بداية_البرنامج:db.start,الستريك_الحالي:streak(),الجدول_الأسبوعي:schedule,
    السجل_اليومي:days,الأوزان_الأسبوعية:db.weeks,أطعمة_مزعجة_يدوياً:db.trig,
    إعدادات_الراحة:db.profile.restTimer,تدرج_التمارين:db.advanced};
}
function readableReportHTML(){
  const r=exportReport(),safe=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const value=v=>v===undefined||v===null||v===''?'غير مسجل':safe(v);
  const exercises=items=>items.length?'<ul>'+items.map(it=>'<li><b>'+value(it.التمرين)+'</b> — '+value(it.التكرارات)+' · '+value(it.المجموعات)+' مجموعة'+
    (it.المكتمل!==undefined?' · المكتمل: '+value(it.المكتمل)+' · الصعوبة: '+value(it.الصعوبة):'')+
    (it.خطوات_الشرح?.length?'<ul>'+it.خطوات_الشرح.map(s=>'<li>'+safe(s)+'</li>').join('')+'</ul>':'')+
    (it.فيديو?'<a href="'+safe(it.فيديو)+'">فيديو شرح التمرين</a>':'')+'</li>').join('')+'</ul>':'<p class="muted">ما في تمارين مسجلة لهذا اليوم.</p>';
  const schedule=r.الجدول_الأسبوعي.map(d=>'<article class="day"><h3>'+safe(d.اليوم)+' — '+safe(d.العنوان)+'</h3>'+exercises(d.التمارين)+'</article>').join('');
  const days=r.السجل_اليومي.length?r.السجل_اليومي.map(d=>'<article class="entry"><h3>'+safe(d.التاريخ)+' — '+safe(d.نوع_اليوم)+'</h3><p>حالة القولون: '+value(d.حالة_القولون)+' · اليوغا: '+safe(d.اليوغا)+' · التعافي: '+(d.يوم_تعافٍ?'نعم':'لا')+'</p><p>الماء: '+safe(d.الماء_مل)+' مل من '+safe(d.هدف_الماء_مل)+' مل</p><h4>التمارين</h4>'+exercises(d.التمارين)+
    '<h4>الوجبات</h4>'+(d.الوجبات.length?'<ul>'+d.الوجبات.map(m=>'<li><b>'+safe(m.الطعام)+'</b> — '+value(m.النوع)+'، '+value(m.الوقت)+'، الأعراض: '+value(m.الأعراض)+'</li>').join('')+'</ul>':'<p class="muted">ما في وجبات مسجلة.</p>')+'</article>').join(''):'<p class="muted">ما في سجلات يومية بعد.</p>';
  const weights=Object.entries(r.الأوزان_الأسبوعية).filter(([,w])=>w.weight!==''&&w.weight!=null).sort(([a],[b])=>a.localeCompare(b));
  return '<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>تقرير برنامج التمارين</title><style>'+
    'body{margin:0;background:#f7f2ed;color:#302331;font:16px/1.8 -apple-system,"Segoe UI",Tahoma,Arial,sans-serif}.wrap{max-width:900px;margin:auto;padding:28px 18px}header,.card{background:#fffdfa;border:1px solid #e8dce0;border-radius:18px;padding:22px;margin:0 0 16px;box-shadow:0 5px 18px #3023310b}header{background:linear-gradient(125deg,#342132,#70435c);color:#fff}h1,h2,h3,h4{line-height:1.4}h1{margin:0}h2{font-size:21px;color:#672848}.muted{color:#675866}.stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px}.stat{background:#f5ebef;border-radius:12px;padding:12px}.day,.entry{border-top:1px solid #eadde2;padding:12px 0}.day:first-child,.entry:first-child{border-top:0}.entry{padding:16px 0}.day h3,.entry h3{margin:0;color:#672848}li{margin:5px 0}a{color:#672848}table{width:100%;border-collapse:collapse}td,th{text-align:right;padding:9px;border-bottom:1px solid #eadde2}@media print{body{background:#fff}.wrap{padding:0;max-width:none}header,.card{box-shadow:none;break-inside:avoid}.entry{break-inside:avoid}}'+'</style></head><body><main class="wrap">'+
    '<header><h1>تقرير برنامج التمارين</h1><div>تاريخ إنشاء التقرير: '+safe(r.تاريخ_التصدير)+'</div></header><section class="card"><h2>ملخصك</h2><div class="stats">'+
    '<div class="stat">الطول: <b>'+value(r.القياسات.الطول_سم)+' سم</b></div><div class="stat">الوزن الابتدائي: <b>'+value(r.القياسات.الوزن_الابتدائي_كغ)+' كغ</b></div><div class="stat">الوزن المستهدف: <b>'+value(r.القياسات.الوزن_المستهدف_كغ)+' كغ</b></div><div class="stat">العمر: <b>'+value(r.القياسات.العمر)+'</b></div><div class="stat">هدف الماء: <b>'+safe(r.هدف_الماء_اليومي_مل)+' مل يومياً</b></div><div class="stat">الستريك الحالي: <b>'+safe(r.الستريك_الحالي)+' يوم</b></div><div class="stat">بداية البرنامج: <b>'+safe(r.بداية_البرنامج)+'</b></div></div></section>'+
    '<section class="card"><h2>الجدول الأسبوعي</h2>'+schedule+'</section><section class="card"><h2>سجل الأيام</h2>'+days+'</section><section class="card"><h2>الأوزان الأسبوعية</h2>'+(weights.length?'<table><thead><tr><th>بداية الأسبوع</th><th>الوزن</th></tr></thead><tbody>'+weights.map(([date,w])=>'<tr><td>'+safe(date)+'</td><td>'+safe(w.weight)+' كغ</td></tr>').join('')+'</tbody></table>':'<p class="muted">ما في أوزان مسجلة.</p>')+'</section>'+
    '<section class="card"><h2>ملاحظات وإعدادات</h2><p>الأطعمة المزعجة: '+(r.أطعمة_مزعجة_يدوياً.length?r.أطعمة_مزعجة_يدوياً.map(safe).join('، '):'ما في أطعمة مسجلة')+'</p><p>عداد الراحة: '+(r.إعدادات_الراحة?'مفعّل':'متوقف')+'</p></section></main></body></html>';
}
function downloadReadableReport(){
  const blob=new Blob([readableReportHTML()],{type:'text/html;charset=utf-8'}),url=URL.createObjectURL(blob),a=document.createElement('a');
  a.href=url;a.download='workout-report-'+ymd(new Date())+'.html';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000);
}
function backupBlob(){return new Blob([JSON.stringify({...db,report:exportReport()},null,2)],{type:'application/json'})}
function downloadBackup(){
  const url=URL.createObjectURL(backupBlob()),a=document.createElement('a');
  a.href=url;a.download='workout-backup-'+ymd(new Date())+'.json';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000);
}
function exportRaw(){
  try{
    const raw=localStorage.getItem(KEY)||localStorage.getItem(RAW_KEY)||localStorage.getItem(BACKUP_KEY);
    if(raw===null){toast('ما في سجل محفوظ للتصدير');return}
    const url=URL.createObjectURL(new Blob([raw],{type:'application/json'})),a=document.createElement('a');
    a.href=url;a.download='workout-original-'+ymd(new Date())+'.json';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000);
  }catch(e){toast('تعذّر قراءة التخزين')}
}
function reloadStore(){
  if(dirty&&!window.confirm('تحميل السجل المحفوظ سيزيل تعديلات هذه النافذة غير المحفوظة. متابعة؟'))return;
  db=load();dirty=false;undoState=null;stopRest();
  $('#storage-warning').classList.add('hidden');showLoadIssue();render();
}
function resetAll(){
  if(!window.confirm('سيُمسح كل تقدمك وقياساتك وسجلات الأكل والماء والأعراض والإعدادات والنسخ المحلية نهائياً. هل أنتِ متأكدة؟'))return;
  try{
    const empty=fresh(),raw=JSON.stringify(empty);
    localStorage.removeItem(BACKUP_KEY);localStorage.removeItem(RAW_KEY);
    localStorage.setItem(KEY,raw);
    db=empty;lastRaw=raw;loadIssue='';dirty=false;undoState=null;
    stopRest();cur=ymd(new Date());tab='today';$('#storage-warning').classList.add('hidden');
    render();window.scrollTo(0,0);toast('تم مسح بيانات التطبيق');
  }catch(e){storageWarning('تعذّر إكمال المسح. تحققي من التخزين وحاولي مجدداً.')}
}
/* ---------- events ---------- */
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-act]');if(!b)return;
  const a=b.dataset.act;
  switch(a){
    case 'tab':tab=b.dataset.t;render();window.scrollTo(0,0);break;
    case 'nav':cur=ymd(addDays(parse(cur),-+b.dataset.n));render();break;
    case 'goToday':cur=ymd(new Date());render();break;
    case 'goDay':cur=b.dataset.d;tab='today';render();window.scrollTo(0,0);break;
    case 'wnav':cur=ymd(addDays(parse(cur),7*+b.dataset.n));render();break;
    case 'status':remember();upd(cur,r=>{r.status=r.status===b.dataset.k?'':b.dataset.k});companionSay(rec(cur).status==='pain'?'pain':'status');break;
    case 'recovery':remember();upd(cur,r=>{r.recovery=!r.recovery});if(rec(cur).recovery)companionSay('recovery');break;
    case 'yoga':{
      remember();const value=b.dataset.v==='1';
      upd(cur,r=>{r.yoga=value});companionSay(value?'yogaDone':'yogaSkip');break;
    }
    case 'set':{
      remember();const id=b.dataset.id,k=+b.dataset.k;let rose=false;
      let previous=0,completed=0;
      upd(cur,r=>{previous=r.sets[id]||0;completed=previous>=k?k-1:k;r.sets[id]=completed;rose=completed>previous});
      if(rose){
        stopRest();
        if(b.dataset.single!=='1'&&prog(cur).pct<100)startRest(60,{date:cur,id,previous,completed});
        companionSay(prog(cur).pct===100?'done':'set');
      }else if(restAction&&restAction.date===cur&&restAction.id===id){
        stopRest();
      }
      break;}
    case 'water':{
      remember();const n=+b.dataset.n;upd(cur,r=>{r.waterHistory=r.waterHistory||[];r.waterHistory.push(n);r.water=Math.max(0,(r.water||0)+n)});companionSay(rec(cur).water>=db.goal?'waterGoal':'water');break;}
    case 'undoWater':{
      const r=rec(cur);if(!(r.waterHistory||[]).length){toast('ما في إضافة حديثة للتراجع');break}
      remember();upd(cur,r=>{r.water=Math.max(0,r.water-r.waterHistory.pop())});break;}
    case 'undo':if(undoState){db=normalize(JSON.parse(undoState));undoState=null;save();stopRest();render();toast('تم التراجع');companionSay('undo')}break;
    case 'rate':{
      const it=planOf(cur).items[+b.dataset.i];if(!it)break;
      remember();upd(cur,r=>{r.ratings=r.ratings||{};r.ratings[it.n]=b.dataset.k});break;}
    case 'advance':{
      const it=planOf(cur).items[+b.dataset.i];if(!it||!readyForThird(it.n))break;
      remember();db.advanced[it.n]=[...advanceRanges(it.n),{from:ymd(addDays(parse(cur),1))}];save();render();toast('تم ضبط 3 مجموعات للحصة القادمة');break;}
    case 'resetAdvance':{
      const name=b.dataset.name;remember();const until=ymd(addDays(new Date(),1));
      db.advanced[name]=advanceRanges(name).map(a=>a.until&&a.until<=until?a:{...a,until});save();render();break;}
    case 'recent':{
      const item=recentFoods()[+b.dataset.i];if(!item)break;
      remember();upd(cur,r=>{(r.meals=r.meals||[]).push({t:item.t,k:$('#mk').value,s:$('#ms').value,time:nowHM()})});toast('انضافت الأكلة');companionSay('meal');break;}
    case 'addMeal':{
      const t=$('#mt').value.trim();if(!t){toast('اكتبي شو أكلتي أو شربتي');$('#mt').focus();return}
      remember();const k=$('#mk').value,s=$('#ms').value;
      upd(cur,r=>{(r.meals=r.meals||[]).push({k,t:t.slice(0,80),s,time:nowHM()})});companionSay('meal');break;}
    case 'delMeal':remember();upd(cur,r=>{r.meals.splice(+b.dataset.i,1)});break;
    case 'addTrig':{
      const t=$('#tg').value.trim();if(!t)return;
      remember();
      if(!db.trig.some(x=>norm(x)===norm(t)))db.trig.push(t.slice(0,40));
      save();render();break;}
    case 'delTrig':remember();db.trig.splice(+b.dataset.i,1);save();render();break;
    case 'wcheck':{
      remember();
      const wk=ymd(weekStart(parse(cur))),w=db.weeks[wk]||(db.weeks[wk]={weight:'',checks:[false,false,false,false,false]});
      w.checks=w.checks||[false,false,false,false,false];
      w.checks[+b.dataset.i]=!w.checks[+b.dataset.i];save();render();break;}
    case 'restAdd':if(restEnd&&!restDone){restEnd+=15000;tickRest()}break;
    case 'restUndo':undoRestSet();break;
    case 'restStop':stopRest();break;
    case 'export':downloadBackup();break;
    case 'exportReadable':downloadReadableReport();break;
    case 'waterPush':window.WaterPush?.toggle();break;
    case 'exportRaw':exportRaw();break;
    case 'reloadStore':reloadStore();break;
    case 'resetAll':resetAll();break;
    case 'import':$('#file').click();break;
  }
});
document.addEventListener('change',e=>{
  const t=e.target;
  if(t.dataset?.profile){
    if(!t.checkValidity()){t.reportValidity();return}
    remember();db.profile[t.dataset.profile]=t.value===''?'':+t.value;save();renderHeader();toast('انحفظت الإعدادات');
  }else if(t.dataset?.change==='timer'){
    remember();db.profile.restTimer=t.checked;if(!t.checked)stopRest();save();renderHeader();
  }else if(t.dataset?.change==='companion'){
    remember();db.profile.companion=t.checked;save();render();
  }else if(t.dataset&&t.dataset.change==='goal'){const v=Math.round(+t.value);if(v>=500&&v<=6000){remember();db.goal=v;save();renderHeader();toast('انحفظ هدف المي')}else{t.value=db.goal}}
  else if(t.dataset&&t.dataset.change==='weight'){
    if(t.value!==''&&!t.checkValidity()){t.reportValidity();return}
    remember();
    const wk=ymd(weekStart(parse(cur))),w=db.weeks[wk]||(db.weeks[wk]={weight:'',checks:[false,false,false,false,false]});
    w.weight=t.value;save();render();toast('انحفظ الوزن');
  }else if(t.id==='file'&&t.files&&t.files[0]){
    const fr=new FileReader();
    fr.onload=()=>{try{const x=decode(fr.result);if(!x)throw 0;
      if(!window.confirm('استرجاع النسخة سيستبدل البيانات الحالية. متابعة؟'))return;
      remember();db=normalize(x);
      if(loadIssue==='unreadable')loadIssue='recovered'; // save() archives the original first.
      const saved=save();render();toast(saved?'تم استرجاع النسخة':'النسخة ظاهرة لكن تعذّر حفظها، صدّريها قبل الإغلاق');
    }catch(err){toast('الملف مش صالح')}};
    fr.readAsText(t.files[0]);
  }
});

window.addEventListener('storage',e=>{
  if(e.key!==KEY&&e.key!==null)return;
  if(dirty){storageWarning('تغيّر السجل في نافذة أخرى. صدّري تعديلاتك أو حمّلي السجل المحفوظ.');return}
  db=load();undoState=null;$('#storage-warning').classList.add('hidden');showLoadIssue();render();
});
let lastToday=ymd(new Date());
function checkDay(){
  const today=ymd(new Date());
  if(today!==lastToday){if(cur===lastToday)cur=today;lastToday=today;render()}
}
setInterval(checkDay,60000);
if(typeof document.addEventListener==='function')document.addEventListener('visibilitychange',()=>{checkDay();tickRest()});
if(lastRaw===null&&!loadIssue)save();else showLoadIssue();
render();
if('serviceWorker' in navigator){window.addEventListener('load',()=>{navigator.serviceWorker.register('sw.js').catch(()=>{})})}
})();
