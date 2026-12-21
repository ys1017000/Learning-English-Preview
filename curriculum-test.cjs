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
function simulate(file,query){
  const elements=new Map(), docEvents={};let spoken='';
  function element(id){
    if(!elements.has(id))elements.set(id,{id,innerHTML:'',value:'',hidden:false,disabled:false,attrs:{},events:{},
      setAttribute(k,v){this.attrs[k]=v;}, addEventListener(k,f){this.events[k]=f;}});
    return elements.get(id);
  }
  const memory={};
  const env=vm.createContext({window:w,document:{getElementById:element,addEventListener:(k,f)=>docEvents[k]=f},location:{search:query},
    URLSearchParams,console,localStorage:{getItem:k=>memory[k]||null,setItem:(k,v)=>memory[k]=v},
    EA:{esc:s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;'),
      speak:s=>spoken=s,updateStreakBadge(){},dateKey:()=> '2026-12-21',getStore:()=>({history:{}}),saveStore(){},nuanceFor:()=>false}});
  w.scrollTo=()=>{};
  const raw=fs.readFileSync(__dirname+'/'+file,'utf8');
  const inline=[...raw.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g)].map(x=>x[1]).filter(x=>x.trim());
  inline.forEach(x=>vm.runInContext(x,env,{filename:file,timeout:1000}));
  const event=dataset=>({target:{closest:()=>({dataset,setAttribute(){},hasAttribute:x=>Object.keys(dataset).includes(x.replace('data-',''))})},stopPropagation(){}});
  return {element,docEvents,event,memory,spoken:()=>spoken};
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
assert(!audio.element('courseContent').innerHTML.includes('Could you send it to me?'));
audio.element('courseContent').events.click(audio.event({action:'listen'}));
assert.equal(audio.spoken(),'Could you send it to me?');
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
