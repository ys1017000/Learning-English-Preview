/* New preview-only record; existing learning records and backup JSON remain unchanged. */
(function(){
'use strict';
const key='english_app_course_steps_v1';
const steps=[
 ['知識','単語・文法・基本表現'],['理解','ニュアンス・口語・書き言葉'],
 ['聞く','リスニング・音のつながり'],['組み立てる','並べ替え・穴埋め'],
 ['話す','瞬間英作文・発話'],['応用','別の場面で自分の言葉を使う'],
 ['テスト','別問題で理解と聞き取りを確認']
];
function read(){
 try{const r=JSON.parse(localStorage.getItem(key)||'{}');return r&&typeof r==='object'&&!Array.isArray(r)?r:{};}catch(e){return {};}
}
function record(id,step,status){
 if(!/^u(0[1-9]|[1-5][0-9]|60)$/.test(id)||!Number.isInteger(step)||step<1||step>7||!['done','review'].includes(status))return false;
 try{const r=read(),old=r[id]&&typeof r[id]==='object'?r[id]:{};r[id]={...old,[step]:status};localStorage.setItem(key,JSON.stringify(r));return true;}catch(e){return false;}
}
function state(id){
 const row=read()[id]||{}, status=steps.map((_,i)=>['done','review'].includes(row[i+1])?row[i+1]:'new');
 return {status,done:status.filter(x=>x==='done').length,clear:status.every(x=>x==='done'),next:Math.max(0,status.findIndex(x=>x!=='done'))+1};
}
// Separate navigation cursor; never modifies progress or backup records.
const cursorKey='english_app_course_cursor_v1';
const stages=[1,2,'tone',3,'react',4,'fast','transform',5,6,7];
function route(id,stage){
 const base='?unit='+id+'&flow=1';
 return stage==='fast'?'course-fluency.html'+base:typeof stage==='string'?'course-dialogue.html'+base+'&mode='+stage:'course-unit.html'+base+'&step='+stage;
}
function cursor(id){
 try{const r=JSON.parse(localStorage.getItem(cursorKey)||'{}');return stages.includes(r?.[id])?r[id]:null;}catch(e){return null;}
}
function remember(id,stage){
 if(!/^u(0[1-9]|[1-5][0-9]|60)$/.test(id)||!stages.includes(stage))return;
 try{const old=JSON.parse(localStorage.getItem(cursorKey)||'{}');localStorage.setItem(cursorKey,JSON.stringify({...old,[id]:stage}));}catch(e){}
}
window.COURSE_PROGRESS={steps,state,record,route,cursor,remember};
})();
