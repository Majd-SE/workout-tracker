const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');

test('Mochi uses the supplied poses and follows context on every page',()=>{
  const handlers={},message={textContent:''},
    panel={hidden:true,dataset:{},classList:{add(){},remove(){}},offsetWidth:1},
    art={innerHTML:'',attributes:{},setAttribute(k,v){this.attributes[k]=v},addEventListener(k,f){handlers.art=f}},
    slot={appendChild(p){this.child=p}},
    elements={'companion':panel,'companion-message':message,'companion-art':art,
      'companion-slot':slot,'companion-talk':{addEventListener:(k,f)=>handlers.talk=f}},
    poses={welcome:{width:100,height:100,label:'Mochi welcomes you',path:'M0 0Z',offsetX:-1,offsetY:-2},
      exercise:{width:100,height:100,label:'Mochi exercises',path:'M0 0Z',offsetX:-1,offsetY:-2},
      heart:{width:100,height:100,label:'Mochi cheers you on',path:'M0 0Z',offsetX:-1,offsetY:-2},
      yoga:{width:100,height:100,label:'Mochi meditates',path:'M0 0Z',offsetX:-1,offsetY:-2},
      thinking:{width:100,height:100,label:'Mochi thinks',path:'M0 0Z',offsetX:-1,offsetY:-2},
      unwell:{width:100,height:100,label:'Mochi shows concern',path:'M0 0Z',offsetX:-1,offsetY:-2}};
  const context=vm.createContext({window:{MOCHI_POSES:poses,matchMedia:()=>({matches:true})},
    document:{getElementById:id=>elements[id]},Date,setTimeout:()=>1,clearTimeout(){}});
  vm.runInContext(fs.readFileSync(path.join(__dirname,'..','companion.js'),'utf8'),context);
  const mochi=context.window.MochiCompanion;
  mochi.context({tab:'today',mode:'exercise'});
  assert.equal(panel.hidden,false);assert.equal(slot.child,panel);
  assert.match(art.innerHTML,/Mochi exercises/);assert.equal(panel.dataset.mood,'exercise');
  mochi.context({tab:'today',mode:'rest',yoga:true});
  assert.match(art.innerHTML,/Mochi meditates/);assert.equal(panel.dataset.mood,'yogaDone');
  mochi.context({tab:'today',mode:'pain'});
  assert.match(art.innerHTML,/Mochi shows concern/);
  mochi.context({tab:'food',mode:'food'});
  assert.equal(panel.hidden,false);assert.equal(slot.child,panel);
  assert.match(art.innerHTML,/Mochi cheers you on/);
  const previous=message.textContent;handlers.talk();
  assert.notEqual(message.textContent,previous);
  const next=message.textContent;handlers.talk();
  assert.notEqual(message.textContent,next);
  mochi.context({enabled:false,tab:'week',mode:'week'});
  assert.equal(panel.hidden,true);
});
