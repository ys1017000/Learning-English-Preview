/* node learning-course-test.cjs — stable IDs, curriculum volumes, review scheduling,
   alternate scenes, resume, existing storage isolation and render event smoke tests. */
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const mem={english_app_store:'existing',english_app_course_steps_v1:'{"u01":{"1":"done"}}','learning-english-preview.speaking.v1':'{}'};
const storage={getItem:key=>mem[key]??null,setItem:(key,v)=>mem[key]=v};
const ctx=vm.createContext({window:{},localStorage:storage,Date,Math,console});
for(const f of ['learning-course-data.js','learning-course-engine.js'])vm.runInContext(fs.readFileSync(__dirname+'/'+f,'utf8'),ctx,{filename:f});
const D=ctx.window.LEARNING_COURSE_DATA,L=ctx.window.LEARNING_COURSE;
assert.equal(D.targets.length,12);assert.equal(D.nuances.length,24);
const examples=D.targets.flatMap(t=>t.examples);
assert.equal(examples.length,60);assert.equal(new Set(examples.map(x=>x.id)).size,60);
assert.equal(new Set(examples.map(x=>x.en)).size,60);
for(const t of D.targets){
 assert(t.en&&t.ja&&t.note);assert.equal(t.examples.length,5);
 assert.equal(new Set(t.examples.map(q=>q.scene)).size,5);
 assert.equal(D.nuances.filter(x=>x.target===t.id).length,2);
 for(const q of t.examples)assert(q.en&&q.ja&&q.audio&&q.audioJa&&q.more&&q.moreJa);
}
for(const x of D.nuances)assert(x.en&&x.ja&&x.alt&&x.altJa&&x.note&&x.goal&&x.scene&&x.en!==x.alt);
let state=L.empty(),day=L.today(),n=0;const rng=()=>((++n*0.61803398875)%1);
let learned=0,total=0;
for(const mode of ['expression','speaking']){
 for(const [stage] of L.stages[mode]){
  let s=L.session(mode,stage,state,true,rng,day);
  const count=stage==='fast'?24:12;
  assert.equal(s.items.length,count);assert.equal(new Set(s.items.map(x=>x.target)).size,12);
  if(stage==='check'){
   assert.equal(s.items.filter(x=>x.kind==='listen').length,4);
   assert.equal(s.items.filter(x=>x.kind==='build').length,4);
   assert.equal(s.items.filter(x=>x.kind==='react').length,4);
   assert(s.items.every(x=>x.slot===4),'reserved test example must be a different scene');
  }else if(stage!=='nuance')assert(s.items.every(x=>x.slot!==4));
  if(stage==='fast'){
   for(const t of D.targets){const a=s.items.filter(x=>x.target===t.id);assert.equal(a.length,2);assert.notEqual(a[0].slot,a[1].slot);}
   assert.notEqual(s.items[11].target,s.items[12].target);
  }
  const first=s.items[0].target;
  for(let i=0;i<count;i++){
   assert(L.commit(state,mode,stage,s,stage==='learn'||i%3!==0,day));
   if(i===0&&!s.complete){const reloaded=L.load();const resumed=L.session(mode,stage,reloaded,false,rng,day);assert.equal(resumed.pos,1);assert.equal(resumed.items[0].target,first);}
  }
  assert(s.complete);assert.equal(s.results.length,count);assert(!L.commit(state,mode,stage,s,true,day));total+=count;if(stage==='learn')learned+=count;
  const previous=s.items, fresh=L.plan(mode,stage,state,rng,day);
  assert.notEqual(previous[0].target,fresh[0].target);
  if(stage!=='fast'&&stage!=='check')for(const x of fresh)assert.notEqual(x.slot,previous.find(z=>z.target===x.target).slot,mode+':'+stage+' '+x.target);
 }
}
assert.equal(total,132);assert.equal(learned,12);
assert.equal(L.summary(state).targets,12);assert.equal(L.summary(state).due,0);
assert.equal(L.summary(state).attempts,120);
assert.equal(mem.english_app_store,'existing');assert.equal(mem.english_app_course_steps_v1,'{"u01":{"1":"done"}}');assert.equal(mem['learning-english-preview.speaking.v1'],'{}');
assert(!JSON.stringify(state).includes('I made'));
const fresh=L.empty(),item={target:'make-person',kind:'fast',slot:0};
L.record(fresh,item,true,day);assert.equal(fresh.records['make-person:fast'].due,day+1);
L.record(fresh,{...item,slot:1},true,day);assert.equal(fresh.records['make-person:fast'].due,day+1);
L.record(fresh,{...item,slot:1},true,day+1);assert.equal(fresh.records['make-person:fast'].due,day+4);
L.record(fresh,{...item,slot:2},false,day+2);assert.equal(fresh.records['make-person:fast'].due,day+3);
const due=L.plan('review','due',fresh,rng,day+3);assert.equal(due.length,1);assert.notEqual(due[0].slot,2);assert.notEqual(due[0].slot,4);
L.record(fresh,{...item,slot:3},true,day+3);assert.equal(fresh.records['make-person:fast'].due,day+6);
const missed={results:[{...item,ok:false},{target:'send',kind:'react',slot:1,ok:true}]};
const ret=L.retry(fresh,'speaking','fast',missed,rng);assert.equal(ret.items.length,1);assert.notEqual(ret.items[0].slot,0);
mem[L.key]='{broken';assert.equal(L.load(),null);assert(!L.save(L.empty()));assert.equal(mem[L.key],'{broken');delete mem[L.key];L.load();
// Minimal UI simulation, no access to the user's browser/session.
const script=fs.readFileSync(__dirname+'/learning-course.html','utf8').match(/<script>\s*([\s\S]*?)<\/script>/)[1];
function view(query){
 const elements=new Map();let lastSpoken='';
 const el=id=>{if(!elements.has(id))elements.set(id,{innerHTML:'',hidden:false,events:{},value:'',addEventListener(k,f){this.events[k]=f;}});return elements.get(id);};
 const w=ctx.window;w.COURSE_VOICE={controls:(id)=>'<button data-act="mic">マイク</button><textarea id="'+id+'"></textarea>',cancel(){},toggle(){}};w.SPEAKING_REVIEW={mount(){}};w.scrollTo=()=>{};w.addEventListener=()=>{};
 const env=vm.createContext({window:w,document:{getElementById:el},EA:{esc:x=>String(x).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;'),speak:t=>lastSpoken=t,updateStreakBadge(){}},location:{search:query},URLSearchParams,Date,Math,setInterval:()=>1,clearInterval:()=>{}});
 vm.runInContext(script,env);
 const screen=el('lcScreen'),act=(a,other={})=>screen.events.click({target:{closest:()=>({dataset:{act:a,...other}})}});
 return {screen,act,el,spoken:()=>lastSpoken};
}
let ui=view('?mode=expression');assert(ui.screen.innerHTML.includes('表現力コース')&&ui.screen.innerHTML.includes('12表現'));
ui=view('?mode=expression&stage=learn');for(let i=0;i<12;i++)ui.act('learned');
assert(ui.screen.innerHTML.includes('練習完了')&&ui.screen.innerHTML.includes('次へ：声に出して思い出す'));
let ui2=view('?mode=speaking&stage=nuance');assert(!ui2.screen.innerHTML.includes('別の意図なら'));
for(let i=0;i<12;i++){
 ui2.act('reveal');assert(ui2.screen.innerHTML.includes('回答例')&&ui2.screen.innerHTML.includes('別の意図なら'));
 if(i===0)ui2.act('weak');else ui2.act('ok');
 if(i<11)ui2.act('next');
}
assert(ui2.screen.innerHTML.includes('練習完了')&&ui2.screen.innerHTML.includes('回答例')&&ui2.screen.innerHTML.includes('苦手だけ別場面で再挑戦（1問）'));
const before=JSON.stringify(mem);ui2.act('ok');assert.equal(JSON.stringify(mem),before);
ui2.act('retry');assert(ui2.screen.innerHTML.includes('1 / 1'));
ui2.act('reveal');ui2.act('ok');assert(ui2.screen.innerHTML.includes('練習完了'));
let listening=view('?mode=expression&stage=listen');const planned=L.load().sessions['expression:listen'].items[0],q=L.example(planned);
assert(!listening.screen.innerHTML.includes(q.en));
listening.act('transcript');assert(listening.screen.innerHTML.includes(q.ja));listening.act('skip');assert(listening.screen.innerHTML.includes('聞き取れなかった'));
let build=view('?mode=expression&stage=build');const bq=L.example(L.load().sessions['expression:build'].items[0]);
for(let i=0;i<bq.en.split(' ').length;i++)build.act('',{chip:String(i)});
build.act('check');assert(build.screen.innerHTML.includes('正解'));build.act('next');
assert(L.load().sessions['expression:build'].pos===1);
console.log('New course: 12 expressions, 60 bilingual scenes, 24 nuance tasks, 132 planned learning opportunities; first-check reserve, fresh scenes, shared review, resume, duplicate guard, storage corruption, final controls and UI smoke tests OK');
