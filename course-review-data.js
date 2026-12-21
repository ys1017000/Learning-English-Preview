/* Separate test/review history; the original course-steps key and backup JSON are unchanged. */
(function(){
'use strict';
const key='english_app_course_review_v1', intervals=[1,3,7,14,30], kinds=['F','T','L'];
const valid=id=>/^u(0[1-9]|[1-5][0-9]|60)$/.test(id);
function today(){
 const d=new Date();return Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000);
}
function read(){
 try{const r=JSON.parse(localStorage.getItem(key)||'{}');return r&&typeof r==='object'&&!Array.isArray(r)?r:{};}catch(e){return {};}
}
function state(id,day=today()){
 const row=valid(id)?read()[id]||{}:{}, a=row.A,b=row.B;
 const passes=(a?.pass===true?1:0)+(b?.pass===true?1:0);
 const nextSet=row.last==='A'?'B':'A';
 const due=Number.isInteger(row.due)?row.due:null;
 const weak=Array.isArray(row.weak)?row.weak.filter(x=>kinds.includes(x)):[];
 return {passes,nextSet,due,dueNow:due!==null&&due<=day,weak,attempted:!!(a||b),last:row.last||null,
  A:a?.pass===true,B:b?.pass===true,interval:Number.isInteger(row.interval)?Math.max(0,Math.min(intervals.length-1,row.interval)):0};
}
function record(id,set,results,day=today()){
 if(!valid(id)||!['A','B'].includes(set)||!Number.isInteger(day)||!Array.isArray(results)||results.length!==3||new Set(results.map(r=>r.kind)).size!==3||!results.every(r=>kinds.includes(r.kind)))return null;
 const pass=results.every(r=>r.ok===true&&!r.assisted),weak=results.filter(r=>!r.ok||r.assisted).map(r=>r.kind);
 try{
  const all=read(),prev=state(id,day),old=all[id]||{},row={...old,[set]:{pass,day,score:3-weak.length},last:set,weak};
  const both=row.A?.pass===true&&row.B?.pass===true;
  let interval=prev.interval;
  if(!pass||!both)interval=0;
  else if(prev.passes===2&&prev.dueNow)interval=Math.min(intervals.length-1,interval+1);
  row.interval=interval;
  // Immediate repeat cannot extend an existing future interval. Failed check is due today.
  row.due=!pass||!both?day:prev.passes===2&&!prev.dueNow&&prev.due!==null?prev.due:day+intervals[interval];
  all[id]=row;localStorage.setItem(key,JSON.stringify(all));return {...state(id,day),pass};
 }catch(e){return null;}
}
function dateLabel(day){if(!Number.isInteger(day))return '';const d=new Date(day*86400000);return (d.getUTCMonth()+1)+'/'+d.getUTCDate();}
function dueUnits(units,progress,day=today()){
 return units.flatMap(u=>{
  const r=state(u.id,day),p=progress.state(u.id);
  const step=p.status.findIndex((s,i)=>i<6&&s==='review');
  if(step>=0)return [{id:u.id,step:step+1,reason:'要復習のステップ',rank:0}];
  if(r.attempted&&r.dueNow)return [{id:u.id,step:7,reason:r.passes<2?'別セット・再確認':'定着チェックの予定日',rank:r.weak.length?0:1}];
  if(p.status[6]==='review')return [{id:u.id,step:7,reason:'テスト要復習',rank:0}];
  if(p.status[6]==='done'&&!r.attempted)return [{id:u.id,step:7,reason:'新版テストで再確認',rank:2}];
  return [];
 }).sort((a,b)=>a.rank-b.rank||a.id.localeCompare(b.id));
}
window.COURSE_REVIEW={today,state,record,dateLabel,dueUnits};
})();
