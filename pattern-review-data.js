/* 発話の復習専用。教材IDと日程だけを端末に保存（v195-p10 からバックアップにも含む）。 */
(function(){
'use strict';
const key='learning-english-preview.speaking.v1';
const intervals=[1,3,7,14,30];
const modes={frame:'型の反復',transform:'型の変形',react:'会話反応',tone:'ニュアンスの使い分け'};
const today=()=>{const d=new Date();return Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000;};
function date(day){
 const d=new Date(day*86400000);
 return d.getUTCFullYear()+'年'+(d.getUTCMonth()+1)+'月'+d.getUTCDate()+'日';
}
let failed=false;
function load(){
 const raw=localStorage.getItem(key);
 const rows=raw===null?{}:JSON.parse(raw);
 if(!rows||typeof rows!=='object'||Array.isArray(rows))throw Error('invalid review data');
 return rows;
}
function valid(r){
 return r&&Object.hasOwn(modes,r.mode)&&Number.isInteger(r.stage)&&r.stage>=0&&r.stage<intervals.length&&
 Number.isInteger(r.due)&&r.due>=0&&r.due<1000000&&Number.isInteger(r.slot)&&r.slot>=0;
}
function record(mode,id,slot,quick,day=today()){
 const k=mode+':'+id;
 try{
  const rows=load(),prev=rows[k];
  if(quick&&(!valid(prev)||prev.due>day||(mode==='tone'&&prev.slot===slot)))return;
  // 同日や期限前の成功で段階を進めない。詰まったら翌日から再開。
  const stage=quick?prev.stage+1:0;
  if(stage===intervals.length)delete rows[k];
  else rows[k]={mode,slot,stage,due:day+intervals[stage]};
  localStorage.setItem(key,JSON.stringify(rows));
  if(failed){failed=false;const el=document.getElementById("speakingWarning");if(el)el.textContent="";}
 }catch(e){
  failed=true;
  const el=document.getElementById('speakingWarning');
  if(el)el.textContent='復習予定を保存できませんでした。端末の空き容量や保存設定を確認してください。';
 }
}
function schedule(day=today()){
 try{
  const rows=Object.entries(load()).filter(([k,r])=>valid(r)&&k.startsWith(r.mode+':'))
   .map(([k,r])=>({...r,id:k.slice(r.mode.length+1)})).sort((a,b)=>a.due-b.due);
  return {due:rows.filter(r=>r.due<=day),next:rows.find(r=>r.due>day),failed};
 }catch(e){return {due:[],failed:true};}
}
function panel(){
 const {due,next,failed}=schedule();
 if(failed)return '<p role="alert">発話の復習予定を読み書きできません。端末の保存設定を確認してください。</p>';
 const links=Object.entries(modes).map(([mode,name])=>{
  const n=due.filter(r=>r.mode===mode).length;
  const url=mode==='frame'?'course-fluency.html?review=1':'course-dialogue.html?review=1&amp;mode='+mode;
  return n?'<a class="btn btn-secondary" style="display:block;margin:.5rem 0;white-space:normal" href="'+url+'">'+name+'（'+n+'件）を復習</a>':'';
 }).join('');
 return '<div style="margin-top:.8rem;border-top:1px solid var(--border);padding-top:.7rem"><strong>苦手な型・会話の復習</strong>'+
 (links||'<p class="muted">今日の分はありません。</p>')+
 (due.length?'<small>期限が早い順に、各練習で最大10件ずつ出題します。</small>':'')+
 (next?'<p>次回の予定　'+date(next.due)+'</p>':'')+
 '<details><summary>復習の仕組み</summary><p>詰まった、考えて言えた、ヒントや聞き直しを使った問題を翌日に出します。期限が来て自力ですぐ言えたら、次は3日、7日、14日、30日後。最後も言えたら完了です。詰まったら翌日からやり直します。</p><p>型の反復は同じ型で例文を替えます。ニュアンスは同じ意図を別の場面で言えたら進みます。変形と会話反応は同じ設問で確認します。予定はこの端末のブラウザに保存し、設定のバックアップにも含まれます。</p></details></div>';
}
function questions(mode,groups){
 const out=[];
 for(const r of schedule().due){
  if(r.mode!==mode)continue;
  const group=groups.get(r.id);
  if(group?.length)out.push(group[(r.slot+1)%group.length]);
  if(out.length===10)break;
 }
 return out;
}
function mount(){
 const el=document.getElementById('speakingPlan');
 if(el)el.innerHTML=panel();
}
window.addEventListener?.('pageshow',mount);
window.addEventListener?.('storage',e=>{if(e.key===key||e.key===null)mount();});
if(typeof document!=='undefined')document.addEventListener('visibilitychange',()=>{if(!document.hidden)mount();});
window.SPEAKING_REVIEW={record,schedule,questions,panel,mount};
})();
