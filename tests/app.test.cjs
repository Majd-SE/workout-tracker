const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');
const root=path.join(__dirname,'..');
function boot(seed,options={}){
  const elements=new Map(),listeners={},windowListeners={},downloads=[],store=new Map(options.entries||[]),timers=new Map();
  let clock=options.now?new Date(options.now).getTime():Date.now(),timerId=0;
  const schedule=(fn,ms,repeat)=>{const id=++timerId;timers.set(id,{fn,ms,repeat,at:clock+ms});return id};
  function advance(ms){
    const end=clock+ms;
    while(true){
      const next=[...timers.entries()].filter(([,t])=>t.at<=end).sort((a,b)=>a[1].at-b[1].at)[0];
      if(!next)break;
      const [id,t]=next;clock=t.at;
      if(t.repeat)t.at+=t.ms;else timers.delete(id);
      t.fn();
    }
    clock=end;
  }
  if(seed)store.set('marah-tracker-v1',JSON.stringify(seed));
  function element(id){
    if(!elements.has(id)){
      const classes=new Set(id==='#rest'?['hidden']:[]);
      elements.set(id,{innerHTML:'',textContent:'',value:'',style:{},firstElementChild:{},
        classList:{add:c=>classes.add(c),remove:c=>classes.delete(c),contains:c=>classes.has(c)},focus(){},click(){},remove(){}});
    }
    return elements.get(id);
  }
  const document={querySelector:element,addEventListener:(k,f)=>listeners[k]=f,
    createElement:()=>element('created'),body:{appendChild(){}}};
  const NativeDate=Date;
  class TestDate extends NativeDate{
    constructor(...args){super(...(args.length?args:[clock]))}
    static now(){return clock}
  }
  const context=vm.createContext({document,Date:TestDate,localStorage:{getItem:k=>store.get(k)??null,removeItem:k=>store.delete(k),setItem:(k,v)=>{if(options.failWrite)throw Error('quota');store.set(k,v)}},
    navigator:options.navigator||{},window:{scrollTo(){},confirm:()=>options.confirm!==false,addEventListener:(k,f)=>windowListeners[k]=f},
    setTimeout:(f,ms)=>schedule(f,ms,false),clearTimeout:id=>timers.delete(id),
    setInterval:(f,ms)=>schedule(f,ms,true),clearInterval:id=>timers.delete(id),console,Blob,URL:{createObjectURL:b=>{downloads.push(b);return 'blob:test'},revokeObjectURL(){}},File});
  for(const file of ['poses.js','app.js'])vm.runInContext(fs.readFileSync(path.join(root,file),'utf8'),context,{filename:file});
  const click=(act,data={})=>listeners.click({target:{closest:()=>({dataset:{act,...data}})}});
  const db=()=>JSON.parse(store.get('marah-tracker-v1'));
  return {element,click,db,store,downloads,windowListeners,advance,change:t=>listeners.change({target:t})};
}
test('all tabs render with the companion slot at the top and old records migrate',()=>{
  const a=boot({days:{'2025-01-01':{water:250,sets:{},meals:[]}},weeks:{},trig:['حليب'],goal:2000,start:'2025-01-01'});
  for(const tab of ['today','food','week','tips']){a.click('tab',{t:tab});assert.ok(a.element('#app').innerHTML.length>100);assert.ok(a.element('#app').innerHTML.startsWith('<div class="companion-anchor"'))}
  assert.equal(a.db().days['2025-01-01'].water,250);
  a.click('water',{n:'250'});
  assert.equal(a.db().profile.height,160);
});
test('finishing every scheduled set immediately starts the streak',()=>{
  const a=boot(null,{now:'2025-01-04T12:00:00'});
  for(let i=0;i<6;i++)for(let k=1;k<=(i===0?1:2);k++)
    a.click('set',{id:'6-'+i,k:String(k),single:i===0?'1':'0'});
  assert.equal(a.db().days['2025-01-04'].sets['6-5'],2);
  assert.match(a.element('#app').innerHTML,/> 1 أيام التزام/);
});
test('water undo and settings persist',()=>{
  const a=boot();a.click('water',{n:'500'});
  assert.equal(Object.values(a.db().days)[0].water,500);
  a.click('undoWater');assert.equal(Object.values(a.db().days)[0].water,0);
  a.click('undo');assert.equal(Object.values(a.db().days)[0].water,500);
  a.change({dataset:{profile:'height'},value:'172',checkValidity:()=>true});
  a.change({dataset:{change:'timer'},checked:false});
  assert.equal(a.db().profile.height,172);assert.equal(a.db().profile.restTimer,false);
});
test('food logging and recent food work',()=>{
  const a=boot();a.click('tab',{t:'food'});
  a.element('#mt').value='شوفان';a.element('#mk').value='فطور';a.element('#ms').value='bloat';
  a.click('addMeal');a.click('recent',{i:'0'});
  const day=Object.values(a.db().days)[0];assert.equal(day.meals.length,2);
  assert.match(a.element('#app').innerHTML,/أعراض الأسبوع/);
  a.click('delMeal',{i:'0'});assert.equal(Object.values(a.db().days)[0].meals.length,1);
});
test('daily yoga state persists per date and appears in the full backup',async()=>{
  const a=boot(null,{now:'2025-01-04T12:00:00'});
  assert.match(a.element('#app').innerHTML,/data-act="yoga" data-v="1"/);
  a.click('yoga',{v:'1'});
  assert.equal(a.db().days['2025-01-04'].yoga,true);
  a.click('goDay',{d:'2025-01-05'});a.click('yoga',{v:'0'});
  assert.equal(a.db().days['2025-01-05'].yoga,false);
  a.click('goDay',{d:'2025-01-04'});
  assert.match(a.element('#app').innerHTML,/type="checkbox" data-act="yoga"[^>]*checked/);
  assert.doesNotMatch(a.element('#app').innerHTML,/حركة بسيطة لليوم|تمدد وتنفس هادئ/);
  a.click('export');
  const data=JSON.parse(await a.downloads[0].text());
  assert.equal(data.report.السجل_اليومي.find(d=>d.التاريخ==='2025-01-04').اليوغا,'تم');
});
test('every planned exercise has two illustrations',()=>{
  const app=fs.readFileSync(path.join(root,'app.js'),'utf8');
  const names=[...app.matchAll(/\{n:'([^']+)'/g)].map(m=>m[1]);
  const ctx=vm.createContext({});vm.runInContext(fs.readFileSync(path.join(root,'poses.js'),'utf8'),ctx);
  for(const name of [...names,'Warm-up','تنفس بطني هادئ']){
    ctx.name=name;const html=vm.runInContext('poseHtml(name)',ctx);
    assert.equal((html.match(/<figure>/g)||[]).length,2,name);
  }
});
test('third set starts after approval and preserves earlier sessions',()=>{
  const a=boot({start:'2025-01-04',days:{
    '2025-01-11':{sets:{},meals:[],ratings:{'Bodyweight Squat':'easy'}},
    '2025-01-14':{sets:{},meals:[],ratings:{'Bodyweight Squat':'easy'}}
  },weeks:{},trig:[]});
  a.click('goDay',{d:'2025-01-18'});
  a.click('advance',{i:'1'});
  assert.equal(a.db().advanced['Bodyweight Squat'][0].from,'2025-01-19');
  a.click('goDay',{d:'2025-01-18'});
  assert.doesNotMatch(a.element('#app').innerHTML,/data-id="6-1" data-k="3"/);
  a.click('goDay',{d:'2025-01-25'});
  assert.match(a.element('#app').innerHTML,/data-id="6-1" data-k="3"/);
});
test('streak includes scheduled rest and explicit recovery, with today grace',()=>{
  const saturday={sets:{'6-0':1,'6-1':2,'6-2':2,'6-3':2,'6-4':2,'6-5':2}};
  const sunday={sets:{'0-0':1,'0-1':1}};
  const a=boot({start:'2025-01-04',days:{'2025-01-04':saturday,'2025-01-05':sunday}},
    {now:'2025-01-07T12:00:00'});
  assert.match(a.element('#app').innerHTML,/> 3 أيام التزام/);
  a.click('recovery');
  assert.match(a.element('#app').innerHTML,/> 4 أيام التزام/);
  a.click('recovery');
  assert.match(a.element('#app').innerHTML,/> 3 أيام التزام/);
  const gap=boot({start:'2025-01-04',days:{'2025-01-04':saturday}}, {now:'2025-01-07T12:00:00'});
  assert.match(gap.element('#app').innerHTML,/> 0 أيام التزام/);
});
test('streak breaks after a missed workout and a completed yoga task counts today',()=>{
  const saturday={sets:{'6-0':1,'6-1':2,'6-2':2,'6-3':2,'6-4':2,'6-5':2}};
  const a=boot({start:'2025-01-04',days:{'2025-01-04':saturday}},
    {now:'2025-01-07T12:00:00'});
  assert.match(a.element('#app').innerHTML,/> 0 أيام التزام/);
  const yoga=boot({start:'2025-01-04',days:{'2025-01-07':{yoga:true}}},{now:'2025-01-07T12:00:00'});
  assert.match(yoga.element('#app').innerHTML,/> 1 أيام التزام/);
  const b=boot({start:'2025-01-04',days:{'2025-01-04':saturday,'2025-01-05':{sets:{'0-0':1,'0-1':1}},
    '2025-01-06':{recovery:true}}},{now:'2025-01-07T12:00:00'});
  assert.match(b.element('#app').innerHTML,/> 3 أيام التزام/);
  const yogaBeforeRest=boot({start:'2025-01-04',days:{'2025-01-05':{yoga:true}}},{now:'2025-01-06T12:00:00'});
  assert.match(yogaBeforeRest.element('#app').innerHTML,/> 2 أيام التزام/);
});
test('unreadable storage is never overwritten on edits',()=>{
  const key='marah-tracker-v1',a=boot(null,{entries:[[key,'broken json']]});
  a.click('water',{n:'250'});
  assert.equal(a.store.get(key),'broken json');
  assert.match(a.element('#storage-message').textContent,/قراءة/);
});
test('previous backup is recovered and original archived before saving',()=>{
  const key='marah-tracker-v1',previous=JSON.stringify({days:{'2025-01-01':{water:500,sets:{}}}});
  const a=boot(null,{entries:[[key,'broken'],[key+'-previous',previous]]});
  a.click('water',{n:'250'});
  assert.equal(a.store.get(key+'-recovery'),'broken');
  assert.equal(a.db().days['2025-01-01'].water,500);
});
test('a stale tab cannot overwrite newer data',()=>{
  const a=boot(),key='marah-tracker-v1',newer=JSON.stringify({days:{},goal:3000});
  a.store.set(key,newer);a.click('water',{n:'250'});
  assert.equal(a.store.get(key),newer);
  a.windowListeners.storage({key});
  a.click('reloadStore');
  assert.equal(a.db().goal,3000);
});
test('download includes readable report and restorable data',async()=>{
  const a=boot();a.click('water',{n:'500'});a.click('export');
  const data=JSON.parse(await a.downloads[0].text());
  assert.equal(data.report.القياسات.الطول_سم,160);
  assert.equal(data.report.الجدول_الأسبوعي.length,7);
  assert.equal(data.report.السجل_اليومي[0].الماء_مل,500);
  assert.ok(data.days);
});
test('readable download opens as a formatted Arabic report, separate from restorable JSON',async()=>{
  const a=boot({start:'2025-01-04',profile:{height:165,initialWeight:72,targetWeight:65,age:30},
    days:{'2025-01-04':{sets:{},water:500,status:'ok',yoga:true,meals:[{t:'شوفان',k:'فطور',s:'none',time:'08:30'}]}},weeks:{},trig:['حليب']},
    {now:'2025-01-04T12:00:00'});
  a.click('exportReadable');
  const html=await a.downloads[0].text();
  assert.match(html,/<html lang="ar" dir="rtl">/);
  assert.match(html,/تقرير برنامج التمارين/);
  assert.match(html,/165 سم/);
  assert.match(html,/شوفان/);
  assert.match(html,/الجدول الأسبوعي/);
  assert.doesNotMatch(html,/"days"\s*:/);
});
test('reset requires confirmation and clears only app data',()=>{
  const key='marah-tracker-v1',a=boot(null,{confirm:false});
  a.click('water',{n:'250'});a.click('resetAll');assert.equal(Object.values(a.db().days)[0].water,250);
  const b=boot({days:{'2025-01-01':{water:500}}});
  b.store.set(key+'-previous','old');b.store.set(key+'-recovery','old');b.store.set('other','keep');
  b.click('resetAll');
  assert.deepEqual(b.db().days,{});assert.equal(b.store.has(key+'-previous'),false);
  assert.equal(b.store.has(key+'-recovery'),false);assert.equal(b.store.get('other'),'keep');
  b.click('undo');assert.deepEqual(b.db().days,{});
});
test('exercise explanations include a direct tutorial link',()=>{
  const a=boot();a.click('goDay',{d:'2025-01-04'});
  assert.match(a.element('#app').innerHTML,/youtube\.com\/watch\?v=Ul2idJKmpAc/);
});
test('rest countdown extends, skips and keeps the completed set',()=>{
  const a=boot(null,{now:'2025-01-04T12:00:00'});
  a.click('set',{id:'6-1',k:'1',single:'0'});
  assert.equal(a.element('#rest-clock').textContent,'1:00');
  assert.equal(a.element('#rest').classList.contains('hidden'),false);
  a.advance(10000);assert.equal(a.element('#rest-clock').textContent,'0:50');
  a.click('restAdd');assert.equal(a.element('#rest-clock').textContent,'1:05');
  a.click('restStop');a.advance(70000);
  assert.equal(a.element('#rest').classList.contains('hidden'),true);
  assert.equal(a.db().days['2025-01-04'].sets['6-1'],1);
  a.click('undo');assert.equal(a.db().days['2025-01-04'],undefined);
});
test('rest undo only reverses its set and preserves later water entries',()=>{
  const a=boot(null,{now:'2025-01-04T12:00:00'});
  a.click('set',{id:'6-1',k:'1',single:'0'});
  a.click('water',{n:'250'});a.click('restUndo');
  const day=a.db().days['2025-01-04'];
  assert.equal(day.sets['6-1'],0);assert.equal(day.water,250);
  assert.equal(a.element('#rest').classList.contains('hidden'),true);
});
test('countdown closes after expiry and cancelling a set stops it',()=>{
  const a=boot(null,{now:'2025-01-04T12:00:00'});
  a.click('set',{id:'6-1',k:'1',single:'0'});
  a.advance(60000);assert.match(a.element('#rest').innerHTML,/خلصت الراحة/);
  a.advance(4000);assert.equal(a.element('#rest').classList.contains('hidden'),true);
  a.click('set',{id:'6-1',k:'2',single:'0'});
  a.click('set',{id:'6-1',k:'2',single:'0'});
  assert.equal(a.element('#rest').classList.contains('hidden'),true);
  assert.equal(a.db().days['2025-01-04'].sets['6-1'],1);
});
test('no rest timer after the final set or when disabled',()=>{
  const a=boot({start:'2025-01-04',days:{'2025-01-04':{sets:{'6-0':1,'6-1':2,'6-2':2,'6-3':2,'6-4':2,'6-5':1}}}},
    {now:'2025-01-04T12:00:00'});
  a.click('set',{id:'6-5',k:'2',single:'0'});
  assert.equal(a.element('#rest').classList.contains('hidden'),true);
  a.change({dataset:{change:'timer'},checked:false});
  a.click('set',{id:'6-1',k:'1',single:'0'});
  a.click('set',{id:'6-1',k:'1',single:'0'});
  assert.equal(a.element('#rest').classList.contains('hidden'),true);
});
