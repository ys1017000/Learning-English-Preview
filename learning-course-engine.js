/* 新規コースのみの記録。既存の保存キー・バックアップ形式は変更しない。 */
(function(){
'use strict';
const d=window.LEARNING_COURSE_DATA,key='learning-english-preview.learning-course.v1';
const stages={
 expression:[['learn','表現を知る','12表現・自然な組み合わせ'],['recall','声に出して思い出す','12問・日本語から表現を取り出す'],['listen','聞いて分かる','12問・音声から意味を判断'],['build','語順を組み立てる','12問・場面で使う英文']],
 speaking:[['listen','仕事・日常で聞き取る','12問・別場面の音声'],['fast','型の高速反復','24回・同じ表現を2場面で発話'],['nuance','伝え方を使い分ける','12問・似た表現の比較'],['react','聞いて英語で返す','12問・音声への反応'],['transfer','別の場面で応用する','12問・意図と追加の情報'],['check','混合定着チェック','12問・聞く・語順・発話']]
};
const labels={recall:'表現の想起',listen:'聞き取り',build:'語順',fast:'瞬間発話',nuance:'ニュアンス',react:'会話反応',transfer:'応用'};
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
const sk=(mode,stage)=>mode+':'+stage;
function example(item){
 if(!item)return null;
 const t=d.byId(item.target);
 if(!t)return null;
 if(item.kind==='nuance')return d.nuances.filter(q=>q.target===item.target)[item.slot];
 return t.examples[item.slot];
}
function valid(item){return item&&typeof item.kind==='string'&&['learn',...Object.keys(labels)].includes(item.kind)&&!!example(item);}
function choose(s,t,kind,rng,exclude=[],isCheck=false){
 const max=kind==='nuance'?2:5;
 const slots=Array.from({length:max},(_,i)=>i);
 const last=s.recent[t.id+':'+kind], global=s.recent[t.id+':example'];
 // 初回テストの5番目の場面だけは、受験前の通常練習に出さない。
 let pool=slots.filter(i=>!exclude.includes(i)&&!(kind!=='nuance'&&!isCheck&&i===4&&!s.finished['speaking:check']));
 if(isCheck&&!s.finished['speaking:check']&&kind!=='nuance'&&!exclude.includes(4))pool=[4];
 const notLast=pool.filter(i=>i!==last&&(kind==='nuance'||i!==global));if(notLast.length)pool=notLast;
 else if(pool.some(i=>i!==last))pool=pool.filter(i=>i!==last);
 const count=i=>s.seen[t.id+':'+kind+':'+i]||0, all=i=>s.seen[t.id+':example:'+i]||0;
 return shuffle(pool,rng).sort((a,b)=>count(a)-count(b)||(kind==='nuance'?0:all(a)-all(b)))[0]??slots[0];
}
function plan(mode,stage,s=load()||empty(),rng=Math.random,day=today()){
 if(mode==='review'){
  const due=dueRows(s,day).slice(0,12);
  return due.map(r=>({target:r.target,kind:r.kind,slot:choose(s,d.byId(r.target),r.kind,rng,[r.slot])}));
 }
 if(!stages[mode]?.some(x=>x[0]===stage))return [];
 const sessionKey=sk(mode,stage);
 let list=shuffle(d.targets,rng);
 if(list[0]?.id===s.order[sessionKey]&&list.length>1)list.push(list.shift());
 const items=list.map((t,i)=>{
  let kind=stage==='check'?['listen','build','react'][i%3]:stage;
  return {target:t.id,kind,slot:choose(s,t,kind,rng,[],stage==='check')};
 });
 if(stage==='fast'){
  const second=shuffle(list,rng);
  if(second[0]?.id===items.at(-1)?.target)second.push(second.shift());
  items.push(...second.map(t=>({target:t.id,kind:stage,slot:choose(s,t,stage,rng,[items.find(x=>x.target===t.id).slot])})));
 }
 return items;
}
function seen(s,item){
 const base=item.target+':'+item.kind;
 const count=k=>s.seen[k]=(s.seen[k]||0)+1;
 count(base+':'+item.slot);s.recent[base]=item.slot;
 if(item.kind!=='nuance'){count(item.target+':example:'+item.slot);s.recent[item.target+':example']=item.slot;}
}
function record(s,item,ok,day=today()){
 seen(s,item);
 if(item.kind==='learn')return;
 const id=item.target+':'+item.kind,p=s.records[id];
 let level=0,due=day+1,slot=item.slot;
 if(ok&&p){
  if(p.due<=day&&item.slot!==p.slot){level=Math.min(p.level+1,intervals.length-1);due=day+intervals[level];}
  else{level=p.level;due=p.due;slot=p.slot;}
 }
 s.records[id]={target:item.target,kind:item.kind,slot,level,due,ok:!!ok,attempts:(p?.attempts||0)+1};
}
function dueRows(s=load()||empty(),day=today()){
 return Object.values(s.records).filter(r=>d.byId(r.target)&&Object.hasOwn(labels,r.kind)&&Number.isInteger(r.slot)&&r.due<=day).sort((a,b)=>a.due-b.due||Number(a.ok)-Number(b.ok));
}
function dayLabel(n){if(!Number.isFinite(n))return '—';const x=new Date(n*86400000);return (x.getUTCMonth()+1)+'/'+x.getUTCDate();}
function session(mode,stage,s=load()||empty(),restart=false,rng=Math.random,day=today()){
 const k=sk(mode,stage),old=s.sessions[k];
 if(!restart&&old&&!old.complete&&Array.isArray(old.items)&&old.items.length&&old.items.every(valid)&&Number.isInteger(old.pos)&&old.pos>=0&&old.pos<old.items.length)return old;
 const items=plan(mode,stage,s,rng,day);
 const out={items,pos:0,results:[],complete:false};
 s.sessions[k]=out;if(items.length)s.order[k]=items[0].target;
 save(s);return out;
}
function retry(s,mode,stage,old,rng=Math.random,all=false){
 const items=shuffle(old.results.filter(r=>all||!r.ok),rng).map(r=>({target:r.target,kind:r.kind,slot:choose(s,d.byId(r.target),r.kind,rng,[r.slot])}));
 const out={items,pos:0,results:[],complete:false,retry:true};s.sessions[sk(mode,stage)]=out;save(s);return out;
}
function commit(s,mode,stage,session,ok,day=today()){
 if(session.complete||!session.items[session.pos])return false;
 const item=session.items[session.pos];
 record(s,item,ok,day);session.results.push({target:item.target,kind:item.kind,slot:item.slot,ok:!!ok});
 if(session.pos===session.items.length-1){session.complete=true;if(!session.retry)s.finished[sk(mode,stage)]={day,total:session.results.length,ok:session.results.filter(r=>r.ok).length};}
 else session.pos++;
 return save(s);
}
function summary(s=load()||empty()){
 const records=Object.values(s.records).filter(r=>d.byId(r.target)&&Object.hasOwn(labels,r.kind));
 return {due:dueRows(s).length,targets:new Set(records.map(r=>r.target)).size,attempts:records.reduce((n,r)=>n+(r.attempts||0),0),long:new Set(records.filter(r=>r.level>=2&&r.ok&&['fast','react','transfer','nuance'].includes(r.kind)).map(r=>r.target)).size,next:records.filter(r=>r.due>today()).sort((a,b)=>a.due-b.due)[0]?.due};
}
window.LEARNING_COURSE={key,stages,labels,empty,load,save,failed:()=>failed,shuffle,example,plan,record,session,retry,commit,dueRows,summary,today,dayLabel};
})();
