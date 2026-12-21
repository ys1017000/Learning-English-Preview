/* 新規コースの記録のみ。旧キー、既存表現ID・slot・復習日付は維持する。 */
(function(){
'use strict';
const d=window.LEARNING_COURSE_DATA,key='learning-english-preview.learning-course.v1',revision=2;
const stages={
 expression:[['learn','表現を知る','意味・型・自然な組み合わせ'],['recall','語句を思い出す','英文の空欄を自力で埋める'],['contrast','似た表現を比べる','意図・前置詞・自然な語の選択'],['build','語順を組み立てる','別の英文で文の組み立て']],
 speaking:[['fast','型の高速反復','型指定→語句ヒントで異なる英文を発話'],['nuance','伝え方を使い分ける','場面に合わせ自分で英文を作る'],['listen','聞き取り（意味理解）','似た意味から聞き分ける'],['react','聞いて英語で返す','訳さず会話に反応する'],['transfer','初めての場面で応用','理由・意見・提案などを自分で組み合わせる'],['check','混合定着チェック','未出の英文・既習表現で確認']]
};
const oldListen=['listen','聞いて分かる（旧練習）','音声の聞き分け'];
const relatedSpec=s=>{
 const match=typeof s==='string'&&s.match(/^(all|learned|[a-z-]+)-(10|20|30)$/);
 return match&&(match[1]==='all'||match[1]==='learned'||d.byId(match[1]))?{target:match[1],count:Number(match[2])}:null;
};
const validStage=(m,s)=>!!((m==='related'&&relatedSpec(s))||stages[m]?.some(x=>x[0]===s)||(m==='expression'&&s==='listen'));
const stageInfo=(m,s)=>m==='related'&&relatedSpec(s)?[s,'関連表現の発話','短文を自力で思い出す']:stages[m]?.find(x=>x[0]===s)||(m==='expression'&&s==='listen'?oldListen:null);
// 学習する型の許容範囲を示す。例文によって人を置かない形・派生形も使う。
const fullHints={
 'make-food':'make + 食べ物・飲み物','make-person':'make 人 物 / make 物 for 人','buy-for':'buy 人 物 / buy 物 for 人',
 'give-hand':'give 人 a hand','send':'send 人 物 / send 物 to 人','tell':'tell 人 内容 / about 内容 / to do / wh節',
 'say':'say + 内容（人は to 人）','ask':'ask 人 about / for / to do / if・wh節','show':'show 人 物 / show 物 to 人 / show 人 wh語 + to do',
 'bring':'bring 物 / bring 人 物 / bring 物 to 場所','pick-up':'pick 人 up / pick up 人','care':'take care of 人・物',
 'be-ready':'be / get ready（for / to）','be-late':'be late / run late / 動詞 + late','be-worried':'be worried about / worry about',
 'work-on':'work on / work in','feel-like':'feel like + 名詞 / -ing または feel + 形容詞','have-time':'have time / make time（for / to）/ have a minute'
};
const wordHints={'make-food':'make','make-person':'make','buy-for':'buy','give-hand':'give','send':'send','tell':'tell','say':'say','ask':'ask','show':'show','bring':'bring','pick-up':'pick','care':'care','be-ready':'ready','be-late':'late','be-worried':'worry','work-on':'work','feel-like':'feel','have-time':'have / time'};
function speechHint(mode,stage,session,item){
 if(item?.kind!=='fast'||mode!=='speaking'||stage!=='fast')return {level:'none',text:''};
 const earlier=session.items.slice(0,session.pos).some(x=>x.target===item.target&&x.kind==='fast');
 const level=earlier?'word':'pattern';
 return {level,text:(earlier?wordHints:fullHints)[item.target]||d.byId(item.target).en};
}
const labels={recall:'語句の想起',contrast:'似た表現の選択',listen:'聞き取り',build:'語順',fast:'瞬間発話',nuance:'ニュアンス',react:'会話反応',transfer:'応用',related:'関連表現の発話'};
const intervals=[1,3,7,14,30];
const today=()=>{const x=new Date();return Date.UTC(x.getFullYear(),x.getMonth(),x.getDate())/86400000;};
const empty=()=>({records:{},sessions:{},finished:{},seen:{},recent:{},order:{}});
let failed=false,blocked=false;
function load(){
 try{
  const raw=localStorage.getItem(key);if(raw===null){blocked=false;return empty();}
  const s=JSON.parse(raw);if(!s||Object.keys(empty()).some(k=>!s[k]||typeof s[k]!=='object'||Array.isArray(s[k])))throw Error('invalid');
  blocked=false;return s;
 }catch(e){failed=true;blocked=true;return null;}
}
function save(s){if(!s||blocked)return false;try{localStorage.setItem(key,JSON.stringify(s));failed=false;return true;}catch(e){failed=true;return false;}}
function shuffle(a,rng=Math.random){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
// 語順タイルは教材の原文を変更せず、文頭由来の大文字・文末記号だけを隠す。
const wordIntrinsicCase=new Set(['I','Dad','Mom','Mum','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday','January','February','March','April','June','July','August','September','October','November','December','English','Japanese']);
function wordTiles(en,keepCase=[]){
 const proper=new Set([...wordIntrinsicCase,...keepCase]);let start=true;
 return en.trim().split(/\s+/).filter(Boolean).map((raw,i)=>{
  // 文中のコンマ・ハイフン・短縮形・引用符は残す。文末記号だけ取り除く。
  const abbreviation=/^(?:Mr|Mrs|Ms|Dr|Prof|St)\.$|^(?:[A-Z]\.){2,}$/.test(raw);
  const end=!abbreviation&&/[.!?]+(?=["”’')\]]*$)/.test(raw);
  let word=end?raw.replace(/[.!?]+(?=["”’')\]]*$)/,''):raw;
  const bare=word.replace(/^["“'‘([{]+/,'').replace(/[,;:"”')\]]+$/,'');
  const intrinsic=abbreviation||proper.has(bare)||/^I(?:['’][a-z]+)?$/.test(bare)||/[A-Z].*[A-Z]/.test(bare);
  if(start&&!intrinsic)word=word.replace(/^(["“'‘([{]*)([A-Z])/,(_,prefix,c)=>prefix+c.toLowerCase());
  start=end;
  return {i,word};
 });
}
function wordSequence(tiles,ids){
 const byId=new Map(tiles.map(t=>[t.i,t.word]));
 return ids.map(i=>byId.get(i));
}
function wordOrderCorrect(tiles,ids){
 if(ids.length!==tiles.length||new Set(ids).size!==ids.length)return false;
 const canonical=tiles.slice().sort((a,b)=>a.i-b.i).map(t=>t.word);
 return wordSequence(tiles,ids).every((word,i)=>word===canonical[i]);
}
function moveWord(ids,id,index){
 if(!ids.includes(id)||!Number.isInteger(index)||index<0||index>=ids.length)return ids.slice();
 const result=ids.filter(x=>x!==id);result.splice(index,0,id);return result;
}
function shuffledWords(tiles,rng=Math.random){
 const out=shuffle(tiles,rng);
 if(out.length>1&&wordOrderCorrect(tiles,out.map(t=>t.i))){
  const other=out.findIndex(t=>t.word!==out[0].word);
  if(other>0)[out[0],out[other]]=[out[other],out[0]];
 }
 return out;
}
const sk=(mode,stage,unit='u01')=>mode==='review'||unit==='u01'?mode+':'+stage:mode+':'+stage+':'+unit;
const unitOf=t=>t?.unit||'u01';
function example(item){
 if(!item)return null;
 const t=d.byId(item.target);
 if(!t)return null;
 if(item.kind==='nuance')return d.nuances.filter(q=>q.target===item.target)[item.slot];
 if(item.kind==='contrast')return d.contrasts.filter(q=>q.target===item.target)[item.slot];
 return t.examples[item.slot];
}
const learned=(s,id)=>Object.keys(s.records).some(k=>k.startsWith(id+':'))||Object.keys(s.seen).some(k=>k.startsWith(id+':learn:')&&s.seen[k]>0);
function valid(item){return item&&typeof item.kind==='string'&&['learn',...Object.keys(labels)].includes(item.kind)&&!!example(item);}
const bankKind=k=>k==='contrast'||k==='nuance';
const seenTotal=(s,t,q,k)=>d.answerRefs(q).reduce((n,key)=>n+(s.seen[key]||0),0);
function poolFor(s,t,kind,opts={}){
 if(kind==='contrast')return d.contrasts.filter(x=>x.target===t.id);
 if(kind==='nuance')return d.nuances.filter(x=>x.target===t.id).map((x,slot)=>({...x,slot}));
 const all=t.examples,unit=unitOf(t),firstCheck=!s.finished[sk('speaking','check',unit)];
 // チェック専用の新規例文と旧5番目は初回チェック前には見せない。
 const reserve=q=>q.role==='check'||(!q.role&&q.slot===4);
 if(opts.check&&firstCheck){const held=all.filter(q=>q.role==='check');if(held.length)return held;}
 const open=all.filter(q=>!reserve(q)||(!firstCheck&&opts.check));
 if(kind==='related')return open.filter(q=>q.role==='related');
 if(kind==='recall')return open.filter(q=>q.role==='recall'&&q.gap);
 if(kind==='listen')return open.filter(q=>q.role==='listen'&&q.distractors?.length===2);
 if(kind==='react')return open.filter(q=>q.audio&&q.audioJa);
 if(kind==='transfer')return open.filter(q=>q.role==='transfer'&&(opts.combined?!!q.related&&learned(s,q.related):!q.related));
 // 語順・発話で応用課題の長文や比較の答えを先に見せない。
 return open.filter(q=>!q.goal&&!q.related&&q.en&&(!q.role||['base','fast','recall','listen','react','check'].includes(q.role)));
}
function choose(s,t,kind,rng,exclude=[],opts={}){
 const all=poolFor(s,t,kind,opts);
 if(!all.length)return null;
 const last=s.recent[t.id+':'+kind],global=s.recent[t.id+':example'];
 let pool=all.filter(q=>!exclude.includes(q.slot));
 if(!pool.length)pool=all;
 const notLast=pool.filter(q=>q.slot!==last&&(bankKind(kind)||q.slot!==global));
 if(notLast.length)pool=notLast;else if(pool.some(q=>q.slot!==last))pool=pool.filter(q=>q.slot!==last);
 const preferred=q=>kind==='learn'?(!q.role||q.role==='base')&&q.slot<=1:kind==='build'?(!q.role||q.role==='base')&&q.slot>=2:kind==='fast'?q.role==='fast':kind==='react'?q.role==='react':false;
 const count=q=>s.seen[t.id+':'+kind+':'+q.slot]||0;
 // 役割別の未出題教材を優先し、その後はコース全体で最も露出が少ない例文を使う。
 return shuffle(pool,rng).sort((a,b)=>
  Number(preferred(b)&&!seenTotal(s,t,b,kind))-Number(preferred(a)&&!seenTotal(s,t,a,kind))||
  seenTotal(s,t,a,kind)-seenTotal(s,t,b,kind)||count(a)-count(b))[0].slot;
}
function priorTargets(s,unit,kind,day,rng){
 const earlier=d.units.slice(0,d.units.findIndex(u=>u.id===unit)).flatMap(u=>u.targets).filter(t=>learned(s,t.id)&&poolFor(s,t,kind).length);
 const score=t=>{const r=s.records[t.id+':'+kind];return r?(r.due<=day?4:0)+(!r.ok?2:0):1;};
 return shuffle(earlier,rng).sort((a,b)=>score(b)-score(a));
}
function plan(mode,stage,s=load()||empty(),rng=Math.random,day=today(),unit='u01'){
 const make=(t,kind,exclude=[],opts={},source='current')=>{const slot=choose(s,t,kind,rng,exclude,opts);return slot===null?null:{target:t.id,kind,slot,...(source==='current'?{}:{source})};};
 if(mode==='review'){
  const due=dueRows(s,day).slice(0,12);
  return due.map(r=>make(d.byId(r.target),r.kind,[r.slot],{},'review')).filter(Boolean);
 }
 if(!validStage(mode,stage))return [];
 unit=d.unit(unit).id;
 if(mode==='related'){
  const spec=relatedSpec(stage);
  const targets=spec.target==='learned'?d.targets.filter(t=>learned(s,t.id)):d.unit(unit).targets.filter(t=>spec.target==='all'||t.id===spec.target);
  const priority=t=>{const r=s.records[t.id+':related'];return r?(r.due<=day?4:0)+(!r.ok?2:0):1;};
  const batches=shuffle(targets,rng).sort((a,b)=>priority(b)-priority(a)).map(t=>{
   const last=s.recent[t.id+':related'];
   const rows=shuffle(poolFor(s,t,'related'),rng).sort((a,b)=>Number(a.slot===last)-Number(b.slot===last)||seenTotal(s,t,a,'related')-seenTotal(s,t,b,'related'));
   return rows.map(q=>({target:t.id,kind:'related',slot:q.slot}));
  }).filter(a=>a.length);
  const items=[];
  // 一巡ごとに異なる表現を混ぜ、同じ例文はセット内に一度だけ。
  while(items.length<spec.count&&batches.some(a=>a.length)){
   for(const batch of batches){if(batch.length&&items.length<spec.count)items.push(batch.shift());}
  }
  return items;
 }
 const sessionKey=sk(mode,stage,unit);
 let list=shuffle(d.unit(unit).targets,rng);
 if(list[0]?.id===s.order[sessionKey]&&list.length>1)list.push(list.shift());
 const items=list.map((t,i)=>make(t,stage==='check'?['fast','build'][i%2]:stage,[],{check:stage==='check'})).filter(Boolean);
 if(stage==='fast'){
  const second=shuffle(list,rng);
  if(second[0]?.id===items.at(-1)?.target)second.push(second.shift());
  items.push(...second.map(t=>make(t,stage,[items.find(x=>x.target===t.id)?.slot])).filter(Boolean));
 }
 // 現ユニットは全表現を維持し、既習だけを追加。復習期限・苦手を優先。
 // 定着チェックでは既習も自力で取り出す問題にし、未習ユニットは混ぜない。
 if(stage!=='learn'){
  const k=stage==='check'?'fast':stage;
  const prior=priorTargets(s,unit,k,day,rng).slice(0,Math.ceil(items.length*.5));
  const review=prior.map(t=>make(t,k,[],{},'prior')).filter(Boolean);
  const combos=['transfer','check'].includes(stage)?shuffle(list.filter(t=>poolFor(s,t,'transfer',{combined:true}).length),rng).sort((a,b)=>Math.min(...poolFor(s,a,'transfer',{combined:true}).map(q=>seenTotal(s,a,q,'transfer')))-Math.min(...poolFor(s,b,'transfer',{combined:true}).map(q=>seenTotal(s,b,q,'transfer')))).slice(0,Math.ceil(items.length*.34)).map(t=>make(t,'transfer',[],{combined:true},'combined')).filter(Boolean):[];
  // 現在の学習＋既習＋組み合わせを交互に混ぜ、同じ表現が連続しにくくする。
  const extras=shuffle([...review,...combos],rng);
  for(let i=0;i<extras.length;i++){const pos=Math.min(items.length,Math.max(1,Math.floor((i+1)*(items.length+1)/(extras.length+1))));items.splice(pos,0,extras[i]);}
 }
 if(items[0]?.target===s.order[sessionKey]&&items.length>1)items.push(items.shift());
 return items;
}
function seen(s,item){
 const base=item.target+':'+item.kind;
 const count=k=>s.seen[k]=(s.seen[k]||0)+1;
 count(base+':'+item.slot);s.recent[base]=item.slot;
 if(!bankKind(item.kind)){count(item.target+':example:'+item.slot);s.recent[item.target+':example']=item.slot;}
}
function record(s,item,ok,day=today(),assessment=null){
 seen(s,item);
 if(item.kind==='learn')return;
 const id=item.target+':'+item.kind,p=s.records[id];
 let level=0,due=day+1,slot=item.slot;
 const guided=assessment?.hintLevel==='pattern'||assessment?.hintLevel==='word';
 if(ok&&p){
  if(!guided&&p.due<=day&&item.slot!==p.slot){level=Math.min(p.level+1,intervals.length-1);due=day+intervals[level];}
  else{level=p.level;due=p.due;slot=p.slot;}
 }
 // 同じ日の関連練習で一度苦手とした型は、別の語句が言えたことだけでは消さない。
 const retainedWeak=ok&&p&&!p.ok&&(guided||(item.kind==='related'&&p.due>day));
 s.records[id]={...p,target:item.target,kind:item.kind,slot,level,due,ok:!!ok&&!retainedWeak,attempts:(p?.attempts||0)+1,...(!retainedWeak&&assessment&&!(guided&&ok&&p?.ok&&p.assessment&&!['pattern','word'].includes(p.assessment.hintLevel))?{assessment}:{} )};
 // 合同課題で別表現も練習するが、個別に検証できないため旧表現の習熟度は自動で上げない。
}
function dueRows(s=load()||empty(),day=today()){
 return Object.values(s.records).filter(r=>d.byId(r.target)&&Object.hasOwn(labels,r.kind)&&Number.isInteger(r.slot)&&r.due<=day).sort((a,b)=>Number(a.ok)-Number(b.ok)||a.due-b.due);
}
function dayLabel(n){if(!Number.isFinite(n))return '—';const x=new Date(n*86400000);return (x.getUTCMonth()+1)+'/'+x.getUTCDate();}
function session(mode,stage,s=load()||empty(),restart=false,rng=Math.random,day=today(),unit='u01'){
 const k=sk(mode,stage,unit),old=s.sessions[k];
 if(!restart&&old?.revision===revision&&!old.complete&&Array.isArray(old.items)&&old.items.length&&old.items.every(valid)&&Number.isInteger(old.pos)&&old.pos>=0&&old.pos<old.items.length)return old;
 // 旧版の途中セットだけ新形式で出し直す。回答済みの記録・復習日は残る。
 const items=plan(mode,stage,s,rng,day,unit);
 const out={revision,items,pos:0,results:[],complete:false};
 s.sessions[k]=out;if(items.length)s.order[k]=items[0].target;
 save(s);return out;
}
function retry(s,mode,stage,old,rng=Math.random,all=false,unit='u01'){
 const rows=shuffle(old.results.filter(r=>all||!r.ok),rng),items=[];
 for(const r of rows){
  const excluded=[r.slot,...items.filter(x=>x.target===r.target&&x.kind===r.kind).map(x=>x.slot)];
  const t=d.byId(r.target),opts={combined:r.source==='combined'};
  let slot=choose(s,t,r.kind,rng,excluded,opts);
  if(r.kind==='related'){
   const candidates=poolFor(s,t,r.kind).filter(q=>!excluded.includes(q.slot));
   if(!candidates.length)continue;
   // 同じセットの他の問題も可能な限り避ける。
   const unused=candidates.filter(q=>!old.items.some(x=>x.target===r.target&&x.kind===r.kind&&x.slot===q.slot));
   const pool=unused.length?unused:candidates;
   slot=shuffle(pool,rng).sort((a,b)=>seenTotal(s,t,a,r.kind)-seenTotal(s,t,b,r.kind))[0].slot;
  }
  // 組み合わせ再挑戦でも同じ解答の暗唱にしない。単独応用の別場面を用いる場合もある。
  if(r.source==='combined'&&(slot===null||slot===r.slot)){slot=choose(s,t,r.kind,rng,excluded);opts.combined=false;}
  if(slot!==null)items.push({target:r.target,kind:r.kind,slot,source:opts.combined?'combined':r.source==='combined'?'current':r.source});
 }
 const out={revision,items,pos:0,results:[],complete:false,retry:true};s.sessions[sk(mode,stage,unit)]=out;save(s);return out;
}
// 既存のbool呼び出しも引き続き有効。自己評価の内容・客観判定・補助使用を別々に保存する。
function assessmentFor(input){
 if(!input||typeof input!=='object')return null;
 const kinds={self:['quick','considered','alternative','unable','assisted','recalled'],objective:['correct','incorrect','skipped'],learn:['confirmed']};
 if(!Object.hasOwn(kinds,input.method)||!kinds[input.method].includes(input.outcome))return null;
 const a={method:input.method,outcome:input.outcome,assisted:input.assisted===true,replays:Number.isInteger(input.replays)?Math.max(0,input.replays):0};
 if(Number.isInteger(input.audioPlays)&&input.audioPlays>=0&&input.audioPlays<=3)a.audioPlays=input.audioPlays;
 if(Number.isInteger(input.slowPlays)&&input.slowPlays>=0&&input.slowPlays<=(a.audioPlays??0))a.slowPlays=input.slowPlays;
 if(['pattern','word','none'].includes(input.hintLevel))a.hintLevel=input.hintLevel;
 if(Number.isFinite(input.speechStartMs)&&input.speechStartMs>=0)a.speechStartMs=Math.round(input.speechStartMs);
 return a;
}
function choiceAssessment(options,index){
 const x=options[index],accepted=x?.correct===true,hasBest=options.some(o=>o.correct===true&&o.best===true);
 return {accepted,hasBest,best:accepted&&x.best===true};
}
function commit(s,mode,stage,session,ok,day=today(),unit='u01',assessment=null){
 if(session.complete||!session.items[session.pos])return false;
 // 保存できなければ現在の問題・記録・復習日を一切進めない。
 const k=sk(mode,stage,unit),next=JSON.parse(JSON.stringify(s)),pending=JSON.parse(JSON.stringify(session));
 next.sessions[k]=pending;
 const item=pending.items[pending.pos],details=assessmentFor(assessment);
 record(next,item,ok,day,details);pending.results.push({...item,ok:!!ok,...(details?{assessment:details}:{})});
 if(pending.pos===pending.items.length-1){pending.complete=true;if(!pending.retry)next.finished[k]={day,total:pending.results.length,ok:pending.results.filter(r=>r.ok).length};}
 else pending.pos++;
 if(!save(next))return false;
 Object.assign(session,pending);next.sessions[k]=session;Object.assign(s,next);
 return true;
}
function summary(s=load()||empty(),unit=null){
 const records=Object.values(s.records).filter(r=>d.byId(r.target)&&Object.hasOwn(labels,r.kind)&&(!unit||unitOf(d.byId(r.target))===unit));
 return {due:dueRows(s).filter(r=>!unit||unitOf(d.byId(r.target))===unit).length,targets:new Set(records.map(r=>r.target)).size,attempts:records.reduce((n,r)=>n+(r.attempts||0),0),long:new Set(records.filter(r=>r.level>=2&&r.ok&&!['pattern','word'].includes(r.assessment?.hintLevel)&&['fast','react','transfer','nuance'].includes(r.kind)).map(r=>r.target)).size,next:records.filter(r=>r.due>today()).sort((a,b)=>a.due-b.due)[0]?.due};
}
window.LEARNING_COURSE={key,revision,stages,labels,sk,validStage,stageInfo,empty,load,save,failed:()=>failed,shuffle,example,plan,record,session,retry,commit,dueRows,summary,today,dayLabel,learned,unitOf,poolFor,choiceAssessment,wordTiles,wordSequence,wordOrderCorrect,moveWord,shuffledWords,speechHint};
})();
