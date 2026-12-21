/* node curriculum-test.cjs : コースと既存教材索引の構造検査。ブラウザの保存情報は読まない。 */
const fs=require('node:fs'), vm=require('node:vm'), assert=require('node:assert/strict');
const context=vm.createContext({window:{},Date,Math,console});
for(const file of fs.readdirSync(__dirname).filter(f=>f.endsWith('-data.js')||f==='content.js'||f==='curriculum-map.js')){
  vm.runInContext(fs.readFileSync(__dirname+'/'+file,'utf8'),context,{filename:file,timeout:2000});
}
const w=context.window;
const common=fs.readFileSync(__dirname+'/common.js','utf8');
// 内蔵配列のみ。共通処理や保存処理は動かさない。
vm.runInContext(common.slice(0,common.indexOf('const SOUND_PAT'))+'window.EA={BASE_PHRASES};})();',context);
const pack=common.slice(common.indexOf('const BUNDLED_PACKS ='),common.indexOf('function applyBundledPacks()'));
vm.runInContext(pack+'window.STATIC_BUNDLES=BUNDLED_PACKS;',context);
const c=w.CURRICULUM, m=w.CURRICULUM_MAP;
assert.equal(c.units.length,60);
assert.equal(c.levels.length,6);
assert.equal(new Set(c.units.map(u=>u.id)).size,60);
assert.equal(c.skills.length,8);
for(const l of c.levels)assert.equal(l.units.length,10);
for(const u of c.units){
  assert(c.byId(u.id)===u);
  assert(u.compare.length===2&&u.compare.every(x=>x.en&&x.ja));
  assert(u.title&&u.goal&&u.nuance&&u.register&&u.transfer.prompt&&u.transfer.criteria);
  assert.equal(u.transfer.examples.length,2);
  assert(u.transfer.examples.every(x=>typeof x==='string'&&x.length));
  assert(!u.transfer.examples.some(x=>u.compare.some(y=>x===y.en)),u.id+' transfer repeats lesson');
  if(u.transfer.mode==='audio-first')assert(u.transfer.listeningText&&!u.transfer.prompt.includes(u.transfer.listeningText));
}
assert.equal(w.NUANCE_QUIZ.length,79);
assert.equal(new Set(w.NUANCE_QUIZ.map(x=>x[0])).size,79);
for(const q of w.NUANCE_QUIZ){
  assert(q[1]&&q[2].length>=2&&Number.isInteger(q[3])&&q[3]>=0&&q[3]<q[2].length&&q[4]);
  assert(c.byId(m.quizUnit(q[0])),q[0]);
}
const items=m.build(w);
assert.equal(items.length,new Set(items.map(x=>x.key)).size);
for(const x of items){assert(x.id!==undefined&&String(x.id)!=='undefined',x.source);assert(x.unit===null||c.byId(x.unit),x.key);assert(x.status==='pending'?x.unit===null:!!x.unit);}
const audit=m.audit(items);
assert.equal(audit.direct+audit.candidate+audit.pending,items.length);
assert.equal(audit.sources.grammar,w.GR.TOPICS.length);
assert.equal(audit.sources.pattern,w.PT.PATTERNS.length);
assert.equal(audit.sources.nuanceQuiz,w.NUANCE_QUIZ.length);
assert.equal(audit.sources.basePhrase<=w.EA.BASE_PHRASES.length,true);
assert.equal(audit.sources.wordFamily,w.WT_FAM.length);
const bundled=w.STATIC_BUNDLES.reduce((n,p)=>n+p.items.length,0);
console.log(JSON.stringify({count:items.length,bundledRaw:bundled,baseRaw:w.EA.BASE_PHRASES.length,...audit},null,2));

// ブラウザがない環境で、画面のスクリプトを最小DOMスタブで動かす。
// 見た目・実機音声・service worker の実ブラウザ確認の代用ではない。
function simulate(file,query,memory={}){
  const elements=new Map(), docEvents={}, timers=new Map();let spoken='',timerId=0;
  function element(id){
    if(!elements.has(id))elements.set(id,{id,innerHTML:'',value:'',hidden:false,disabled:false,attrs:{},events:{},
      setAttribute(k,v){this.attrs[k]=v;}, addEventListener(k,f){this.events[k]=f;}});
    return elements.get(id);
  }
  const storage={getItem:k=>memory[k]||null,setItem:(k,v)=>memory[k]=v};
  context.localStorage=storage;
  context.document={getElementById:element};
  const env=vm.createContext({window:w,document:{getElementById:element,addEventListener:(k,f)=>docEvents[k]=f},location:{search:query},
    URLSearchParams,console,localStorage:storage,setTimeout:(f,ms)=>{timers.set(++timerId,{f,ms});return timerId;},clearTimeout:id=>timers.delete(id),
    EA:{esc:s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;'),
      speak:s=>spoken=s,updateStreakBadge(){},dateKey:()=> '2026-12-21',getStore:()=>({history:{}}),saveStore(){},nuanceFor:()=>false}});
  w.scrollTo=()=>{};
  const raw=fs.readFileSync(__dirname+'/'+file,'utf8');
  const inline=[...raw.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g)].map(x=>x[1]).filter(x=>x.trim());
  if(raw.includes('src="course-voice.js"'))vm.runInContext(fs.readFileSync(__dirname+'/course-voice.js','utf8'),env);
  inline.forEach(x=>vm.runInContext(x,env,{filename:file,timeout:1000}));
  const event=dataset=>({target:{closest:()=>({dataset,setAttribute(){},hasAttribute:x=>Object.keys(dataset).includes(x.replace('data-',''))})},stopPropagation(){}});
  return {element,docEvents,event,memory,spoken:()=>spoken,timers,tick:()=>{const first=timers.entries().next().value;if(first){timers.delete(first[0]);first[1].f();}}};
}
const course=simulate('course.html','?unit=u17');
assert(course.element('courseContent').innerHTML.includes('important to me'));
course.element('coursePractice').onclick();
assert(course.element('courseContent').innerHTML.includes('Your answer'));
assert(course.element('courseContent').innerHTML.includes('courseCheck" hidden'));
course.element('courseContent').events.click(course.event({action:'reveal'}));
assert.equal(course.element('courseCheck').hidden,false);
course.element('courseLearn').onclick();
assert(course.element('courseContent').innerHTML.includes('nuancequiz.html?unit=u17'));
course.element('courseLevel').value='6';course.element('courseLevel').events.change();
assert(course.element('courseContent').innerHTML.includes('簡潔な説明'));
const audio=simulate('course.html','?unit=u27&mode=practice');
assert(!audio.element('courseContent').innerHTML.includes('Could you pick it up for me after lunch?'));
audio.element('courseContent').events.click(audio.event({action:'listen'}));
assert.equal(audio.spoken(),'Could you pick it up for me after lunch?');
const quiz=simulate('nuancequiz.html','?unit=u17');
assert(quiz.element('box').innerHTML.includes('コースの関連問題'));
quiz.docEvents.click(quiz.event({act:'start'}));
assert(quiz.element('box').innerHTML.includes('data-pick'));
quiz.docEvents.click(quiz.event({pick:'0'}));
assert(quiz.element('box').innerHTML.includes('nq-why'));
assert.equal(Object.keys(JSON.parse(quiz.memory.english_app_nuanceq)).length,1);
console.error('Course/quiz mock interactions OK');

// 新規コース練習は60ユニット・各4形式。既存教材や保存形式とは独立。
const ce=w.COURSE_EXERCISES, ids=new Set();
for(const u of c.units){
  const qs=ce.forUnit(u.id);
  assert.equal(qs.map(q=>q.kind).join(','),'M,C,L,P');
  for(const q of qs){
    assert.equal(q.unit,u.id);assert(q.prompt.trim());assert(!ids.has(q.id));ids.add(q.id);
    if(q.kind==='P'){assert.equal(q.models.length,2);assert(q.models.every(x=>x.trim()));assert(q.criteria.trim());}
    else{assert.equal(q.options.length,3);assert.equal(new Set(q.options).size,3);assert(q.options.every(x=>x.trim()));assert(q.explain.trim());assert(q.correct>=0&&q.correct<3);if(q.kind==='L')assert(q.stimulus.trim());}
  }
}
assert.equal(ids.size,240);
const lesson=simulate('course.html','?unit=u17');
assert(lesson.element('courseContent').innerHTML.includes('course-exercises.html?unit=u17'));
const ex=simulate('course-exercises.html','?unit=u17'), es=ex.element('ceScreen');
const act=(v)=>es.events.click(ex.event({act:v})), pick=(v)=>es.events.click(ex.event({option:String(v)}));
assert(es.innerHTML.includes('意味・ニュアンス'));pick(0);assert(es.innerHTML.includes('正解！'));act('next');
pick(1);assert(es.innerHTML.includes('ce-wrong'));act('next');
assert(!es.innerHTML.includes('I agree with you on the price'));
act('audio');assert.equal(ex.spoken(),'I agree with you on the price, but not on the date.');
act('transcript');assert(es.innerHTML.includes('I agree with you on the price'));pick(0);act('next');
assert(!es.innerHTML.includes('Communication is important for my new job'));
ex.element('ceDraft').value='My <answer>';act('reveal');assert(es.innerHTML.includes('My &lt;answer&gt;'));assert(es.innerHTML.includes('Communication is important for my new job'));
act('self-review');assert(es.innerHTML.includes('2 / 3 問 正解'));assert(es.innerHTML.includes('文字補助あり：1問'));assert(es.innerHTML.includes('要復習の問題をもう一度'));
act('retry');assert(es.innerHTML.includes('場面に合う表現'));pick(0);act('next');assert(es.innerHTML.includes('リスニング'));pick(0);act('next');act('reveal');act('self-ok');
assert(es.innerHTML.includes('2 / 2 問 正解'));assert(es.innerHTML.includes('自己確認済み'));assert(!es.innerHTML.includes('要復習の問題をもう一度'));
act('restart');assert(es.innerHTML.includes('意味・ニュアンス'));assert.equal(Object.keys(ex.memory).length,0);
console.error('240 course exercises and practice flow OK');

// Seven-step path, distinct practice and check data, local progress and conservative clear.
const sb=w.COURSE_STEP_BANK, newIds=new Set(), cp=w.COURSE_PROGRESS;
for(const u of c.units){
 const qs=sb.forUnit(u.id);
 assert.equal(qs.map(q=>q.kind).join(','),'B,F,T,L');assert.equal(sb.focus(u.id).length,3);
 for(const q of qs){
  assert(!ids.has(q.id)&&!newIds.has(q.id));newIds.add(q.id);assert(q.prompt&&q.explain);
  if(q.kind==='B'){assert(q.chunks.length>=3&&q.chunks.every(x=>x.trim()));}
  else{assert.equal(q.options.length,3);assert.equal(new Set(q.options).size,3);assert(q.options.every(x=>x.trim()));}
  if(q.kind==='F')assert(q.stimulus.includes('___'));
  if(q.kind==='L')assert(q.stimulus&&q.stimulus!==ce.forUnit(u.id).find(x=>x.kind==='L').stimulus);
  if(q.kind==='T')assert(!ce.forUnit(u.id).some(x=>x.options?.includes(q.options[0])));
 }
}
assert.equal(newIds.size,240);
const mem={}, uid='u17';
function unitStep(n,id=uid){
 const f=simulate('course-unit.html','?unit='+id+'&step='+n,mem), screen=f.element('ceScreen');
 return {f,screen,a:v=>screen.events.click(f.event({act:v})),p:v=>screen.events.click(f.event({option:String(v)})),chunk:v=>screen.events.click(f.event({chunk:String(v)}))};
}
let st=unitStep(1);
assert(st.screen.innerHTML.includes('important to＝'));st.a('knowledge');assert(st.screen.innerHTML.includes('確認完了'));assert.equal(cp.state(uid).status[0],'done');
const contextIds=new Set(),ctx=w.COURSE_CONTEXT;
for(const u of c.units){
 const questions=ctx.forUnit(u.id);assert.equal(questions.length,[uid,'u31'].includes(u.id)?8:3);
 for(const q of questions){assert(q.scene&&q.prompt&&q.explain&&q.correct>=0&&q.correct<3);assert.equal(new Set(q.options).size,3);assert(!contextIds.has(q.id));contextIds.add(q.id);if(q.kind==='C')assert.equal(q.meanings.length,3);else assert(q.stimulus);}
}
assert.equal(contextIds.size,190);
st=unitStep(2);assert(st.screen.innerHTML.includes('class="ce-scene-label">場面'));assert(st.screen.innerHTML.includes('話し言葉・書き言葉'));
for(const q of ctx.forUnit(uid)){if(q.kind==='L'){assert(!st.screen.innerHTML.includes(q.stimulus));st.a('audio');assert.equal(st.f.spoken(),q.stimulus);}st.p(q.correct);assert(st.screen.innerHTML.includes('正解！'));if(q.kind==='C')assert(st.screen.innerHTML.includes('表現の違い'));st.a('next');}
assert.equal(cp.state(uid).status[1],'done');
const em=unitStep(2,'u31');assert(em.screen.innerHTML.includes('disappointed'));assert(em.screen.innerHTML.includes('frustrated'));assert(em.screen.innerHTML.includes('devastated'));em.p(1);assert(em.screen.innerHTML.includes('表現の違い'));
st=unitStep(3);assert(!st.screen.innerHTML.includes('I agree with you on the price'));st.a('audio');assert.equal(st.f.spoken(),'I agree with you on the price, but not on the date.');
st.a('transcript');st.p(0);st.a('next');assert.equal(cp.state(uid).status[2],'review');st=unitStep(3);st.a('audio');st.p(0);assert(st.screen.innerHTML.includes('音のつながり・弱形'));st.a('next');assert.equal(cp.state(uid).status[2],'done');
st=unitStep(4);assert(st.screen.innerHTML.includes('ここに英文を組み立てる'));
st.chunk(1);st.a('undo');st.chunk(0);st.chunk(1);st.chunk(2);st.a('check');assert(st.screen.innerHTML.includes('正解！'));st.a('next');st.p(0);st.a('next');assert.equal(cp.state(uid).status[3],'done');
const prod=w.COURSE_PRODUCTION, prodIds=new Set();
for(const u of c.units){
 const qs=prod.forUnit(u.id);assert.equal(qs.length,2);
 for(const q of qs){assert(q.kind==='P'&&q.unit===u.id&&q.prompt&&q.criteria&&q.models.length===1&&q.models[0]);assert(!ids.has(q.id)&&!newIds.has(q.id)&&!prodIds.has(q.id));prodIds.add(q.id);assert(!u.compare.some(x=>x.en===q.models[0]));assert(!u.transfer.examples.includes(q.models[0]));assert(!ce.forUnit(u.id).some(x=>x.models?.includes(q.models[0])));}
 assert.notEqual(qs[0].prompt,qs[1].prompt);
 const free=prod.free(u.id);assert(free.prompt&&free.criteria&&free.examples.length>=1);assert(![u.transfer.prompt,...qs.map(q=>q.prompt)].includes(free.prompt));assert(!prodIds.has(free.id));prodIds.add(free.id);
 assert(free.examples.every(m=>m&&!u.transfer.examples.includes(m)&&!qs.some(q=>q.models.includes(m))&&!u.compare.some(x=>x.en===m)));
 if(free.mode==='audio-first')assert(free.listeningText&&!free.prompt.includes(free.listeningText));

}
assert.equal(prodIds.size,180);
function selfConfirm(t){
 assert(t.screen.innerHTML.includes('data-act="self-ok" disabled'));
 t.a('self-ok');assert(t.screen.innerHTML.includes('data-act="self-ok" disabled'));
 for(let i=0;i<2;i++)t.screen.events.click(t.f.event({check:String(i)}));
 assert(!t.screen.innerHTML.includes('data-act="self-ok" disabled'));t.a('self-ok');
}
st=unitStep(5);st.a('written');assert(st.screen.innerHTML.includes('英文を入力するか'));
st.f.element('ceDraft').value='My <answer>';st.a('written');assert(st.screen.innerHTML.includes('My &lt;answer&gt;'));assert(!st.screen.innerHTML.includes('ceDraft'));st.a('model0');assert.equal(st.f.spoken(),ce.forUnit(uid).find(x=>x.kind==='P').models[0]);selfConfirm(st);
assert(st.screen.innerHTML.includes(prod.forUnit(uid)[0].prompt));
st.a('spoken');selfConfirm(st);assert.equal(cp.state(uid).status[4],'done');assert(st.screen.innerHTML.includes('2 / 2 問'));
assert(!JSON.stringify(mem).includes('My <answer>'));
st=unitStep(6);assert(st.screen.innerHTML.includes('趣味が自分にとって'));st.a('could-not');assert(!st.screen.innerHTML.includes('data-act="self-ok"'));st.a('self-ok');assert(st.screen.innerHTML.includes('回答例を見て練習'));st.a('self-review');assert(st.screen.innerHTML.includes(prod.forUnit(uid)[1].prompt));st.a('spoken');selfConfirm(st);assert(st.screen.innerHTML.includes('複合応用'));const aq=w.COURSE_APPLICATION.forUnit(uid)[0];assert(!st.screen.innerHTML.includes(aq.models[0]));assert(!st.screen.innerHTML.includes(aq.basic));st.a('spoken');assert(st.screen.innerHTML.includes('基本表現と比べる'));assert(st.screen.innerHTML.includes(aq.basic));assert(st.screen.innerHTML.includes('発展させるポイント'));selfConfirm(st);assert.equal(cp.state(uid).status[5],'review');
const audioProd=unitStep(6,'u27');audioProd.a('spoken');assert(audioProd.screen.innerHTML.includes('先に英文を聞いて'));audioProd.a('audio');audioProd.a('spoken');selfConfirm(audioProd);audioProd.a('spoken');selfConfirm(audioProd);audioProd.a('spoken');selfConfirm(audioProd);assert.equal(cp.state('u27').status[5],'done');

// A and B have distinct question IDs and content; one completed set is insufficient.
const tb=w.COURSE_TEST_BANK, rv=w.COURSE_REVIEW, added=new Set();
for(const u of c.units){
 const a=tb.forUnit(u.id,'A'), b=tb.forUnit(u.id,'B');
 assert.equal(a.map(q=>q.kind).join(','),'F,T,L');assert.equal(b.map(q=>q.kind).join(','),'F,T,L');
 assert.equal(new Set([...a,...b].map(q=>q.id)).size,6);
 for(const q of [...a,...b]){
  assert(q.prompt&&q.explain);assert(q.options.every(Boolean));assert.equal(new Set(q.options).size,3);
  if(q.id.includes('-check-')){assert(!ids.has(q.id)&&!newIds.has(q.id)&&!added.has(q.id));added.add(q.id);}
 }
 assert.notEqual(a[0].stimulus,b[0].stimulus);assert.notEqual(a[1].options[0],b[1].options[0]);assert.notEqual(a[2].stimulus,b[2].stimulus);
}
assert.equal(added.size,240);
for(const u of c.units){const [q]=w.COURSE_CONTRAST.forUnit(u.id);assert(q.prompt&&q.explain&&q.options.length===3&&q.options.every(Boolean)&&new Set(q.options).size===3);assert(!added.has(q.id)&&!ids.has(q.id)&&!newIds.has(q.id));added.add(q.id);}
assert.equal(added.size,300);
function doTest(set,opts={}){
 let t=unitStep(7);
 assert(t.screen.innerHTML.includes('セット '+set));
 t.p(opts.failF?1:0);assert(!t.screen.innerHTML.includes('正解！'));t.a('next');
 t.p(0);t.a('next');
 assert(!t.screen.innerHTML.includes(tb.forUnit(uid,set)[2].stimulus));
 if(opts.skip)t.a('skip-audio');else{t.a('audio');assert.equal(t.f.spoken(),tb.forUnit(uid,set)[2].stimulus);t.p(0);}
 t.a('next');return t;
}
st=doTest('A',{skip:true});assert.equal(cp.state(uid).status[6],'review');assert(!cp.state(uid).clear);assert(st.screen.innerHTML.includes('復習する：聞く'));
st=doTest('B');assert.equal(rv.state(uid).passes,1);assert.equal(cp.state(uid).status[6],'review');assert(st.screen.innerHTML.includes('このセット合格'));
st=doTest('A');assert.equal(rv.state(uid).passes,2);assert.equal(cp.state(uid).status[6],'done');assert(!cp.state(uid).clear);assert(st.screen.innerHTML.includes('全7ステップ'));
st=unitStep(6);st.a('spoken');selfConfirm(st);st.a('spoken');selfConfirm(st);st.a('spoken');selfConfirm(st);assert(cp.state(uid).clear);assert.equal(cp.state(uid).done,7);
st=doTest('B');assert(st.screen.innerHTML.includes('ユニットクリア'));assert(st.screen.innerHTML.includes('u18&step=1'));
const resume=simulate('course.html','?unit=u17',mem);
assert(resume.element('courseContent').innerHTML.includes('7 / 7 ステップ確認済み'));
assert(resume.element('courseContent').innerHTML.includes('2 / 2セット確認済み'));
assert.deepEqual(Object.keys(mem).sort(),['english_app_course_review_v1','english_app_course_steps_v1']);
assert.equal(cp.state('u18').done,0);
// Deterministic calendar and immediate retry: cannot extend a future due date.
const day=20000, clean=[{kind:'F',ok:true},{kind:'T',ok:true},{kind:'L',ok:true}];
assert.equal(rv.record('u18','A',clean,day).due,day);
assert.equal(rv.record('u18','B',clean,day).due,day+1);
assert.equal(rv.record('u18','A',clean,day).due,day+1);
assert.equal(rv.record('u18','B',clean,day+1).due,day+4);
const wrong=[{kind:'F',ok:false},{kind:'T',ok:true},{kind:'L',ok:true}];
assert.equal(rv.record('u18','A',wrong,day+2).due,day+2);
assert.equal(rv.state('u18',day+2).weak.join(','),'F');
assert(rv.dueUnits(c.units,cp,day+2).some(x=>x.id==='u18'&&x.step===7));
cp.record('u19',7,'done');assert(rv.dueUnits(c.units,cp,day).some(x=>x.id==='u19'&&x.reason==='新版テストで再確認'));
console.error('60 seven-step paths, 240 additional test problems, alternate tests and review intervals OK');

// 60ユニットの反復学習：2型×4例、型なしでの順序変更、ヒント付きと自力回答の区別。
const fl=w.COURSE_FLUENCY, flIds=new Set();
for(const u of c.units){
 const frames=fl.forUnit(u.id);assert.equal(frames.length,2);
 const models=new Set();
 for(const f of frames){
  assert(f.frame.includes('%')&&f.note&&(!f.related||w.PT.byId(f.related)));
  assert.equal(f.examples.length,4);
  for(const q of f.examples){assert(q.ja&&q.en&&!/undefined|%/.test(q.en));assert(!flIds.has(q.id)&&!models.has(q.en));flIds.add(q.id);models.add(q.en);}
 }
}
assert.equal(flIds.size,480);
const flUnit=simulate('course-fluency.html','?unit=u17'), flScreen=flUnit.element('flScreen'), flAct=a=>flScreen.events.click(flUnit.event({act:a}));
assert(flScreen.innerHTML.includes('16回'));assert(flScreen.innerHTML.includes('高速反復30回'));assert(flScreen.innerHTML.includes('pattern.html?auto=1'));assert(!flScreen.innerHTML.includes('Trust is important to me.'));
flAct('full');assert(flScreen.innerHTML.includes('1周目：型あり'));assert(flScreen.innerHTML.includes('［入れ替え］'));assert(!flScreen.innerHTML.includes('Trust is important to me.'));
flAct('reveal');assert(flScreen.innerHTML.includes('Trust is important to me.'));flAct('audio');assert.equal(flUnit.spoken(),'Trust is important to me.');flAct('next');
for(let i=1;i<8;i++){flAct('reveal');flAct('next');}
assert(flScreen.innerHTML.includes('次は、型を見ずに'));flAct('second');
assert(flScreen.innerHTML.includes('ヒントなし'));assert(!flScreen.innerHTML.includes('［入れ替え］'));
flAct('hint');assert(flScreen.innerHTML.includes('［入れ替え］'));flAct('reveal');assert(!flScreen.innerHTML.includes('data-act="quick"'));flAct('quick');assert(flScreen.innerHTML.includes('要復習として次へ'));flAct('weak');
flAct('reveal');flAct('slow');
for(let i=2;i<8;i++){flAct('reveal');flAct('quick');}
assert(flScreen.innerHTML.includes('6 / 8 問'));assert(flScreen.innerHTML.includes('苦手だけ再挑戦（2問）'));
flAct('retry');assert(flScreen.innerHTML.includes('苦手だけ再挑戦'));flAct('reveal');flAct('quick');flAct('reveal');flAct('quick');
assert(flScreen.innerHTML.includes('8 / 8 問'));assert(flScreen.innerHTML.includes('初回 6 / 8 問'));assert(flScreen.innerHTML.includes('苦手の再挑戦 1 周'));
assert.deepEqual(Object.keys(flUnit.memory),['learning-english-preview.speaking.v1']);
flAct('menu');flAct('prior');assert(flScreen.innerHTML.includes('1 / 16'));assert(!flScreen.innerHTML.includes('［入れ替え］'));
const firstFl=simulate('course-fluency.html','?unit=u01');
assert(!firstFl.element('flScreen').innerHTML.includes('前のユニットと混ぜて'));
assert(lesson.element('courseContent').innerHTML.includes('course-fluency.html?unit=u17'));
console.error('480 fluency examples, guided/mixed rounds, retry and related pattern links OK');

// 新しい型は既存の練習と同じID・スロット仕様。コース上で直接対応する。
const supplements=w.PT.PATTERNS.filter(p=>p.courseUnit);
assert.equal(supplements.length,60);assert.equal(w.PT.PATTERNS.length,267);
for(const p of supplements){assert(c.byId(p.courseUnit));assert.equal(p.slots.length,5);assert(p.note);assert(p.slots.every(sl=>sl.length===2&&sl.every(Boolean)&&w.PT.jaOf(p,sl)&&w.PT.sentence(p,sl[1])));assert(items.some(x=>x.source==='pattern'&&x.id===p.id&&x.unit===p.courseUnit&&x.status==='direct'));}
assert.equal(new Set(w.PT.PATTERNS.map(p=>p.id)).size,267);
const fast=simulate('course-fluency.html','?unit=u31'), fsc=fast.element('flScreen'),fa=a=>fsc.events.click(fast.event({act:a}));
fa('speed2');assert(fsc.innerHTML.includes('1 / 30'));assert.equal([...fast.timers.values()][0].ms,2000);
fa('fast-pause');assert.equal(fast.timers.size,0);fa('fast-pause');fast.tick();assert(fsc.innerHTML.includes('言えた・次へ'));
fa('fast-weak');assert(fsc.innerHTML.includes('2 / 30'));fa('fast-reveal');fa('fast-ok');assert(fsc.innerHTML.includes('3 / 30'));
for(let i=2;i<30;i++){fast.tick();fast.tick();}
assert(fsc.innerHTML.includes('30回の発話機会'));assert(fsc.innerHTML.includes('要復習：2回'));assert(fsc.innerHTML.includes('未評価：28回'));assert.equal(fast.timers.size,0);
fa('fast-retry');assert(fsc.innerHTML.includes('1 / 2'));fast.tick();fa('fast-ok');fast.tick();fa('fast-ok');assert(fsc.innerHTML.includes('言えた（自己確認）：2回'));
assert.deepEqual(Object.keys(fast.memory),['learning-english-preview.speaking.v1']);
console.error('190 contextual questions, 60 additional patterns, timed mixed drills and retry OK');

assert.equal(items.filter(x=>x.source==='pattern'&&x.status==='direct').length,267);
fa('menu');fa('fast-past');assert(fsc.innerHTML.includes('1 / 30'));assert.equal([...fast.timers.values()][0].ms,3000);fa('fast-stop');assert.equal(fast.timers.size,0);

// 追加: 全ユニットの音声反応・型の変形。独立した固定問題で、進捗保存を変えない。
const react=w.COURSE_RESPONSE, transform=w.COURSE_TRANSFORM, dialogueIds=new Set();
for(const u of c.units){
 const a=react.forUnit(u.id), b=transform.forUnit(u.id);assert.equal(a.length,2);assert.equal(b.length,3);
 for(const q of [...a,...b]){assert.equal(q.unit,u.id);assert(q.model&&q.criteria&&q.id);assert(!dialogueIds.has(q.id));dialogueIds.add(q.id);}
 for(const q of a){assert(q.audio&&q.scene&&q.model!==q.audio);}
 for(const q of b){assert(q.seed&&q.prompt&&q.model!==q.seed);}
 assert.equal(new Set(a.map(q=>q.audio)).size,2);assert.equal(new Set(b.map(q=>q.prompt)).size,3);
}
assert.equal(dialogueIds.size,300);
let spokenUtterance=null;
w.SpeechSynthesisUtterance=function(text){this.text=text;};
w.speechSynthesis={cancel(){},resume(){},getVoices(){return [];},speak(u){spokenUtterance=u;}};
const dialogue=simulate('course-dialogue.html','?unit=u31&mode=react'), ds=dialogue.element('drScreen'), da=a=>ds.events.click(dialogue.event({act:a}));
assert(ds.innerHTML.includes('このユニット（2問）'));da('start');
const [r1,r2]=react.forUnit('u31'), html=s=>s.replace(/'/g,'&#39;');
assert(!ds.innerHTML.includes(html(r1.audio)));assert(!ds.innerHTML.includes(html(r1.model)));
da('answered');assert(!ds.innerHTML.includes(html(r1.model)));da('play');assert.equal(spokenUtterance.text,r1.audio);assert(ds.innerHTML.includes('相手が話しています'));
const stale=spokenUtterance;da('stop-audio');stale.onend();assert(!ds.innerHTML.includes('今、英語で返答しよう'));
da('play');spokenUtterance.onend();assert(ds.innerHTML.includes('今、英語で返答しよう'));assert(!ds.innerHTML.includes(html(r1.audio)));da('answered');assert(ds.innerHTML.includes(html(r1.audio))&&ds.innerHTML.includes(html(r1.model)));da('quick');
assert(!ds.innerHTML.includes(html(r2.audio)));da('play');spokenUtterance.onerror();assert(ds.innerHTML.includes('音声を再生できませんでした'));da('transcript');assert(ds.innerHTML.includes(html(r2.audio)));da('answered');da('quick');
assert(ds.innerHTML.includes('0 / 2'));assert(ds.innerHTML.includes('要復習だけ再挑戦（2問）'));assert.deepEqual(Object.keys(dialogue.memory),['learning-english-preview.speaking.v1']);
assert.equal(Object.keys(JSON.parse(dialogue.memory['learning-english-preview.speaking.v1'])).length,2);
da('retry');da('play');spokenUtterance.onend();da('answered');da('quick');da('play');spokenUtterance.onend();da('answered');da('quick');
assert(ds.innerHTML.includes('2 / 2'));assert(ds.innerHTML.includes('初回：0 / 2'));
da('menu');da('mixed');assert(ds.innerHTML.includes('1 / 6'));da('stuck');da('quick');assert(ds.innerHTML.includes('要復習・次へ'));da('weak');assert(ds.innerHTML.includes('2 / 6'));
delete w.speechSynthesis;delete w.SpeechSynthesisUtterance;
const noAudio=simulate('course-dialogue.html','?unit=u01&mode=react'), ns=noAudio.element('drScreen'),na=a=>ns.events.click(noAudio.event({act:a}));
na('start');na('play');assert(ns.innerHTML.includes('音声を再生できませんでした'));na('transcript');assert(ns.innerHTML.includes('文字補助あり'));na('menu');
const variation=simulate('course-dialogue.html','?unit=u17&mode=transform'), vs=variation.element('drScreen'), va=a=>vs.events.click(variation.event({act:a}));
va('start');assert(vs.innerHTML.includes('Music is important to me.'));assert(!vs.innerHTML.includes('回答例</h3>'));
va('answered');assert(vs.innerHTML.includes('確認する点'));va('quick');va('stuck');va('weak');va('answered');va('slow');
assert(vs.innerHTML.includes('1 / 3'));assert(vs.innerHTML.includes('要復習だけ再挑戦（2問）'));va('retry');va('answered');va('quick');va('answered');va('quick');assert(vs.innerHTML.includes('3 / 3'));
assert.deepEqual(Object.keys(variation.memory),['learning-english-preview.speaking.v1']);
console.error('120 audio response questions, 180 transformation questions, audio gating and retry OK');

// 発話復習はユニットテストの復習や既存の型記録と別管理。
const sr=w.SPEAKING_REVIEW, srKey='learning-english-preview.speaking.v1';
const oldMemory={english_app_course_review_v1:'{}',english_app_store:'unchanged'};
const memory32={...oldMemory};
simulate('course.html','',memory32);
const frame32=w.COURSE_FLUENCY.forUnit('u17')[0];
const mark32=(day,quick)=>sr.record('frame',frame32.id,0,quick,day);
mark32(100,true);assert.deepEqual(memory32,oldMemory);
mark32(100,false);mark32(100,true);
assert.equal(sr.schedule(100).next.due,101);
let testDay=101;
for(const gap of [3,7,14,30]){
 assert.equal(sr.schedule(testDay).due.length,1);
 mark32(testDay,true);mark32(testDay,true);
 assert.equal(sr.schedule(testDay).next.due,testDay+gap);
 assert.equal(sr.schedule(testDay+gap-1).due.length,0);
 testDay+=gap;
}
mark32(testDay,true);assert.equal(sr.schedule(testDay).next,undefined);
assert.equal(sr.schedule(testDay+100).due.length,0);
mark32(202,false);mark32(205,true);mark32(206,false);
assert.equal(sr.schedule(206).next.due,207);
const dueCourse=simulate('course.html','',memory32);
assert(dueCourse.element('speakingPlan').innerHTML.includes('型の反復（1件）'));
const dueFl=simulate('course-fluency.html','?review=1',memory32);
assert(dueFl.element('flScreen').innerHTML.includes(frame32.examples[1].ja));
for(const act of ['reveal','quick'])dueFl.element('flScreen').events.click(dueFl.event({act}));
assert.equal(sr.schedule().next.stage,1);
assert.equal(sr.schedule().due.length,0);
const legacy32=w.PT.PATTERNS[0];
sr.record('frame','pt-'+legacy32.id,0,false,1);
const dueLegacy=simulate('course-fluency.html','?review=1',memory32);
assert(dueLegacy.element('flScreen').innerHTML.includes(w.PT.jaOf(legacy32,legacy32.slots[1])));
for(const mode of ['react','transform']){
 const qs=(mode==='react'?react:transform).forUnit('u31');
 sr.record(mode,qs[1].id,0,false,10);
 const sim=simulate('course-dialogue.html','?review=1&mode='+mode,memory32), scr=sim.element('drScreen');
 assert(scr.innerHTML.includes('1 / 1'));assert(!scr.innerHTML.includes(html(qs[1].model)));
 for(const act of ['stuck','weak'])scr.events.click(sim.event({act}));
 assert(!sr.schedule().due.some(x=>x.mode===mode));
 assert(sim.element('speakingPlan').innerHTML.includes('次回の予定'));
}
assert.equal(memory32.english_app_store,'unchanged');
assert.equal(memory32.english_app_course_review_v1,'{}');
assert.equal(Object.keys(memory32).length,3);
assert(Object.keys(JSON.parse(dialogue.memory[srKey])).includes('react:'+r2.id));
assert([1,2].includes(Object.keys(JSON.parse(fast.memory[srKey])).length));
for(const u of c.units.slice(0,12))sr.record('transform',transform.forUnit(u.id)[0].id,0,false,1);
assert(simulate('course-dialogue.html','?review=1&mode=transform',memory32).element('drScreen').innerHTML.includes('1 / 10'));
const broken32={[srKey]:'{'};
assert(simulate('course.html','',broken32).element('speakingPlan').innerHTML.includes('読み書きできません'));
mark32(100,false);assert.equal(broken32[srKey],'{');
console.error('Independent speaking review: retirement, lapse, rotations, legacy patterns, audio, limits and storage failure OK');

// 意図別の発話。別場面でも同じ意図を取り出せた時だけ復習を進める。
const tones=w.COURSE_TONE, intentIds=new Set();
let writtenCount=0;
for(const u of c.units){
 const groups=tones.groups(u.id);
 assert(groups.length>=2&&groups.length%2===0);
 for(const [i,group] of groups.entries()){
  assert.equal(group.length,2);const [a,b]=group;
  assert(!intentIds.has(a.id));intentIds.add(a.id);
  assert.equal(a.id,b.id);assert.equal(a.prompt,b.prompt);assert.notEqual(a.scene,b.scene);assert.notEqual(a.model,b.model);
  for(const [slot,q] of group.entries()){
   const other=groups[i^1][slot];
   assert.equal(q.unit,u.id);assert.equal(q.slot,slot);assert.equal(q.scene,other.scene);
   assert.equal(q.other,other.model);assert.notEqual(q.model,q.other);assert.equal(q.otherGoal,other.prompt);
   assert(q.criteria&&q.prompt&&q.model&&q.scene);
   const item=tones.written(q);if(item){assert(item.title&&item.en&&item.note);writtenCount++;}
  }
 }
}
assert.equal(intentIds.size,128);assert.equal(writtenCount,60);
assert(course.element('courseContent').innerHTML.includes('mode=tone'));
const toneMemory={...oldMemory};
function toneScreen(query,mem=toneMemory){
 const e=simulate('course-dialogue.html',query,mem), el=e.element('drScreen');
 return {act:(...actions)=>actions.forEach(act=>el.events.click(e.event({act}))),view:()=>el.innerHTML};
}
const t33=toneScreen('?unit=u31&mode=tone');
assert(t33.view().includes('このユニット（8問）'));
t33.act('pace','start');
const before=t33.view();
assert(!before.includes('class="dr-model" lang="en"'));assert(!before.includes('書くときは'));
const selected=tones.forUnit('u31').find(q=>before.includes(q.prompt));
assert(selected);t33.act('answered');
assert(t33.view().includes(html(selected.model))&&t33.view().includes(html(selected.other)));
assert(t33.view().includes('書くときは')&&t33.view().includes('5秒'));
t33.act('slow');
for(let i=1;i<8;i++)t33.act('answered','quick');
assert(t33.view().includes('要復習だけ再挑戦（1問）'));
t33.act('retry','answered','quick');assert(t33.view().includes('8 / 8'));
const saved=JSON.parse(toneMemory[srKey]);
assert.equal(Object.keys(saved).length,1);
assert.equal(saved['tone:'+selected.id].slot,0);
t33.act('switch-scene');
assert(tones.forUnit('u31',1).some(q=>t33.view().includes(q.scene)));
t33.act('menu','mixed');assert(t33.view().includes('1 / 12'));
const other33=tones.groups('u31').find(g=>g[0].id===selected.id)[1];
const tomorrow=saved['tone:'+selected.id].due;
sr.record('tone',selected.id,0,true,tomorrow);assert.equal(sr.schedule(tomorrow).due.length,1);
sr.record('tone',selected.id,0,false,tomorrow-2);
assert(simulate('course.html','',toneMemory).element('speakingPlan').innerHTML.includes('review=1&amp;mode=tone'));
const due33=toneScreen('?mode=tone&review=1');
assert(due33.view().includes(other33.scene)&&due33.view().includes(selected.prompt));
assert(!due33.view().includes('class="dr-model" lang="en"'));
due33.act('answered','quick');assert.equal(sr.schedule().next.stage,1);
assert.equal(sr.schedule().next.slot,1);assert.equal(sr.schedule().next.due,tomorrow+2);
sr.record('tone',selected.id,1,false,tomorrow-2);
const again33=toneScreen('?mode=tone&review=1');
assert(again33.view().includes(selected.scene));again33.act('stuck','quick');assert(again33.view().includes('要復習・次へ'));again33.act('weak');
assert.equal(sr.schedule().next.stage,0);assert.equal(sr.schedule().next.due,tomorrow);
assert.equal(toneMemory.english_app_store,'unchanged');assert.equal(toneMemory.english_app_course_review_v1,'{}');
assert.equal(Object.keys(toneMemory).length,3);
console.error('128 tone goals, 256 prompts, contrast after speaking, mixed/retry and spaced transfer OK');

// Guided flow and voice helper: the cursor lives separately from existing records.
const nav34={};
let flow34=simulate('course-unit.html','?unit=u01&step=1&flow=1',nav34);
const u34=flow34.element('ceScreen');
u34.events.click(flow34.event({act:'knowledge'}));
assert.equal(cp.cursor('u01'),2);
assert(u34.innerHTML.includes('step=2'));
flow34=simulate('course-dialogue.html','?unit=u01&mode=tone&flow=1',nav34);
const d34=flow34.element('drScreen');
assert(d34.innerHTML.includes('data-act="mic"'));
flow34.element('drDraft').value='I made you pancakes.';
d34.events.click(flow34.event({act:'answered'}));
assert(d34.innerHTML.includes('自分の回答')&&d34.innerHTML.includes('I made you pancakes.'));
d34.events.click(flow34.event({act:'quick'}));
d34.events.click(flow34.event({act:'answered'}));
d34.events.click(flow34.event({act:'quick'}));
assert.equal(cp.cursor('u01'),3);
assert(d34.innerHTML.includes('step=3'));
assert(d34.innerHTML.includes('全問完了')&&d34.innerHTML.includes('回答例')&&d34.innerHTML.includes('もう一度練習する'));
assert(d34.innerHTML.includes('aria-valuenow="2"')&&!d34.innerHTML.includes('今回の結果'));
assert(d34.innerHTML.includes('class="dr-scene-label">場面')&&d34.innerHTML.includes('class="dr-prompt-label">伝えたいこと'));
const saved36=JSON.stringify(nav34);
d34.events.click(flow34.event({act:'weak'}));assert.equal(JSON.stringify(nav34),saved36);
d34.events.click(flow34.event({act:'repeat'}));assert.equal(cp.cursor('u01'),'tone');assert(d34.innerHTML.includes('1 / 2')&&!d34.innerHTML.includes('全問完了'));

const f34=simulate('course-fluency.html','?unit=u01&flow=1',nav34);
assert(f34.element('flScreen').innerHTML.includes('1 / 30'));
assert.equal(cp.cursor('u01'),'fast');
const resume34=simulate('course.html','?unit=u01',nav34);
assert(resume34.element('courseContent').innerHTML.includes('course-fluency.html?unit=u01&flow=1'));
assert(resume34.element('courseContent').innerHTML.includes('続きから'));
const test34=simulate('course-unit.html','?unit=u01&step=7');
const q34=test34.element('ceScreen');q34.events.click(test34.event({option:'1'}));
assert(q34.innerHTML.includes('ce-selected')&&q34.innerHTML.includes('data-option="1" aria-pressed="true"'));
assert(!q34.innerHTML.includes('ce-correct'));
console.error('Guided navigation, separate cursor, transcript feedback and test selection OK');

// Compound application: every unit has a novel scene, two distinct models, a debrief, and a basic-form contrast.
const app35=w.COURSE_APPLICATION, ids35=new Set(), scenes35=new Set();
for(const u of c.units){
 const qs=app35.forUnit(u.id);
 assert.equal(qs.length,u.id==='u37'?3:1);
 for(const q of qs){
  assert.equal(q.unit,u.id);assert.equal(q.kind,'P');
  assert(q.scene&&q.prompt&&q.criteria&&q.explain&&q.basic);
  assert(q.models.length===2&&q.models.every(m=>m&&m!==q.basic));
  assert.notEqual(q.models[0],q.models[1]);assert(!ids35.has(q.id));ids35.add(q.id);
  assert(!scenes35.has(q.scene));scenes35.add(q.scene);
  assert(![u.transfer.prompt,...prod.forUnit(u.id).map(x=>x.prompt),prod.free(u.id).prompt].includes(q.prompt));
 }
}
assert.equal(app35.count,62);assert.equal(ids35.size,62);
const know35=unitStep(1,'u37');
assert(know35.screen.innerHTML.includes('無生物主語'));
know35.a('subject0');assert.equal(know35.f.spoken(),'The news made me happy.');
const subj35=unitStep(6,'u37');
for(let i=0;i<2;i++){subj35.a('spoken');selfConfirm(subj35);}
for(const q of app35.forUnit('u37')){
 assert(subj35.screen.innerHTML.includes(q.scene));
 assert(!subj35.screen.innerHTML.includes(q.basic));
 subj35.a('spoken');assert(subj35.screen.innerHTML.includes(q.basic));
 subj35.a('model1');assert.equal(subj35.f.spoken(),q.models[1]);
 selfConfirm(subj35);
}
assert(subj35.screen.innerHTML.includes('5 / 5 問'));
assert.equal(cp.state('u37').status[5],'done');
const free35=simulate('course.html','?unit=u37&mode=practice');
assert(free35.element('courseContent').innerHTML.includes('5問・結果を保存'));
console.error('62 compound application tasks, hidden models, inanimate-subject practice and progress OK');
