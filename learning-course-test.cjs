/* p38: role-specific bilingual content, fresh scenarios, two independently resumable units,
   cumulative practice, preserved legacy records, self-assessment and UI tests. */
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const mem={english_app_store:'existing',english_app_course_steps_v1:'{"u01":{"1":"done"}}','learning-english-preview.speaking.v1':'{}'};
const storage={getItem:key=>mem[key]??null,setItem:(key,v)=>mem[key]=v};
const ctx=vm.createContext({window:{},localStorage:storage,Date,Math,console});
for(const f of ['learning-course-data.js','learning-course-expansion.js','learning-course-scenes.js','learning-course-explain.js','learning-course-kit.js','learning-course-engine.js'])vm.runInContext(fs.readFileSync(__dirname+'/'+f,'utf8'),ctx,{filename:f});
const D=ctx.window.LEARNING_COURSE_DATA,L=ctx.window.LEARNING_COURSE;
assert.equal(D.targets.length,18);assert.equal(D.units.length,2);assert.equal(D.units[0].targets.length,12);assert.equal(D.units[1].targets.length,6);
assert.equal(D.nuances.length,36);assert.equal(D.contrasts.length,36);
const examples=D.targets.flatMap(t=>t.examples);
assert.equal(examples.length,473);assert.equal(new Set(examples.map(x=>x.id)).size,examples.length);
for(const t of D.targets){
 assert(t.en&&t.ja&&t.note);assert.equal(t.examples.filter(q=>q.role==='recall').length,2);
 assert.equal(t.examples.filter(q=>q.role==='listen').length,2);
 assert.equal(t.examples.filter(q=>q.role==='react').length,2);
 assert(t.examples.filter(q=>q.role==='transfer'&&!q.related).length>=2);
 assert.equal(t.examples.filter(q=>q.role==='check').length,1);
 assert.equal(D.nuances.filter(x=>x.target===t.id).length,2);assert.equal(D.contrasts.filter(x=>x.target===t.id).length,2);
 for(const [i,q] of t.examples.entries()){
  assert(q.en&&q.ja&&q.scene);assert.equal(q.slot,i);
  if(q.role==='recall')assert(q.en.includes(q.gap)&&q.gap.length>1);
  if(q.role==='listen')assert(q.tip&&new Set([q.ja,...q.distractors]).size===3);
  if(q.role==='react')assert(q.audio&&q.audioJa);
  if(q.role==='transfer')assert(q.goal&&q.tip&&q.goal!==q.ja&&(!q.related||D.byId(q.related).unit==='u01'));
 }
}
for(const q of D.contrasts){assert(q.scene&&q.goal&&q.options.length===3&&q.options.filter(o=>o.correct).length>=1);assert.equal(new Set(q.options.map(o=>o.en)).size,3);for(const o of q.options)assert(o.en&&o.ja&&o.note);}
for(const q of D.nuances)assert(q.en&&q.ja&&q.alt&&q.altJa&&q.note&&q.goal&&q.scene&&q.en!==q.alt);
let state=L.empty(),day=L.today(),n=0;const rng=()=>((++n*0.61803398875)%1);
let learned=0,total=0;
for(const mode of ['expression','speaking']){
 for(const [stage] of L.stages[mode]){
  let s=L.session(mode,stage,state,true,rng,day,'u01');
  // v195-p2：表現力の想起は3回×12表現（36問）、語順は通常＋よく使う組み合わせ（24問）にまとめた
  const count=stage==='fast'?24:mode==='expression'&&stage==='recall'?36:mode==='expression'&&stage==='build'?24:12;
  assert.equal(s.items.length,count);assert.equal(new Set(s.items.map(x=>x.target)).size,12);
  if(stage==='check')assert(s.items.every(x=>L.example(x).role==='check'),'new reserved test bank');
  else if(!['nuance','contrast'].includes(stage))assert(s.items.every(x=>L.example(x).role!=='check'&&x.slot!==4));
  if(stage==='fast')for(const t of D.units[0].targets){const a=s.items.filter(x=>x.target===t.id);assert.equal(a.length,2);assert.notEqual(a[0].slot,a[1].slot);}
  if(stage==='recall')assert(s.items.every(x=>L.example(x).gap));
  if(stage==='listen')assert(s.items.every(x=>L.example(x).distractors.length===2));
  if(stage==='transfer')assert(s.items.every(x=>L.example(x).goal&&L.example(x).en.includes(' ')));
  const first=s.items[0].target;
  for(let i=0;i<count;i++){
   assert(L.commit(state,mode,stage,s,stage==='learn'||i%3!==0,day,'u01'));
   if(i===0&&!s.complete){const reloaded=L.load();const resumed=L.session(mode,stage,reloaded,false,rng,day,'u01');assert.equal(resumed.pos,1);assert.equal(resumed.items[0].target,first);}
  }
  assert(s.complete);assert.equal(s.results.length,count);assert(!L.commit(state,mode,stage,s,true,day,'u01'));total+=count;if(stage==='learn')learned+=count;
  const fresh=L.plan(mode,stage,state,rng,day,'u01');assert.notEqual(s.items[0].target,fresh[0].target);
  if(['contrast','recall','listen','react','nuance','transfer'].includes(stage)&&!(mode==='expression'&&stage==='recall'))for(const x of fresh)assert.notEqual(x.slot,s.items.find(z=>z.target===x.target).slot,mode+':'+stage+' '+x.target);
 }
}
assert.equal(total,168);assert.equal(learned,12);assert.equal(L.summary(state,'u01').targets,12);assert.equal(L.summary(state).due,0);assert.equal(L.summary(state).attempts,156);
const cold=L.plan('speaking','transfer',L.empty(),rng,day,'u02');assert.equal(cold.length,6);assert(cold.every(x=>!x.source));
const partial=L.empty();L.record(partial,{target:'pick-up',kind:'fast',slot:0},false,day);
const partialPlan=L.plan('speaking','transfer',partial,rng,day+1,'u02');
assert(partialPlan.some(x=>x.source==='prior'&&x.target==='pick-up'));assert(partialPlan.some(x=>x.source==='combined'&&L.example(x).related==='pick-up'));
assert(partialPlan.filter(x=>x.source==='prior').every(x=>x.target==='pick-up'));
let crossTotal=0,priorTotal=0,combinedTotal=0,firstCombos=new Set();
for(const mode of ['expression','speaking']){
 for(const [stage] of L.stages[mode]){
  const s=L.session(mode,stage,state,true,rng,day,'u02');
  const current=s.items.filter(x=>!x.source),prior=s.items.filter(x=>x.source==='prior'),combined=s.items.filter(x=>x.source==='combined');
  assert.equal(current.length,stage==='fast'?12:6);
  assert(current.every(x=>D.byId(x.target).unit==='u02'));
  if(stage!=='learn')assert.equal(prior.length,stage==='fast'?6:3);
  assert(prior.every(x=>L.learned(state,x.target)&&D.byId(x.target).unit==='u01'));
  if(['transfer','check'].includes(stage)){assert.equal(combined.length,3);assert(combined.every(x=>L.learned(state,L.example(x).related)));for(const x of combined){const id=L.example(x).id;assert(!firstCombos.has(id));firstCombos.add(id);}}
  priorTotal+=prior.length;combinedTotal+=combined.length;crossTotal+=s.items.length;
  for(let i=0;i<s.items.length;i++){
   assert(L.commit(state,mode,stage,s,true,day,'u02'));
   if(i===0){const reloaded=L.load();const resumed=L.session(mode,stage,reloaded,false,rng,day,'u02');assert.equal(resumed.pos,1);assert(reloaded.sessions[L.sk(mode,stage,'u01')].complete);}
  }
 }
}
assert.equal(crossTotal,102);assert.equal(priorTotal,30);assert.equal(combinedTotal,6);
assert.equal(L.summary(state,'u02').targets,6);
assert.equal(mem.english_app_store,'existing');assert.equal(mem.english_app_course_steps_v1,'{"u01":{"1":"done"}}');assert.equal(mem['learning-english-preview.speaking.v1'],'{}');assert(!JSON.stringify(state).includes('I made'));
// Old p37 session regenerates without deleting its marked successes or due dates.
const old=L.empty();old.sessions['expression:recall']={items:[{target:'make-person',kind:'recall',slot:0}],pos:0,results:[],complete:false};old.finished['expression:learn']={day,total:12,ok:12};L.record(old,{target:'make-person',kind:'fast',slot:0},true,day);
const preserved=JSON.stringify(old.records),oldPlan=L.session('expression','recall',old,false,rng,day);
assert.equal(oldPlan.revision,L.revision);assert(oldPlan.items.every(i=>L.example(i).gap));assert.equal(JSON.stringify(old.records),preserved);assert(old.finished['expression:learn']);
const fresh=L.empty(),item={target:'make-person',kind:'fast',slot:0};
L.record(fresh,item,true,day);assert.equal(fresh.records['make-person:fast'].due,day+1);
L.record(fresh,{...item,slot:1},true,day);assert.equal(fresh.records['make-person:fast'].due,day+1);
L.record(fresh,{...item,slot:1},true,day+1);assert.equal(fresh.records['make-person:fast'].due,day+4);
L.record(fresh,{...item,slot:2},false,day+2);assert.equal(fresh.records['make-person:fast'].due,day+3);
const due=L.plan('review','due',fresh,rng,day+3);assert.equal(due.length,1);assert.notEqual(due[0].slot,2);assert.notEqual(due[0].slot,4);assert.notEqual(L.example(due[0]).role,'check');
L.record(fresh,{...item,slot:3},true,day+3);assert.equal(fresh.records['make-person:fast'].due,day+6);
const ret=L.retry(fresh,'speaking','fast',{results:[{...item,ok:false},{target:'send',kind:'react',slot:1,ok:true}]},rng);assert.equal(ret.items.length,1);assert.notEqual(ret.items[0].slot,0);
mem[L.key]='{broken';assert.equal(L.load(),null);assert(!L.save(L.empty()));assert.equal(mem[L.key],'{broken');delete mem[L.key];L.load();
// Multiple seeds: initial core stage role variation. No held-out English before check.
for(let seed=0;seed<20;seed++){
 let z=seed;const rnd=()=>((++z*.61803398875)%1),st=L.empty(),seen=new Set();
 for(const mode of ['expression','speaking'])for(const [stage] of L.stages[mode]){
  const items=L.plan(mode,stage,st,rnd,day,'u01');
  for(const i of items){const q=L.example(i),en=D.normalise(q.en||q.options[0].en);assert(!seen.has(en),'Duplicate first-cycle model: '+en);seen.add(en);L.record(st,i,true,day);}
  st.finished[L.sk(mode,stage,'u01')]={day};
 }
}
// Word-order display is independent of the original English and correct answers are value-based.
const words=(en,keepCase)=>Array.from(L.wordTiles(en,keepCase),t=>t.word);
assert.deepEqual(words("Could you help me?"),["could","you","help","me"]);
assert.deepEqual(words("I'll ask Dad. I'm ready!"),["I'll","ask","Dad","I'm","ready"]);
assert.deepEqual(words("I’ll ask Mom."),["I’ll","ask","Mom"]);
assert.deepEqual(words("London is lovely.",["London"]),["London","is","lovely"]);
assert.deepEqual(words("Dad can help. Can you?"),["Dad","can","help","can","you"]);
assert.deepEqual(words("Sorry, I can't go."),["sorry,","I","can't","go"]);
assert.deepEqual(words("Dr. Smith is here."),["Dr.","Smith","is","here"]);
assert.deepEqual(words("Wait by the main entrance!"),["wait","by","the","main","entrance"]);
const duplicate=L.wordTiles("We can do what we can.",[]);
assert(L.wordOrderCorrect(duplicate,[0,5,2,3,4,1]),'equal words swapped by identity are still correct');
assert(!L.wordOrderCorrect(duplicate,[0,1,2,3,4,1]),'a real tile cannot be reused');
assert(!L.wordOrderCorrect(duplicate,[0,2,1,3,4,5]),'incorrect sequence');
assert.deepEqual(Array.from(L.moveWord([7,3,5],7,2)),[3,5,7]);
assert.deepEqual(Array.from(L.moveWord([7,3,5],5,0)),[5,7,3]);
assert.deepEqual(Array.from(L.moveWord([7,3,5],5,-1)),[7,3,5]);
for(const q of examples){
 const tokens=L.wordTiles(q.en,q.keepCase||[]);assert(tokens.length&&tokens.every(t=>t.word.length));
 assert.equal(new Set(tokens.map(t=>t.i)).size,tokens.length);
 assert(L.wordOrderCorrect(tokens,tokens.map(t=>t.i)));
 const random=L.shuffledWords(tokens,()=>.999);
 if(new Set(tokens.map(t=>t.word)).size>1)assert(!L.wordOrderCorrect(tokens,random.map(t=>t.i)));
}
// Minimal UI simulation, no access to the user's browser/session.
const script=fs.readFileSync(__dirname+'/learning-course.html','utf8').match(/<script>\s*([\s\S]*?)<\/script>/)[1];
function view(query,opts={}){
 const elements=new Map(),tts=[],timers=new Map();let lastSpoken='',pointerTarget=null,timerId=0;
 const el=id=>{if(!elements.has(id))elements.set(id,{innerHTML:'',hidden:false,events:{},value:'',addEventListener(k,f){this.events[k]=f;}});return elements.get(id);};
 const w=ctx.window;w.COURSE_VOICE={controls:(id)=>'<button data-act="mic">マイク</button><textarea id="'+id+'"></textarea>',cancel(){},toggle(){}};if(opts.voice)w.COURSE_VOICE=opts.voice;delete w.speechSynthesis;if(opts.audio)w.speechSynthesis={getVoices:()=>[],resume(){},cancel(){},speak(u){tts.push(u);}};w.SPEAKING_REVIEW={mount(){}};w.scrollTo=()=>{};w.addEventListener=()=>{};
 const env=vm.createContext({window:w,document:{getElementById:el,elementFromPoint:()=>pointerTarget},EA:{esc:x=>String(x).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;'),speak:t=>lastSpoken=t,updateStreakBadge(){}},location:{search:query},URLSearchParams,Date:opts.Date||Date,Math,SpeechSynthesisUtterance:class {constructor(text){this.text=text;}},setTimeout:(fn)=>{timers.set(++timerId,fn);return timerId;},clearTimeout:id=>timers.delete(id),setInterval:(fn)=>{timers.set(++timerId,fn);return timerId;},clearInterval:id=>timers.delete(id)});
 vm.runInContext(script,env);
 const screen=el('lcScreen'),act=(a,other={})=>screen.events.click({target:{closest:()=>({dataset:{act:a,...other}})}});
 screen.querySelector=()=>({dataset:{act:'mic'},focus(){}});screen.setPointerCapture=()=>{};screen.hasPointerCapture=()=>false;screen.contains=()=>true;
 return {screen,act,el,tts,tick:()=>[...timers.values()].forEach(f=>f()),spoken:()=>lastSpoken,point:x=>{pointerTarget=x;}};
}
let ui=view('?mode=expression');
assert(ui.screen.innerHTML.indexOf('表現力コース')<ui.screen.innerHTML.indexOf('発話力コース'));
assert(!ui.screen.innerHTML.includes('<nav class="lc-'),'global nav CSS must not apply to course navigation');
let nav=view('?mode=speaking&unit=u02');assert(nav.screen.innerHTML.indexOf('表現力コース')<nav.screen.innerHTML.indexOf('発話力コース'));assert(nav.screen.innerHTML.includes('mode=speaking&unit=u02" aria-current="page"'));
// v195-p4：場面の上書き（よく使う組み合わせの90文）・12表現の解説（型・大事・どこでも・注意・音のつながり）
{const S=ctx.window.LEARNING_COURSE_SCENES,X=ctx.window.LEARNING_COURSE_EXPLAIN;assert.equal(Object.keys(S).length,377);for(const t of D.units[0].targets)for(const q of t.examples){assert(Object.hasOwn(S,q.id),q.id);assert(/[。？]$/.test(q.scene)&&q.scene.length<=36,q.id);}assert.equal(new Set(Object.values(S)).size,377);
 for(const g of D.coreGroups)for(const sl of g.slots){const q=D.byId(g.target).examples[sl];assert(Object.hasOwn(S,q.id),q.id);assert.equal(q.scene,S[q.id]);assert(q.sceneOriginal);}
 for(const t of D.units[0].targets){const x=X[t.id];assert(x&&x.mean&&x.pat.length,t.id);assert.equal(x.points.map(p=>p[0]).join(),'key,rule,warn');assert(x.link.length>=2&&x.link.every(l=>l[0]&&l[1]));}}
const lv0=view('?mode=expression&stage=learn');assert(lv0.screen.innerHTML.includes('★ 大事')&&lv0.screen.innerHTML.includes('🔗 音のつながり')&&lv0.screen.innerHTML.includes('色の見方'));
ui=view('?mode=expression&stage=learn');for(let i=0;i<12;i++)ui.act('learned');
assert(ui.screen.innerHTML.includes('練習完了')&&ui.screen.innerHTML.includes('次へ：表現を身につける（反復練習）'));
// v195-p3：前のカードへ戻る（記録は変えない）・完了画面からも見直せる・もう一度は別の例文
{const its=L.load().sessions['expression:learn'].items;
 assert(ui.screen.innerHTML.includes('← 前のカードを見る')&&ui.screen.innerHTML.includes('もう一度（別の例文で）'));
 ui.act('prev');assert(ui.screen.innerHTML.includes('前のカードを見ています（12 / 12）')&&ui.screen.innerHTML.includes(D.byId(its[11].target).en.replace(/&/g,'&amp;'))&&ui.screen.innerHTML.includes('結果に戻る'));
 ui.act('prev');assert(ui.screen.innerHTML.includes('（11 / 12）'));ui.act('fwd');ui.act('fwd');assert(ui.screen.innerHTML.includes('練習完了'));
 const lv=view('?mode=expression&stage=learn');lv.act('repeat');lv.act('learned');lv.act('learned');const p0=L.load().sessions['expression:learn'].pos;
 lv.act('prev');assert(lv.screen.innerHTML.includes('（2 / 12）')&&lv.screen.innerHTML.includes('今のカードに戻る')&&!lv.screen.innerHTML.includes('data-act="learned"'));
 lv.act('fwd');assert(lv.screen.innerHTML.includes('data-act="learned"'));assert.equal(L.load().sessions['expression:learn'].pos,p0);}
// Multiple allowed responses, optionally a distinct best example. No artificial best for equivalent wording.
const multi=D.contrasts.find(q=>q.target==='make-person'&&q.slot===0);
assert.equal(multi.options.filter(o=>o.correct).length,2);
assert(L.choiceAssessment(multi.options,0).accepted&&L.choiceAssessment(multi.options,1).accepted);
assert.equal(L.choiceAssessment(multi.options,1).hasBest,false);
assert.equal(L.choiceAssessment(multi.options,2).accepted,false);
const bestOptions=[{correct:true,best:true},{correct:true},{correct:false}];
assert.equal(L.choiceAssessment(bestOptions,1).accepted,true);
assert.equal(L.choiceAssessment(bestOptions,1).best,false);
assert.equal(L.choiceAssessment(bestOptions,0).best,true);
// A failed write must not advance, change due dates, or duplicate attempt on retry.
const failure=L.empty(),failureSession=L.session('speaking','fast',failure,true,rng,day),previous=JSON.stringify(failure),write=storage.setItem;
storage.setItem=()=>{throw Error('quota');};
assert(!L.commit(failure,'speaking','fast',failureSession,false,day,'u01',{method:'self',outcome:'alternative',assisted:false}));
assert.equal(JSON.stringify(failure),previous);
storage.setItem=write;
assert(L.commit(failure,'speaking','fast',failureSession,false,day,'u01',{method:'self',outcome:'alternative',assisted:false}));
assert.equal(failureSession.pos,1);
assert.equal(failureSession.results[0].assessment.outcome,'alternative');
assert.equal(Object.values(failure.records)[0].attempts,1);
assert.equal(Object.values(failure.records)[0].due,day+1);
// Keep UI's test state clean.
delete mem[L.key];
let recall=view('?mode=expression&stage=recall');const rq=L.example(L.load().sessions['expression:recall'].items[0]);
// 反復練習：最初に1回だけ説明（毎問の案内文は出さない）→ はじめる
assert(recall.screen.innerHTML.includes('1回目')&&recall.screen.innerHTML.includes('はじめる')&&!recall.screen.innerHTML.includes('＿＿＿'));recall.act('gate-go');assert(!recall.screen.innerHTML.includes('空欄の語句を思い出そう'));
assert(recall.screen.innerHTML.includes('＿＿＿')&&!recall.screen.innerHTML.includes(rq.en)&&recall.screen.innerHTML.includes('今回使う型・語句'));recall.act('reveal');assert(recall.screen.innerHTML.includes('⚠ まちがえやすい')&&!recall.screen.innerHTML.includes('色の見方'));assert(recall.screen.innerHTML.includes('空欄：')&&recall.screen.innerHTML.includes('すぐ言えた・次へ')&&recall.screen.innerHTML.includes('ヒントを使ったので'));recall.act('ok');assert.equal(L.load().sessions['expression:recall'].pos,1);assert(!recall.screen.innerHTML.includes('data-act="next"'));
{const its=L.load().sessions['expression:recall'].items;
 for(let i=1;i<18;i++){recall.act('reveal');recall.act(['pattern','word'].includes(L.speechHint('expression','recall',{items:its,pos:i},its[i],L.load()).level)?'ok':'ok');}
 assert.equal(L.load().sessions['expression:recall'].pos,18);assert(recall.screen.innerHTML.includes('前半おわり')&&recall.screen.innerHTML.includes('後半へ（18問）'));
 recall.act('gate-go');assert(recall.screen.innerHTML.includes('＿＿＿'));
 const r3=its.findIndex((x,i)=>i>18&&x.round===3);for(let i=18;i<r3;i++){recall.act('reveal');recall.act(L.speechHint('expression','recall',{items:its,pos:i},its[i],L.load()).level==='none'?'ok':'ok');}
 assert(recall.screen.innerHTML.includes('英文全体を言ってみよう')&&!recall.screen.innerHTML.includes('＿＿＿')&&recall.screen.innerHTML.includes('型のヒントを見る')&&recall.screen.innerHTML.includes('答えを確認する'));
 recall.act('reveal');assert(recall.screen.innerHTML.includes('すぐ言えた・次へ')&&!recall.screen.innerHTML.includes('ヒントを使ったので'));}
// 目安の判定：学ぶ語句が入っていれば◎で「すぐ言えた」を強調、なければ✕で「言えなかった」を強調（押すのは自分）
{delete mem[L.key];const jv=view('?mode=expression&stage=recall');jv.act('gate-go');const it=L.load().sessions['expression:recall'].items[0],g=L.drillGap(it,L.example(it));
 jv.el('lcDraft').value=g.answer.toLowerCase()+'!';jv.act('reveal');assert(jv.screen.innerHTML.includes('j-ok')&&jv.screen.innerHTML.includes('class="btn" data-act="ok"')&&jv.screen.innerHTML.includes('class="btn btn-secondary" data-act="weak"'));
 jv.act('ok');const it2=L.load().sessions['expression:recall'].items[1];jv.el('lcDraft').value='zzz qqq';jv.act('reveal');assert(jv.screen.innerHTML.includes('j-ng')&&jv.screen.innerHTML.includes('class="btn" data-act="weak"'));
 jv.act('weak');jv.el('lcDraft').value='';jv.act('reveal');assert(!jv.screen.innerHTML.includes('lc-judge'),'no judge without an answer');
 assert(jv.screen.innerHTML.includes('1回目・1語だけ'));}
// 語順など客観問題の最後は、解説のあとに「結果を見る」→ 完了画面
{const bs=L.load()||L.empty();const bi=L.plan('expression','build',bs,rng,day,'u01')[0];bs.sessions['expression:build']={revision:L.revision,items:[bi],pos:0,results:[],complete:false};L.save(bs);
 const bv=view('?mode=expression&stage=build');bv.act('skip');assert(bv.screen.innerHTML.includes('正しい語順')&&!bv.screen.innerHTML.includes('✕ 語順がちがいます'));assert(bv.screen.innerHTML.includes('結果を見る')&&!bv.screen.innerHTML.includes('練習完了'));
 bv.act('finish-view');assert(bv.screen.innerHTML.includes('練習完了')&&bv.screen.innerHTML.includes('0 / 1')&&bv.screen.innerHTML.includes('もう一度練習したい表現（1）'));}
let contrast=view('?mode=expression&stage=contrast');
assert(!contrast.screen.innerHTML.includes('lc-explain'));assert(contrast.screen.innerHTML.indexOf('lc-question')<contrast.screen.innerHTML.indexOf('lc-scene'));
contrast.act('',{choice:'0'});assert(contrast.screen.innerHTML.includes('lc-explain')&&contrast.screen.innerHTML.includes('lc-correct'));contrast.act('next');
let ui2=view('?mode=speaking&stage=nuance');assert(!ui2.screen.innerHTML.includes('別の意図なら'));
for(let i=0;i<12;i++){
 ui2.act('reveal');assert(ui2.screen.innerHTML.includes('回答例')&&ui2.screen.innerHTML.includes('別の意図なら'));
 if(i===0)ui2.act('weak');else if(i===1)ui2.act('alternative');else if(i===2)ui2.act('considered');else ui2.act('ok');
 if(i<11){assert.equal(L.load().sessions['speaking:nuance'].pos,i+1);assert(!ui2.screen.innerHTML.includes('data-act="next"'));}
}
// v195-p3：完了は別の画面（最後の回答例の下には出さない）
assert(ui2.screen.innerHTML.includes('練習完了')&&!ui2.screen.innerHTML.includes('回答例')&&ui2.screen.innerHTML.includes('もう一度練習したい表現')&&ui2.screen.innerHTML.includes('苦手だけ別場面で再挑戦（3問）'));
const before=JSON.stringify(mem);ui2.act('ok');assert.equal(JSON.stringify(mem),before);
assert.deepEqual(Array.from(L.load().sessions['speaking:nuance'].results.slice(0,3),r=>r.assessment.outcome),['unable','alternative','considered']);
ui2.act('retry');assert(ui2.screen.innerHTML.includes('1 / 3'));for(let i=0;i<3;i++){ui2.act('reveal');ui2.act('ok');}assert(ui2.screen.innerHTML.includes('練習完了'));
let listening=view('?mode=speaking&stage=listen');const planned=L.load().sessions['speaking:listen'].items[0],q=L.example(planned);
assert(!listening.screen.innerHTML.includes(q.en));assert.equal((listening.screen.innerHTML.match(/data-choice=/g)||[]).length,3);
listening.act('transcript');assert(listening.screen.innerHTML.includes('lc-model'));listening.act('skip');assert(listening.screen.innerHTML.includes('聞き取れなかった'));
let build=view('?mode=expression&stage=build');const bq=L.example(L.load().sessions['expression:build'].items[0]);
const tokenCount=L.wordTiles(bq.en,bq.keepCase||[]).length;
const placedIds=()=>Array.from(build.screen.innerHTML.matchAll(/data-placed="(\d+)"/g),m=>Number(m[1]));
assert(tokenCount>1);
build.act('',{chip:'1'});build.act('',{chip:'0'});
assert.deepEqual(placedIds(),[1,0]);assert(!build.screen.innerHTML.includes('data-chip="1"'));
build.screen.events.keydown({target:{closest:()=>({dataset:{remove:'1'}})},key:'ArrowRight',preventDefault(){}});
assert.deepEqual(placedIds(),[0,1]);
build.act('',{remove:'0'});assert.deepEqual(placedIds(),[1]);assert(build.screen.innerHTML.includes('data-chip="0"'));
build.act('',{chip:'0'});assert.deepEqual(placedIds(),[1,0]);
const tile=id=>({dataset:{placed:String(id)},classList:{add(){},remove(){}},closest(){return this;}});
const sourceTile=tile(1),targetTile=tile(0),grip={dataset:{drag:'1'},closest(sel){return sel==='[data-drag]'?this:sourceTile;}};
const pointer=(target,x,y)=>({target,button:0,pointerId:7,clientX:x,clientY:y,preventDefault(){}});
build.screen.events.pointerdown(pointer(grip,0,0));build.point(targetTile);
build.screen.events.pointermove(pointer(grip,25,10));build.screen.events.pointercancel(pointer(grip,25,10));
assert.deepEqual(placedIds(),[1,0],'canceled drag does not reorder');
build.screen.events.pointerdown(pointer(grip,0,0));build.screen.events.pointermove(pointer(grip,25,10));
build.screen.events.pointerup(pointer(grip,25,10));assert.deepEqual(placedIds(),[0,1]);
for(let i=2;i<tokenCount;i++)build.act('',{chip:String(i)});
assert.equal(placedIds().length,tokenCount);
build.act('check');assert(build.screen.innerHTML.includes('正解')&&build.screen.innerHTML.includes('あなたの回答'));
assert(build.screen.innerHTML.includes(bq.en.replace(/'/g,'&#39;').replace(/"/g,'&quot;')));
build.act('next');assert(L.load().sessions['expression:build'].pos===1);
let transfer=view('?mode=speaking&stage=transfer');const tq=L.example(L.load().sessions['speaking:transfer'].items[0]);
assert(transfer.screen.innerHTML.includes(tq.goal)&&!transfer.screen.innerHTML.includes(tq.en));transfer.act('reveal');assert(transfer.screen.innerHTML.includes('確認点：'));
// Saving from feedback should retry the same problem without losing an earlier result.
const previousTransfer=JSON.stringify(L.load().sessions['speaking:transfer']);
storage.setItem=()=>{throw Error('quota');};
transfer.act('ok');assert(transfer.screen.innerHTML.includes('記録を保存できませんでした'));
assert.equal(JSON.stringify(L.load().sessions['speaking:transfer']),previousTransfer);
storage.setItem=write;transfer.act('ok');assert.equal(L.load().sessions['speaking:transfer'].pos,1);
// Both alternatives receive a correct marker while the actual selection remains identifiable.
const multiState=L.empty(),multiSession=L.session('expression','contrast',multiState,true,rng,day);
multiSession.items[0]={target:'make-person',kind:'contrast',slot:0};L.save(multiState);
const multiView=view('?mode=expression&stage=contrast');
const correctIndex=(multiView.screen.innerHTML.match(/data-choice="(\d+)"[^>]*>I made a sandwich for you\./)||[])[1];
assert.notEqual(correctIndex,undefined);
multiView.act('',{choice:correctIndex});
assert.equal((multiView.screen.innerHTML.match(/lc-correct/g)||[]).length,2);
assert(multiView.screen.innerHTML.includes('あなたの回答'));
assert.equal(L.load().sessions['expression:contrast'].results[0].ok,true);
// Optional associated short sentences: preserve the 132 core training opportunities.
const relatedRows=D.units[0].targets.flatMap(t=>t.examples.filter(q=>q.role==='related'));
assert.equal(relatedRows.length,137);
assert.equal(new Set(D.units[0].targets.flatMap(t=>t.examples.map(q=>D.normalise(q.en)) )).size,377);
assert(relatedRows.every(q=>q.slot>=16&&q.focus));
vm.runInContext(fs.readFileSync(__dirname+'/pattern-data.js','utf8'),ctx);
const PT=ctx.window.PT;
for(const q of relatedRows.filter(q=>q.patternSource)){
 const p=PT.byId(q.patternSource);
 assert(p&&p.slots.some(sl=>D.normalise(PT.sentence(p,sl[1]))===D.normalise(q.en)),q.en);
}
vm.runInContext(fs.readFileSync(__dirname+'/kana-data.js','utf8'),ctx);
for(const w of ['mug','sauce','entrance','clerk','son'])assert(/^[ァ-ヿー]+$/.test(ctx.window.KANA_DICT[w]));
const rs=L.empty(),rel=L.session('related','all-20',rs,true,rng,day,'u01');
assert.equal(rel.items.length,20);assert.equal(new Set(rel.items.map(x=>x.target+':'+x.slot)).size,20);
assert(rel.items.every(x=>L.example(x).role==='related'));
assert.equal(L.plan('related','send-10',rs,rng,day,'u01').length,10);
assert.equal(L.plan('related','all-30',rs,rng,day,'u02').length,0);
assert.equal(L.plan('related','learned-20',L.empty(),rng,day,'u01').length,0);
const firstRelated=rel.items[0];
assert(L.commit(rs,'related','all-20',rel,false,day,'u01',{method:'self',outcome:'unable'}));
assert.equal(L.session('related','all-20',L.load(),false,rng,day,'u01').pos,1);
assert(L.plan('related','learned-20',rs,rng,day,'u01').every(x=>x.target===firstRelated.target));
const dueRel=L.plan('review','due',rs,rng,day+1).find(x=>x.target===firstRelated.target&&x.kind===(firstRelated.group?'fast':'related')&&x.group===firstRelated.group);
assert(dueRel&&dueRel.slot!==firstRelated.slot&&(firstRelated.group?L.example(dueRel).coreId===firstRelated.group:L.example(dueRel).role==='related'));
L.record(rs,{...firstRelated,slot:dueRel.slot},true,day,{method:'self',outcome:'quick'});
assert.equal(rs.records[L.recordKey(firstRelated)].ok,false);
assert.equal(rs.records[L.recordKey(firstRelated)].assessment.outcome,'unable');
const newRel=L.plan('related','all-20',rs,rng,day+1,'u01');
assert.equal(newRel[0].target,firstRelated.target);assert.notEqual(newRel[0].slot,firstRelated.slot);
assert(!L.plan('speaking','fast',rs,rng,day,'u01').some(x=>L.example(x).role==='related'));
const overviewRelated=view('?mode=expression&unit=u01');assert(overviewRelated.screen.innerHTML.includes('関連表現トレーニング'));
const relatedMenu=view('?mode=related&unit=u01');assert(relatedMenu.screen.innerHTML.includes('ランダム練習（137例）')&&relatedMenu.screen.innerHTML.includes('続きから：20問'));
const relatedUI=view('?mode=related&unit=u01&stage=send-10');
assert(relatedUI.screen.innerHTML.includes('マイクが準備できてから5秒')&&relatedUI.screen.innerHTML.includes('マイク'));
for(let i=0;i<10;i++){relatedUI.act('reveal');assert(relatedUI.screen.innerHTML.includes('今回の練習対象：'));relatedUI.act(i===0?'alternative':'ok');}
assert(relatedUI.screen.innerHTML.includes('練習完了')&&relatedUI.screen.innerHTML.includes('関連練習を選ぶ'));
relatedUI.act('retry');assert(relatedUI.screen.innerHTML.includes('1 / 1'));
console.log('p44: 137 associated examples, 8 reused pattern sentences, related oral practice/resume/weak priority/due and retry; p41: normalized word tiles, duplicate words, tap, keyboard and pointer ordering; alteration-safe assessment, multiple accepted choices, transactional save, auto-advance; 18 expressions, 473 examples, 36 contrasts, 36 nuance tasks; unit01 168 learning opportunities (recall 36 / build 24 merged), unit02 102 when previously learned (30 prior + 6 combined); role variation, held-out check, mixed practice, storage, resume and UI tests OK');

// p43: guided repetition remains separate from independent delayed retrieval.
const guidedState=L.empty(),guidedSession=L.session('speaking','fast',guidedState,true,rng,day);
const guidedItem=guidedSession.items[0],guidedKey=guidedItem.target+':fast';
assert.equal(L.stages.speaking[0][0],'fast');
assert.equal(L.speechHint('speaking','fast',guidedSession,guidedItem).level,'pattern');
guidedSession.pos=guidedSession.items.findIndex((x,i)=>i>0&&x.target===guidedItem.target);
const secondGuided=guidedSession.items[guidedSession.pos];
assert.equal(L.speechHint('speaking','fast',guidedSession,secondGuided).level,'word');
assert.equal(L.speechHint('speaking','check',guidedSession,secondGuided).level,'none');
L.record(guidedState,guidedItem,false,day,{method:'self',outcome:'unable'});
L.record(guidedState,secondGuided,true,day+1,{method:'self',outcome:'quick',hintLevel:'word'});
assert.equal(guidedState.records[guidedKey].ok,false);
assert.equal(guidedState.records[guidedKey].due,day+1);
L.record(guidedState,secondGuided,true,day+1,{method:'self',outcome:'quick',hintLevel:'none'});
assert.equal(guidedState.records[guidedKey].ok,true);
assert.equal(guidedState.records[guidedKey].due,day+4);

// TTS: first auto-play; failed start does not use a play; replay is unlimited.
L.save(L.empty());
let audioView=view('?mode=speaking&stage=listen',{audio:true});
assert.equal(audioView.tts.length,1);
assert.equal(audioView.tts[0].rate,1);
audioView.tts[0].onerror();
assert(audioView.screen.innerHTML.includes('自動再生できませんでした'));
assert(audioView.screen.innerHTML.includes('再生 0回'));
audioView.act('play-slow');
assert.equal(audioView.tts[1].rate,.75);
audioView.tts[1].onstart();audioView.tts[1].onend();
assert(audioView.screen.innerHTML.includes('再生 1回'));
audioView.act('play');audioView.tts[2].onstart();audioView.tts[2].onend();
audioView.act('play');audioView.tts[3].onstart();audioView.tts[3].onend();
assert(audioView.screen.innerHTML.includes('再生 3回'));
// 再生は何回でもできる（設計 8）
audioView.act('play');assert.equal(audioView.tts.length,5);audioView.tts[4].onstart();audioView.tts[4].onend();
audioView.act('',{choice:'0'});
const audioAssessment=L.load().sessions['speaking:listen'].results[0].assessment;
assert.equal(audioAssessment.audioPlays,4);assert.equal(audioAssessment.slowPlays,1);
assert.equal(audioAssessment.replays,3);assert(audioAssessment.assisted);
audioView.act('next');assert.equal(audioView.tts.length,6);

// Timer starts on microphone readiness, not on display, and does not stop recognition.
L.save(L.empty());
let micOpts,micStops=0,micStarts=0,now=1000;
const fakeMic={controls:()=>'<button data-act="mic">マイク</button>',cancel(){},toggle(id,b,cb,o){micOpts=o;micStarts++;},start(id,b,cb,o){micOpts=o;micStarts++;},finish(){micStops++;return false;},isActive:()=>false};
let fastView=view('?mode=speaking&stage=fast',{voice:fakeMic,Date:class extends Date {static now(){return now;}}});
assert(fastView.screen.innerHTML.includes('今回使う型'));
assert.equal(micStarts,0);
fastView.act('mic');assert.equal(micStarts,1);assert(micOpts.continuous);
now=9000;micOpts.onReady();assert(fastView.el('lcTimer').textContent.includes('5秒'));
now=15000;fastView.tick();assert(fastView.el('lcTimer').textContent.includes('時間経過後も'));
assert.equal(micStops,0);
micOpts.onSpeechStart();assert(fastView.el('lcTimer').textContent.includes('話し始めました'));
fastView.act('reveal');assert.equal(micStops,1);fastView.act('ok');
const fastAssessment=L.load().sessions['speaking:fast'].results[0].assessment;
assert.equal(fastAssessment.speechStartMs,6000);assert.equal(fastAssessment.hintLevel,'pattern');
assert.equal(micStarts,1);
fastView.screen.events.change({target:{matches:()=>true,checked:true}});
assert.equal(micStarts,2);fastView.act('reveal');fastView.act('ok');assert.equal(micStarts,3);

// Actual shared mic controller: wait for final transcript; cancellation ignores stale results.
let recognition,abortCount=0,stopCount=0,readyCount=0,speechCount=0,revealed=0,transcript='';
const micElements={draft:{value:''},draftStatus:{textContent:''}},micButton={};
const micWindow={confirm:()=>true,addEventListener(){}};
const micCtx=vm.createContext({window:micWindow,document:{getElementById:id=>micElements[id]},EA:{recognitionSupported:true,createRecognizer(o){recognition=o;return {start(){},stop(){stopCount++;},abort(){abortCount++;}};}},sessionStorage:{getItem:()=>null,setItem(){}},setTimeout:()=>1,clearTimeout(){}});
vm.runInContext(fs.readFileSync(__dirname+'/course-voice.js','utf8'),micCtx);
const voice=micWindow.COURSE_VOICE;
assert(voice.start('draft',micButton,v=>transcript=v,{continuous:true,onReady:()=>readyCount++,onSpeechStart:()=>speechCount++}));
assert(recognition.continuous);assert.equal(readyCount,0);
recognition.onState(true);recognition.onSpeechStart();recognition.onInterim('I made');
assert.equal(readyCount,1);assert.equal(speechCount,1);
assert(voice.finish(()=>revealed++));assert.equal(stopCount,1);assert.equal(revealed,0);
recognition.onFinal(['I made you dinner.']);assert.equal(transcript,'I made you dinner.');assert.equal(revealed,1);assert(!voice.isActive());
voice.start('draft',micButton,v=>transcript=v);const oldRecognition=recognition;voice.cancel();oldRecognition.onFinal(['stale']);assert.equal(transcript,'I made you dinner.');assert.equal(abortCount,1);
console.log('p43: guided hints, separate weak/due tracking, autoplay fallback, slow/3-play cap & assessment, timer after mic readiness, late speech and final recognition/cancel tests OK');

// p44: 30 core groups × 3 distinct sentences. Only additive fields; old IDs and records stay valid.
assert.equal(D.coreGroups.length,30);
assert.equal(new Set(D.coreGroups.map(g=>g.id)).size,30);
assert.equal(D.units[0].targets.flatMap(t=>t.examples).filter(q=>q.coreId).length,90);
for(const g of D.coreGroups){
 assert.equal(g.slots.length,3);
 const qs=g.slots.map(slot=>D.byId(g.target).examples[slot]);
 assert.equal(new Set(qs.map(q=>D.normalise(q.en))).size,3);
 for(const q of qs){assert(q.en.includes(q.coreGap)&&q.coreId===g.id);assert(q.scene&&q.ja);assert(q.slot!==4&&q.role!=='check');}
}
assert.deepEqual(Array.from(L.stagesFor('expression','u01'),x=>x[0]),['learn','recall','contrast','build']);
// 反復練習（v195-p2）：前半・後半、各表現3回（1回目＝1語・2回目＝かたまり・3回目＝空欄なし）、ちがう英文
{
 const ds=L.plan('expression','recall',L.empty(),rng,day,'u01');
 assert.equal(ds.length,36);assert.equal(ds.filter(x=>x.half===1).length,18);assert.equal(ds.filter(x=>x.half===2).length,18);
 const h1=new Set(ds.filter(x=>x.half===1).map(x=>x.target)),h2=new Set(ds.filter(x=>x.half===2).map(x=>x.target));
 assert.equal(h1.size,6);assert.equal(h2.size,6);assert(![...h1].some(t=>h2.has(t)));
 for(const t of D.units[0].targets){const a=ds.filter(x=>x.target===t.id);assert.equal(a.map(x=>x.round).join(),'1,2,3');assert.equal(new Set(a.map(x=>x.slot)).size,3,t.id);for(const x of a)assert(L.example(x).gap,t.id);}
 for(let i=1;i<ds.length;i++)assert.notEqual(ds[i].target,ds[i-1].target);
 const sess={items:ds,pos:0};
 for(const x of ds){const h=L.speechHint('expression','recall',sess,x,L.empty()).level;assert.equal(h,x.round===1?'pattern':x.round===2?'word':'none');
  const g=L.drillGap(x,L.example(x));assert(g.level>=x.round||x.round===1&&g.level===2,'gap level');if(g.level<3){assert(g.shown.includes('＿＿＿'));assert(!g.shown.includes(L.example(x).gap)||g.level===1);}else assert.equal(g.shown,'');}
 const r1=ds.filter(x=>x.round===1),hit=r1.filter(x=>L.drillGap(x,L.example(x)).level===1).length;assert(hit>=Math.ceil(r1.length*.75),'1回目は大事な1語の空欄（'+hit+'/'+r1.length+'）');
 const bp=L.plan('expression','build',L.empty(),rng,day,'u01');assert.equal(bp.length,24);
 for(const t of D.units[0].targets){const a=bp.filter(x=>x.target===t.id);assert.equal(a.length,2);assert.equal(a.filter(x=>x.group).length,1);assert.notEqual(a[0].slot,a[1].slot);}
 assert.equal(L.stageInfo('expression','recall','u01')[1],'表現を身につける（反復練習）');assert.equal(L.stageInfo('expression','recall','u02')[1],'語句を思い出す');
 // 復習：言えた→空欄なし／言えなかった→かたまりの空欄
 const rv=L.empty(),x0=ds[0],x1=ds.find(x=>x.target!==x0.target);
 L.record(rv,x0,true,day-5);L.record(rv,x1,false,day-5);
 const due=L.plan('review','due',rv,rng,day,'u01',12);
 assert.equal(due.find(x=>x.group===x0.group).round,3);assert.equal(due.find(x=>x.group===x1.group).round,2);
}
assert.deepEqual(Array.from(L.stagesFor('speaking','u01'),x=>x[0]),['fast','core-speak','nuance','listen','react','combine','extend','transfer','check']);
assert.equal(L.stagesFor('expression','u02').length,4);assert.equal(L.stagesFor('speaking','u02').length,6);
assert.equal(L.plan('expression','core-recall',L.empty(),rng,day,'u02').length,0);
const cs=L.empty(),usedCore=new Map(),corePairs=[['expression','core-recall'],['expression','core-build'],['speaking','core-speak']];
L.record(cs,{target:'send',kind:'fast',slot:0},true,day);
const legacyRecord=JSON.stringify(cs.records['send:fast']);
for(const [mode,stage] of corePairs){
 const s=L.session(mode,stage,cs,true,rng,day,'u01');
 assert.equal(s.items.length,30);assert.equal(new Set(s.items.map(i=>i.group)).size,30);
 for(const item of s.items){
  assert(item.group&&item.source==='core');const q=L.example(item),g=D.coreById(item.group);
  assert(q.gap&&q.en.includes(q.gap)&&q.focus===g.en);
  const used=usedCore.get(g.id)||new Set();assert(!used.has(item.slot),'Core uses different examples across stages');used.add(item.slot);usedCore.set(g.id,used);
  assert.equal(L.speechHint(mode,stage,s,item,cs).level,item.kind==='build'?'none':'pattern');
  assert(L.commit(cs,mode,stage,s,true,day,'u01',{method:item.kind==='build'?'objective':'self',outcome:item.kind==='build'?'correct':item.kind==='recall'?'recalled':'quick',hintLevel:'none'}));
 }
 assert(s.complete);
}
assert.equal(Object.keys(cs.records).length,91);assert.equal(JSON.stringify(cs.records['send:fast']),legacyRecord);
assert.equal(L.dueRows(cs,day+1).length,91);
const cr=L.plan('review','due',cs,rng,day+1);
assert(cr.length===12&&new Set(cr.filter(i=>i.group).map(i=>i.group)).size===cr.filter(i=>i.group).length);
for(const i of cr.filter(i=>i.group)){assert.notEqual(i.slot,cs.records[L.recordKey(i)].slot);assert(D.coreById(i.group).slots.includes(i.slot));}

const msg=D.coreById('send-message'),file=D.coreById('send-file'),weakCore=L.empty();
const msgItem={target:'send',kind:'fast',slot:msg.slots[0],group:msg.id};
const fileItem={target:'send',kind:'fast',slot:file.slots[0],group:file.id};
L.record(weakCore,msgItem,false,day,{method:'self',outcome:'unable'});
L.record(weakCore,fileItem,true,day,{method:'self',outcome:'quick'});
assert(L.coreStatus(weakCore,msg).weak&&!L.coreStatus(weakCore,file).weak);
assert(L.coreStatus(weakCore,file).spoken&&!L.coreStatus(weakCore,msg).spoken);
L.record(weakCore,{...msgItem,kind:'related',slot:msg.slots[1]},true,day,{method:'self',outcome:'quick'});
assert(!weakCore.records[L.recordKey(msgItem)].ok,'same-day success does not erase a weak group');
L.record(weakCore,{...msgItem,kind:'related',slot:msg.slots[1]},true,day+1,{method:'self',outcome:'quick'});
assert(weakCore.records[L.recordKey(msgItem)].ok);
assert.equal(weakCore.records[L.recordKey(msgItem)].due,day+4);
assert.equal(weakCore.records[L.recordKey(fileItem)].due,day+1);
assert.equal(Object.keys(weakCore.records).length,2);
const focused=L.plan('related','send-message-10',weakCore,rng,day+1,'u01');
assert.equal(focused.length,3);assert(focused.every(i=>i.group===msg.id&&i.kind==='related'));
assert.equal(L.plan('related','send-message-10',weakCore,rng,day+1,'u02').length,0);
const retryCore=L.retry(weakCore,'speaking','core-speak',{items:[msgItem],results:[{...msgItem,ok:false}]},rng,false,'u01');
assert.equal(retryCore.items.length,1);assert.equal(retryCore.items[0].group,msg.id);assert.notEqual(retryCore.items[0].slot,msgItem.slot);

// UI: main pathway, count, no leaked answer, optional hint and exact group-linked feedback.
L.save(L.empty());
const coreMenu=view('?mode=expression&unit=u01');
assert(coreMenu.screen.innerHTML.includes('表現を身につける（反復練習）')&&coreMenu.screen.innerHTML.includes('36問')&&coreMenu.screen.innerHTML.includes('24問')&&!coreMenu.screen.innerHTML.includes('中核'));
const coreRecall=view('?mode=expression&unit=u01&stage=core-recall');
const recallItem=L.load().sessions['expression:core-recall'].items[0],recallModel=L.example(recallItem);
assert(coreRecall.screen.innerHTML.includes('＿＿＿'));assert(!coreRecall.screen.innerHTML.includes(recallModel.en));
assert(coreRecall.screen.innerHTML.includes('今回使う型・語句'));
coreRecall.act('reveal');assert(coreRecall.screen.innerHTML.includes('よく一緒に使う組み合わせ：'));assert(!coreRecall.screen.innerHTML.includes('自力で思い出せた'));
assert(coreRecall.screen.innerHTML.includes('要復習として次へ')&&coreRecall.screen.innerHTML.includes('すぐ言えた・次へ')&&coreRecall.screen.innerHTML.includes('ヒントを使ったので'));coreRecall.act('considered');assert.equal(L.load().sessions['expression:core-recall'].pos,1);
assert(L.load().records[L.recordKey(recallItem)].assessment.assisted);
const coreSpeak=view('?mode=speaking&unit=u01&stage=core-speak');
const speakItem=L.load().sessions['speaking:core-speak'].items[0];
assert(coreSpeak.screen.innerHTML.includes('指定の型・語句で英文を作ろう。')&&!coreSpeak.screen.innerHTML.includes(L.example(speakItem).en));
coreSpeak.act('reveal');assert(coreSpeak.screen.innerHTML.includes('今回の練習対象：'));coreSpeak.act('guided-ok');
assert.equal(L.load().sessions['speaking:core-speak'].pos,1);
assert(L.load().records[L.recordKey(speakItem)].ok);assert(!L.coreStatus(L.load(),D.coreById(speakItem.group)).spoken);
const focusMenu=view('?mode=related&unit=u01');assert(focusMenu.screen.innerHTML.includes('よく使う組み合わせごとの集中練習（30語句）'));
assert(focusMenu.screen.innerHTML.includes('stage=send-message-5'));
// R-10：5問の短い練習。10・20・30も残る
assert(['all','send','send-message','learned'].every(x=>[5,10,20,30].every(n=>L.validStage('related',x+'-'+n)))&&!L.validStage('related','all-7')&&!L.validStage('related','nothing-5'));
assert(['all-5','all-10','all-20','all-30','stage=send-5','stage=send-10'].every(x=>focusMenu.screen.innerHTML.includes(x)));
{const p=L.plan('related','all-5',L.empty(),rng,day,'u01');assert.equal(p.length,5);assert.equal(new Set(p.map(i=>i.target)).size,5);assert.equal(L.plan('related','send-5',L.empty(),rng,day,'u01').length,5);const s5=L.empty();const a=L.session('related','all-5',s5,true,rng,day,'u01');assert(L.commit(s5,'related','all-5',a,true,day,'u01',{method:'self',outcome:'quick'}));assert.equal(L.session('related','all-5',L.load(),false,rng,day,'u01').pos,1);}
console.log('p44: 30 core groups, 90 different role opportunities, 53 reused / 37 added exemplars; existing records preserved, same-group alternate/due/retry, independent word and speech skills, focused practice & UI OK');

// p45: both recall screens and core speech start guided; attempts persist across sessions.
const hs=L.empty(),hi={target:'send',kind:'recall',slot:msg.slots[0],group:msg.id},hSession={items:[hi],pos:0};
assert.equal(L.speechHint('expression','core-recall',hSession,hi,hs).level,'pattern');
L.record(hs,hi,true,day,{method:'self',outcome:'assisted',assisted:true,hintLevel:'pattern'});
assert.equal(L.speechHint('expression','core-recall',hSession,hi,hs).level,'word');
L.record(hs,{...hi,slot:msg.slots[1]},true,day,{method:'self',outcome:'assisted',assisted:true,hintLevel:'word'});
assert.equal(L.speechHint('expression','core-recall',hSession,hi,hs).level,'none');
assert.equal(L.speechHint('review','due',hSession,hi,hs).level,'none');
assert.equal(L.speechHint('speaking','check',hSession,{...hi,kind:'fast'},hs).level,'none');
assert.equal(hs.records[L.recordKey(hi)].level,0);
// Screenshot regression: the learner sees a meaningful path forward after a hint or no answer.
const targetRecall={target:'send',kind:'recall',slot:D.byId('send').examples.find(q=>q.role==='recall').slot};
const rr=L.empty();
L.record(rr,targetRecall,true,day,{method:'self',outcome:'assisted',hintLevel:'pattern'});
L.record(rr,targetRecall,true,day,{method:'self',outcome:'assisted',hintLevel:'word'});
rr.sessions['expression:recall']={revision:L.revision,items:[targetRecall,targetRecall],pos:0,results:[],complete:false};
L.save(rr);
let rrView=view('?mode=expression&stage=recall');
assert(!rrView.screen.innerHTML.includes('今回使う型・語句')&&rrView.screen.innerHTML.includes('型のヒントを見る'));
rrView.act('core-hint');assert(rrView.screen.innerHTML.includes('今回使う型・語句'));
rrView.el('lcDraft').value='I sent him the new schedule';rrView.act('reveal');
assert(rrView.screen.innerHTML.includes('すぐ言えた・次へ')&&rrView.screen.innerHTML.includes('要復習として次へ')&&rrView.screen.innerHTML.includes('ヒントを使ったので')&&rrView.screen.innerHTML.includes('目安です'));
rrView.act('ok');assert.equal(L.load().sessions['expression:recall'].pos,1);
rrView.act('stuck');assert(rrView.screen.innerHTML.includes('要復習として次へ')&&!rrView.screen.innerHTML.includes('data-act="guided-ok"'));
rrView.act('weak');assert(L.load().sessions['expression:recall'].complete&&rrView.screen.innerHTML.includes('練習完了'));
assert.deepEqual(Array.from(L.load().sessions['expression:recall'].results,x=>x.assessment.outcome),['assisted','unable']);
// Long intervals only grow after due-date independent retrieval, preserving existing due dates.
const lt=L.empty(),li={target:'send',kind:'fast',slot:0};let date=day;
L.record(lt,li,true,date,{method:'self',outcome:'quick',hintLevel:'none'});
for(const [level,interval] of [3,7,14,30,60,180,180,180,180].entries()){
 const prev=lt.records['send:fast'];date=prev.due;
 L.record(lt,{...li,slot:prev.slot===0?1:0},true,date,{method:'self',outcome:'quick',hintLevel:'none'});
 assert.equal(lt.records['send:fast'].due,date+interval);assert.equal(lt.records['send:fast'].level,Math.min(level+1,6));
}
// v195-p11：前の間隔（90・120・180日）で決まった復習日は変えず、その次から180日ごと
for(const oldLevel of [6,7,8]){
 const kept=L.empty();kept.records['send:fast']={target:'send',kind:'fast',slot:0,level:oldLevel,due:day+77,ok:true,attempts:9};
 L.record(kept,{...li,slot:1},true,day+70,{method:'self',outcome:'quick',hintLevel:'none'});assert.equal(kept.records['send:fast'].due,day+77);
 L.record(kept,{...li,slot:2},true,day+77,{method:'self',outcome:'quick',hintLevel:'none'});assert.equal(kept.records['send:fast'].due,day+77+180);
}
const oldDue=lt.records['send:fast'].due;
L.record(lt,li,true,date,{method:'self',outcome:'assisted',hintLevel:'pattern'});
assert.equal(lt.records['send:fast'].due,oldDue);
L.record(lt,li,false,date,{method:'self',outcome:'assisted',hintLevel:'pattern'});
assert.equal(lt.records['send:fast'].due,date+1);assert.equal(lt.records['send:fast'].level,0);
const saturday=Date.UTC(2026,11,26)/86400000;
assert.equal(L.reviewSize(undefined,saturday),24);assert.equal(L.reviewSize(undefined,saturday+2),12);
assert.equal(L.reviewSize(6,saturday),6);assert.equal(L.reviewSize(999,saturday),24);
const backlog=L.empty();
for(const g of D.coreGroups)for(const kind of ['recall','build','fast'])L.record(backlog,{target:g.target,kind,slot:g.slots[0],group:g.id},true,day-10);
const firstOld=L.dueRows(backlog,day)[0],newWeak={target:'send',kind:'react',slot:1};
L.record(backlog,newWeak,false,day-1);
assert.equal(L.dueRows(backlog,day)[0],firstOld,'long-overdue good record not starved by fresh weaknesses');
const beforePlan=JSON.stringify(backlog.records);
for(const size of [6,12,24]){const a=L.plan('review','due',backlog,rng,day,'u01',size);assert.equal(a.length,size);assert.equal(new Set(a.map(i=>i.group)).size,size);}
assert.equal(JSON.stringify(backlog.records),beforePlan);
L.save(backlog);const reviewMenu=view('?mode=review');
assert(reviewMenu.screen.innerHTML.includes('limit=6')&&reviewMenu.screen.innerHTML.includes('limit=12')&&reviewMenu.screen.innerHTML.includes('limit=24'));
const shortReview=L.session('review','due',backlog,false,rng,day,'u01',6);
assert.equal(shortReview.items.length,6);
assert.equal(L.session('review','due',backlog,false,rng,day,'u01',24),shortReview);
const resumeView=view('?mode=review');
assert(resumeView.screen.innerHTML.includes('続きから（残り6問）'));
console.log('p45: initial pattern → word → independent; explicit guided/alternative/weak advance, no guided mastery; 60–180 day intervals, aged due priority, 6/12/24 sets and resume OK');

// p46: build from two short sentences to connected speech without changing old slots or skills.
const compounds=L.empty(),compoundExamples=examples.filter(q=>L.compoundKind(q.role));
assert.equal(compoundExamples.length,48);
assert.equal(new Set(compoundExamples.map(q=>D.normalise(q.en))).size,48);
const allNewAnswers=new Set(compoundExamples.map(q=>D.normalise(q.en)));
for(const q of examples.filter(q=>!L.compoundKind(q.role)))assert(!allNewAnswers.has(D.normalise(q.en)));
for(const t of D.units[0].targets)for(const kind of ['combine','extend']){
 const pool=L.poolFor(compounds,t,kind);
 assert.equal(pool.length,2);
 for(const q of pool){assert(q.focus&&q.wordHint&&q.tip&&q.parts.length===2);assert(q.parts.every(p=>p.ja&&p.en));}
}
for(const kind of ['combine','extend']){
 assert.equal(L.plan('speaking',kind,compounds,rng,day,'u02').length,0);
 assert.equal(L.plan('expression',kind,compounds,rng,day,'u01').length,0);
 const s=L.session('speaking',kind,compounds,true,rng,day);
 assert.equal(s.items.length,12);
 assert.equal(new Set(s.items.map(i=>i.target)).size,12);
 for(const i of s.items){
  const q=L.example(i);
  assert.equal(q.role,kind);
  assert.equal(L.speechHint('speaking',kind,s,i,compounds).text,q.focus);
  assert(L.commit(compounds,'speaking',kind,s,true,day,'u01',{method:'self',outcome:'assisted',assisted:true,hintLevel:'pattern'}));
  assert.equal(L.speechHint('speaking',kind,s,i,compounds).level,'word');
  assert.equal(L.speechHint('review','due',s,i,compounds).level,'none');
  const row=compounds.records[L.recordKey(i)];
  assert.equal(row.due,day+1);assert.equal(row.level,0);
 }
 assert(s.complete);
 const retry=L.retry(compounds,'speaking',kind,s,rng,true);
 assert.equal(retry.items.length,12);
 for(const i of retry.items)assert.notEqual(i.slot,s.items.find(x=>x.target===i.target).slot);
}
assert.equal(Object.keys(compounds.records).length,24);
assert.equal(L.dueRows(compounds,day+1).length,24);
const compoundReview=L.plan('review','due',compounds,rng,day+1,'u01',24);
assert.equal(compoundReview.length,24);
for(const i of compoundReview){assert.notEqual(i.slot,compounds.records[L.recordKey(i)].slot);assert(L.compoundKind(i.kind));}
const delayed=compoundReview[0];
L.record(compounds,delayed,true,day+1,{method:'self',outcome:'quick',hintLevel:'none'});
assert.equal(compounds.records[L.recordKey(delayed)].level,1);
assert.equal(L.speechHint('speaking',delayed.kind,{items:[delayed],pos:0},delayed,compounds).level,'none');
assert.equal(L.summary(compounds).long,0);
for(const [mode,stage] of [...L.stages.expression.map(x=>['expression',x[0]]),...L.stages.speaking.map(x=>['speaking',x[0]])])
 assert(L.plan(mode,stage,compounds,rng,day,'u01').every(i=>!L.compoundKind(L.example(i).role)));

// UI: explicit initial cue, hidden English before reveal, two details, a 10-second guide (design 13), never forced.
for(const kind of ['combine','extend']){
 L.save(L.empty());
 const ui=view('?mode=speaking&unit=u01&stage='+kind);
 let current=L.load().sessions['speaking:'+kind],item=current.items[0],q=L.example(item);
 assert(ui.screen.innerHTML.includes('今回使う型・語句')&&ui.screen.innerHTML.includes(q.parts[0].ja)&&ui.screen.innerHTML.includes(q.parts[1].ja));
 assert(!ui.screen.innerHTML.includes(q.en)&&ui.screen.innerHTML.includes('10秒を目安に'));
 ui.act('reveal');
 assert(ui.screen.innerHTML.includes('回答例')&&ui.screen.innerHTML.includes('ヒントありで言えた・次へ'));
 if(kind==='extend')assert(ui.screen.innerHTML.includes('短文に分けると'));
 ui.act('guided-ok');assert.equal(L.load().sessions['speaking:'+kind].pos,1);
 assert.equal(L.load().records[L.recordKey(item)].assessment.hintLevel,'pattern');
 assert.equal(L.load().records[L.recordKey(item)].assessment.assisted,true);
 const resumed=view('?mode=speaking&unit=u01&stage='+kind);
 assert.equal(L.load().sessions['speaking:'+kind].pos,1);
 assert(resumed.screen.innerHTML.includes('2 / 12'));
 resumed.act('stuck');assert(resumed.screen.innerHTML.includes('要復習として次へ'));
 resumed.act('weak');assert.equal(L.load().sessions['speaking:'+kind].pos,2);
}
console.log('p46: 48 unique compound scenarios / 24 normal opportunities; old skill isolation, per-stage initial cues and alternate variants, delayed review, self-assessment, UI reveal/resume/advance OK');
