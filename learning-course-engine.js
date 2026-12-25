/* 新規コースの記録のみ。旧キー、既存表現ID・slot・復習日付は維持する。 */
(function(){
'use strict';
const d=window.LEARNING_COURSE_DATA,key='learning-english-preview.learning-course.v1',revision=2;
const stages={
 expression:[['learn','表現を知る','意味・型・自然な組み合わせ'],['recall','語句を思い出す','型ヒントから空欄を埋め、次第に自力で'],['contrast','似た表現を比べる','意図・前置詞・自然な語の選択'],['build','語順を組み立てる','別の英文で文の組み立て']],
 speaking:[['fast','型の高速反復','型指定→語句ヒントで異なる英文を発話'],['nuance','伝え方を使い分ける','場面に合わせ自分で英文を作る'],['listen','聞き取り（意味理解）','似た意味から聞き分ける'],['react','聞いて英語で返す','訳さず会話に反応する'],['transfer','初めての場面で応用','理由・意見・提案などを自分で組み合わせる'],['check','混合定着チェック','未出の英文・既習表現で確認']]
};
// 既存のステップ・保存キーをそのままに、中核練習だけ差し込む。
const coreStages={
 'core-recall':['core-recall','よく使う組み合わせを思い出す（旧）','語句のヒントから始め、空欄で想起'],
 'core-build':['core-build','よく使う組み合わせで組み立てる（旧）','別の英文で語順を練習'],
 'core-speak':['core-speak','よく使う組み合わせを声に出す','別の場面で型を使い、ヒントを減らして発話']
};
const compoundStages={
 combine:['combine','短文をつなげて話す','二つの短文で、学んだ表現を組み合わせる'],
 extend:['extend','理由・条件まで話す','理由・条件・対比・結果を一つの発話につなげる']
};
// v197-p3：追加教材（learning-course-more.js）があるときだけ出す練習。ユニット01
const extraStages={
 mean:['mean','意味を確かめる','英文を読んで、いちばん近い意味を選ぶ'],
 sound:['sound','弱い音・つながる音を聞き取る','for・him・let me など、弱く短くなる音に慣れる'],
 // 聞き取りの分野別（設計 8）。発話力コースの一覧には並べず、「聞き取り」の段階の中から開く
 'sound-weak':['sound-weak','弱い音だけ','for・to・can・and などが、弱く短くなる音'],
 'sound-link':['sound-link','つながる音だけ','pick it up・about it・a lot of・told him など'],
 'sound-drop':['sound-drop','消える音・変わる音だけ','him・can’t・let me・did you など'],
 'listen-speed':['listen-speed','すばやく意味をつかむ','聞き終わってから10秒以内に答えるのが目安'],
 test:['test','ユニットテスト','6つの力を5問ずつ。ヒントなしで、力ごとの結果を見る']
};
const soundGroups={'sound-weak':['for','to','can','a','and','of'],'sound-link':['told','itup','aboutit','lotof'],'sound-drop':['him','her','cant','letme','didyou']};
(d.sounds||[]).forEach(q=>{const g=soundGroups['sound-'+q.group];if(g&&!g.includes(q.feature))g.push(q.feature);});   // 後のユニットの音は、教材側の group で分ける
// 教材があるユニットだけに出す（後のユニットも、教材を入れれば同じ練習が出る）
// 試作ユニット（trial）は、ほかのユニットの表現を1つ借りる。plain のユニットには、増やした段階を出さない
const inUnit=(id,unit)=>{const u=d.unit(unit||'u01');return !u.plain&&u.targets.some(t=>t.id===id);};
const unitBank=(k,unit)=>(d[k]||[]).filter(q=>inUnit(q.target,unit));
const hasCompound=unit=>{const u=d.unit(unit||'u01');return !u.plain&&u.targets.some(t=>t.examples.some(q=>compoundKind(q.role)));};
const isTrial=unit=>!!d.unit(unit||'u01').trial;
const hasExtra=(m,s,unit)=>m==='expression'&&['mean','test'].includes(s)&&!!unitBank('means',unit).length||m==='speaking'&&(s==='sound'||s==='listen-speed')&&!!unitBank('sounds',unit).length||m==='speaking'&&Object.hasOwn(soundGroups,s)&&unitBank('sounds',unit).some(q=>soundGroups[s].includes(q.feature));
const compoundKind=k=>Object.hasOwn(compoundStages,k);
// v195-p2：表現力コースは「思い出す」2つ・「組み立てる」2つを1つずつにまとめる（よく使う組み合わせのあるユニットだけ）。
// 保存キー（expression:recall / expression:build）と記録の形はそのまま。旧 core-recall / core-build のURL・記録も残す。
const mergedStages={
 recall:['recall','表現を身につける（反復練習）','1つの表現を3回、ちがう英文で。空欄を少しずつ広げる（前半・後半）'],
 build:['build','語順を組み立てる','別の英文・よく使う組み合わせで文を組み立てる']
};
const merged=(m,s,unit)=>m==='expression'&&Object.hasOwn(mergedStages,s)&&(d.coreGroups||[]).some(g=>inUnit(g.target,unit));
const coreKinds={'core-recall':'recall','core-build':'build','core-speak':'fast'};
const groupsFor=unit=>(d.coreGroups||[]).filter(g=>inUnit(g.target,unit));
// 設計 9・10 の段階。[段階の名前, その段階の練習]。ここに無い練習（聞き取り・確認）は、発話力コースのうしろに置く
const steps={
 expression:[['1　知識・理解',['learn','mean']],['2　似た表現を比べる',['contrast']],['3　よく使う組み合わせ・語順',['recall','build']],['4　聞き取り',[]],['5　瞬発・発話',[]],['6　応用',[]],['7　ユニットテスト',['test']]],
 speaking:[['1　決まった表現で話す',['fast']],['2　表現を組み合わせて話す',['combine','extend']],['3　ヒントを減らして話す',['core-speak']],['4　場面に合う表現を選んで話す',['nuance','react','transfer']],['5　自由に話す（AIとの会話）',[]],['聞き取り',['listen','sound']],['確認',['check']]]
};
const stepsFor=(mode,unit='u01')=>!!unitBank('means',unit).length&&steps[mode]||null;
function stagesFor(mode,unit='u01'){
 const list=stageList(mode,unit),st=stepsFor(mode,unit);if(!st)return list;
 const order=st.flatMap(x=>x[1]);return list.slice().sort((a,b)=>order.indexOf(a[0])-order.indexOf(b[0]));
}
function stageList(mode,unit='u01'){
 const list=stages[mode]||[];
 if(!groupsFor(unit).length)return list;
 const add=(x,after,s)=>x[0]===after&&hasExtra(mode,s,unit)?[extraStages[s]]:[];
 if(mode==='expression')return list.flatMap(x=>[mergedStages[x[0]]||x,...add(x,'learn','mean'),...add(x,'build','test')]);
 return list.flatMap(x=>x[0]==='listen'?[x,...add(x,'listen','sound')]:x[0]==='recall'?[x,coreStages['core-recall']]:x[0]==='build'?[x,coreStages['core-build']]:x[0]==='fast'?[x,coreStages['core-speak']]:x[0]==='react'&&mode==='speaking'&&hasCompound(unit)?[x,...Object.values(compoundStages)]:[x]);
}
const coreStageValid=(m,s)=>Object.hasOwn(coreKinds,s)&&(m==='expression'?s!=='core-speak':m==='speaking'&&s==='core-speak');
const oldListen=['listen','聞いて分かる（旧練習）','音声の聞き分け'];
// 関連表現を種類で選ぶ（設計 14）。種類の目じるしは瞬発カードと同じもの（learning-flash.js の tagsOf）
const typeNames={collocation:'コロケーション',pattern:'文型',preposition:'前置詞',nuance:'ニュアンス'};
const typeGroups=(type,unit)=>{const f=window.LEARNING_FLASH?.tagsOf||(g=>g.tags||[]);return groupsFor(unit).filter(g=>f(g).includes(type));};
const relatedSpec=s=>{
 const type=typeof s==='string'&&s.match(/^type-([a-z]+)-(5|10)$/);
 if(type)return Object.hasOwn(typeNames,type[1])?{type:type[1],target:'type',count:Number(type[2])}:null;
 const match=typeof s==='string'&&s.match(/^(all|learned|[a-z-]+)-(5|10|20|30)$/);
 return match&&(match[1]==='all'||match[1]==='learned'||d.byId(match[1])||d.coreById?.(match[1]))?{target:match[1],count:Number(match[2])}:null;
};
const validStage=(m,s)=>!!((m==='related'&&relatedSpec(s))||coreStageValid(m,s)||(m==='speaking'&&compoundKind(s))||hasExtra(m,s)||stages[m]?.some(x=>x[0]===s)||(m==='expression'&&s==='listen'));
const stageInfo=(m,s,unit)=>hasExtra(m,s)?extraStages[s]:merged(m,s,unit)?mergedStages[s]:m==='related'&&relatedSpec(s)?[s,'関連表現の発話','短文を自力で思い出す']:(coreStageValid(m,s)?coreStages[s]:m==='speaking'&&compoundKind(s)?compoundStages[s]:stages[m]?.find(x=>x[0]===s))||(m==='expression'&&s==='listen'?oldListen:null);
// 学習する型の許容範囲を示す。例文によって人を置かない形・派生形も使う。
const fullHints={
 'make-food':'make + 食べ物・飲み物','make-person':'make 人 物 / make 物 for 人','buy-for':'buy 人 物 / buy 物 for 人',
 'give-hand':'give 人 a hand','send':'send 人 物 / send 物 to 人','tell':'tell 人 内容 / about 内容 / to do / what・how 〜',
 'say':'say + 内容（人は to 人）','ask':'ask 人 about / for / to do / if・what 〜','show':'show 人 物 / show 物 to 人 / show 人 how / what + to do',
 'bring':'bring 物 / bring 人 物 / bring 物 to 場所','pick-up':'pick 人 up / pick up 人','care':'take care of 人・物',
 'be-ready':'be / get ready（for / to）','be-late':'be late / run late / 動詞 + late','be-worried':'be worried about / worry about',
 'work-on':'work on / work in','feel-like':'feel like + 名詞 / -ing または feel + 形容詞','have-time':'have time / make time（for / to）/ have a minute'
};
const wordHints={'make-food':'make','make-person':'make','buy-for':'buy','give-hand':'give','send':'send','tell':'tell','say':'say','ask':'ask','show':'show','bring':'bring','pick-up':'pick','care':'care','be-ready':'ready','be-late':'late','be-worried':'worry','work-on':'work','feel-like':'feel','have-time':'have / time'};
// 初回は型・組み合わせを提示し、2回目は語句、3回目以降は原則ヒントなし。
// 復習・定着チェックは初めから自力で取り出す。ヒントを求めたときだけ補助する。
function patternHint(item,level='pattern'){
 const g=item.group&&d.coreById?.(item.group);
 const q=compoundKind(item.kind)?example(item):null;
 const pattern=q?q.focus:g?g.en:fullHints[item.target]||d.byId(item.target).en;
 const word=q?q.wordHint:g?g.en.split(/\s+/)[0]:wordHints[item.target]||pattern.split(/\s+/)[0];
 return {level,text:level==='word'?word:pattern};
}
function speechHint(mode,stage,session,item,s=empty()){
 // 反復練習：1回目は型、2回目は使う語、3回目はヒントなし（ボタンで型を見られる）
 if(item?.kind==='recall'&&[1,2,3].includes(item.round))return item.round===3?{level:'none',text:''}:patternHint(item,item.round===1?'pattern':'word');
 const guidedStage=mode==='expression'&&['recall','core-recall'].includes(stage)&&item?.kind==='recall'
  ||mode==='speaking'&&['fast','core-speak'].includes(stage)&&item?.kind==='fast'
  ||mode==='speaking'&&compoundKind(stage)&&item?.kind===stage
  ||mode==='related'&&item?.kind==='related'&&!!item.group;
 if(!guidedStage)return {level:'none',text:''};
 const key=recordKey(item);
 const earlier=session.items.slice(0,session.pos).filter(x=>recordKey(x)===key).length;
 const attempts=Math.max(earlier,s.records[key]?.attempts||0);
 if(attempts>=2)return {level:'none',text:''};
 return patternHint(item,attempts?'word':'pattern');
}
const labels={recall:'語句の想起',contrast:'似た表現の選択',listen:'聞き取り',build:'語順',fast:'瞬間発話',nuance:'ニュアンス',react:'会話反応',transfer:'応用',combine:'短文の組み合わせ',extend:'理由・条件の発話',related:'関連表現の発話',mean:'意味の確認',sound:'弱い音・つながる音'};
// 180日に届いたあとは180日ごと。間隔を変えても、保存済みの復習日（due）は書きかえない
const intervals=[1,3,7,14,30,60,180];
const reviewSizes=[6,12,24];
const reviewSize=(n,day=today())=>Number.isInteger(n)&&n>=4&&n<=24?n:[0,6].includes(new Date(day*86400000).getUTCDay())?24:12;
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
// フレーズ単位の並び替え：文頭の大文字と、フレーズの終わりの記号は出さない（順番のヒントになるため）
const chunkTiles=q=>q.chunks.map((c,i)=>{const w=c.replace(/[,.?!]+$/,'');return {i,word:/^(?:I\b|I'|Japanese|English)/.test(w)?w:w[0].toLowerCase()+w.slice(1)};});
const orderTiles=q=>q.chunks?chunkTiles(q):wordTiles(q.en,q.keepCase||[]);
// 別の自然な語順も正解にする。フレーズ単位＝教材で決めた順番、単語単位＝文の終わりの「時」を前に出した順番
const TIME_END=/ (yesterday|last night|last week|tonight|tomorrow|today|this morning|this afternoon|after work|before work|on weekends)\.$/;
function altOrders(q){
 if(q.chunks)return q.alts||[];
 const m=!/[.?!] /.test(q.en)&&q.en.match(TIME_END);if(!m)return [];
 const n=q.en.trim().split(/\s+/).length,k=m[1].split(' ').length,ids=[...Array(n).keys()];
 return [[...ids.slice(n-k),...ids.slice(0,n-k)]];
}
// 教材で決めた別の順番（altEn）も、同じように正解にする
const altSentence=(q,said)=>(q.altEn||[]).some(s=>wordTiles(s,q.keepCase||[]).map(t=>t.word).join('|')===said);
// 返り値：'best'＝見本と同じ / 'alt'＝別の自然な語順 / ''＝ちがう
function orderResult(q,tiles,ids){
 if(wordOrderCorrect(tiles,ids))return 'best';
 if(ids.length!==tiles.length||new Set(ids).size!==ids.length)return '';
 const said=wordSequence(tiles,ids).join('|');
 return altOrders(q).some(o=>wordSequence(tiles,o).join('|')===said)||altSentence(q,said)?'alt':'';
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
// 同じ中核語句の任意発話とコース発話は同じスキルを更新する。
// 旧形式の target:kind レコード・キー・復習日は維持する。
const groupKind=k=>k==='related'?'fast':k;
// 弱い音は、表現ではなく「音の種類」ごとに記録する
const recordKey=item=>item.target+':'+(item.feature&&item.kind==='sound'?'sound:'+item.feature:(item.group?groupKind(item.kind)+':'+item.group:item.kind));
const validGroup=item=>{const g=d.coreById?.(item.group);return !!g&&g.target===item.target&&(item.kind==='related'&&g.all||g.slots).includes(item.slot)&&['recall','build','fast','related'].includes(item.kind);};
function example(item){
 if(!item)return null;
 const t=d.byId(item.target);
 if(!t)return null;
 if(item.kind==='nuance')return d.nuances.filter(q=>q.target===item.target)[item.slot];
 if(item.kind==='contrast')return d.contrasts.filter(q=>q.target===item.target)[item.slot];
 if(item.kind==='mean')return (d.means||[]).filter(q=>q.target===item.target)[item.slot];
 if(item.kind==='sound')return (d.sounds||[]).find(q=>q.target===item.target&&q.slot===item.slot&&q.feature===item.feature);
 const q=t.examples[item.slot];
 if(item.group){const g=d.coreById?.(item.group);if(!validGroup(item)||!q)return null;return {...q,gap:q.coreGap,focus:g.en,focusJa:g.ja};}
 return q;
}
const learned=(s,id)=>Object.keys(s.records).some(k=>k.startsWith(id+':'))||Object.keys(s.seen).some(k=>k.startsWith(id+':learn:')&&s.seen[k]>0);
function valid(item){return item&&typeof item.kind==='string'&&['learn',...Object.keys(labels)].includes(item.kind)&&!!example(item);}
const bankKind=k=>['contrast','nuance','mean','sound'].includes(k);
const seenTotal=(s,t,q,k)=>d.answerRefs(q).reduce((n,key)=>n+(s.seen[key]||0),0);
function poolFor(s,t,kind,opts={}){
 if(opts.group){const g=d.coreById?.(opts.group);return g?.target===t.id&&['recall','build','fast','related'].includes(kind)?(kind==='related'&&g.all||g.slots).map(slot=>t.examples[slot]):[];}
 if(kind==='mean')return (d.means||[]).filter(x=>x.target===t.id);
 if(kind==='sound')return (d.sounds||[]).filter(x=>x.target===t.id&&(!opts.feature||x.feature===opts.feature));
 if(kind==='contrast')return d.contrasts.filter(x=>x.target===t.id);
 if(kind==='nuance')return d.nuances.filter(x=>x.target===t.id).map((x,slot)=>({...x,slot}));
 // 語順：フレーズ単位の文がある表現は、それを使う（よく使う組み合わせの文は、単語単位で別に出る）
 if(kind==='build'&&!opts.check&&t.examples.some(q=>q.chunks))return t.examples.filter(q=>q.chunks);
 const all=t.examples,unit=unitOf(t),firstCheck=!s.finished[sk('speaking','check',unit)];
 // チェック専用の新規例文と旧5番目は初回チェック前には見せない。
 const reserve=q=>q.role==='check'||(!q.role&&q.slot===4);
 if(opts.check&&firstCheck){const held=all.filter(q=>q.role==='check');if(held.length)return held;}
 const open=all.filter(q=>!reserve(q)||(!firstCheck&&opts.check));
 if(compoundKind(kind))return open.filter(q=>q.role===kind);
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
 const last=s.recent[recordKey({target:t.id,kind,group:opts.group,feature:opts.feature})],global=s.recent[t.id+':example'];
 let pool=all.filter(q=>!exclude.includes(q.slot));
 if(!pool.length)pool=all;
 const notLast=pool.filter(q=>q.slot!==last&&(bankKind(kind)||q.slot!==global));
 if(notLast.length)pool=notLast;else if(pool.some(q=>q.slot!==last))pool=pool.filter(q=>q.slot!==last);
 const preferred=q=>opts.group?false:kind==='learn'?(!q.role||q.role==='base')&&q.slot<=1:kind==='build'?(!q.role||q.role==='base')&&q.slot>=2:kind==='fast'?q.role==='fast':kind==='react'?q.role==='react':false;
 const count=q=>s.seen[t.id+':'+kind+':'+q.slot]||0;
 // 役割別の未出題教材を優先し、その後はコース全体で最も露出が少ない例文を使う。
 return shuffle(pool,rng).sort((a,b)=>
  Number(preferred(b)&&!seenTotal(s,t,b,kind))-Number(preferred(a)&&!seenTotal(s,t,a,kind))||
  seenTotal(s,t,a,kind)-seenTotal(s,t,b,kind)||count(a)-count(b))[0].slot;
}
function priorTargets(s,unit,kind,day,rng){
 const earlier=d.units.slice(0,d.units.findIndex(u=>u.id===unit)).flatMap(u=>u.targets).filter(t=>!d.unit(unit).targets.includes(t)&&learned(s,t.id)&&poolFor(s,t,kind).length);
 const score=t=>{const r=s.records[t.id+':'+kind];return r?(r.due<=day?4:0)+(!r.ok?2:0):1;};
 return shuffle(earlier,rng).sort((a,b)=>score(b)-score(a));
}
// 反復練習の空欄：1回目＝大事な1語、2回目＝かたまり、3回目＝英文全体（空欄なし）
const verbForms={make:['make','makes','made','making'],buy:['buy','buys','bought','buying'],give:['give','gives','gave','given','giving'],send:['send','sends','sent','sending'],tell:['tell','tells','told','telling'],say:['say','says','said','saying'],ask:['ask','asks','asked','asking'],show:['show','shows','showed','shown','showing'],bring:['bring','brings','brought','bringing'],pick:['pick','picks','picked','picking'],care:['care','cares','cared','caring'],let:['let','lets','letting'],help:['help','helps','helped','helping'],take:['take','takes','took','taken','taking'],drop:['drop','drops','dropped','dropping'],deal:['deal','deals','dealt','dealing']};
function drillGap(item,q){
 const gap=q?.gap||'',en=q?.en||'',blank='　＿＿＿　';
 if(!item?.round||item.round===3||!gap||!en.includes(gap))return item?.round===3?{level:3,shown:'',answer:en}:{level:2,shown:en.replace(gap,blank),answer:gap};
 if(item.round===1){
  const g=item.group&&d.coreById?.(item.group),stem=(g?g.en.split(/\s+/)[0]:wordHints[item.target]||'').toLowerCase(),forms=verbForms[stem]||[stem,stem+'s',stem+'ed',stem+'ing'];
  const words=gap.split(/\s+/),i=words.findIndex(w=>forms.includes(w.toLowerCase().replace(/[^a-z']/g,'')));
  if(stem&&i>=0){const done=words.slice();done[i]=blank.trim();return {level:1,shown:en.replace(gap,done.join(' ')),answer:words[i].replace(/[^A-Za-z']/g,'')};}
 }
 return {level:2,shown:en.replace(gap,blank),answer:gap};
}
// 1つの表現につき、ちがう英文を3つ。よく使う組み合わせ（各3文）を1つ選び、3回とも同じ組み合わせで空欄を広げる。
// 組み合わせは出た回数の少ないものから（同じなら、その表現の代表の語で始まるもの）。回を重ねると別の組み合わせになる。
function drillChoices(s,t,rng){
 const seenN=slot=>s.seen[t.id+':example:'+slot]||0,main=(wordHints[t.id]||'').split(/\s+/)[0];
 const gs=shuffle((d.coreGroups||[]).filter(g=>g.target===t.id&&g.slots.length>=3&&g.slots.every(slot=>{const q=t.examples[slot];return q?.coreGap&&q.en.includes(q.coreGap);})),rng)
  .sort((a,b)=>a.slots.reduce((n,x)=>n+seenN(x),0)/a.slots.length-b.slots.reduce((n,x)=>n+seenN(x),0)/b.slots.length||Number(b.en.split(/\s+/)[0]===main)-Number(a.en.split(/\s+/)[0]===main));
 if(gs.length)return shuffle(gs[0].slots,rng).sort((a,b)=>seenN(a)-seenN(b)).slice(0,3).map(slot=>({slot,group:gs[0].id}));
 const rows=shuffle(poolFor(s,t,'recall'),rng).sort((a,b)=>seenN(a.slot)-seenN(b.slot)).slice(0,3).map(q=>({slot:q.slot}));
 while(rows.length&&rows.length<3)rows.push(rows[rows.length%Math.max(1,rows.length)]);
 return rows;
}
function drillPlan(s,unit,rng){
 // 表現が1つの試作では、組み合わせごとに3回
 if(isTrial(unit)){
  const gs=shuffle(groupsFor(unit),rng),seenN=(g,x)=>s.seen[g.target+':example:'+x]||0,picks=gs.map(g=>shuffle(g.slots,rng).sort((a,b)=>seenN(g,a)-seenN(g,b)).slice(0,3));
  return [1,2,3].flatMap(round=>gs.map((g,i)=>({target:g.target,kind:'recall',slot:picks[i][round-1],group:g.id,round,half:1})));
 }
 const list=shuffle(d.unit(unit).targets,rng),half=Math.ceil(list.length/2),items=[];
 [list.slice(0,half),list.slice(half)].forEach((part,h)=>{
  const picks=new Map(part.map(t=>[t.id,drillChoices(s,t,rng)]));
  [1,2,3].forEach(round=>{
   let order=shuffle(part,rng);
   // ラウンドの境目で同じ表現が続かないようにする
   if(order.length>1&&order[0].id===items.at(-1)?.target)order.push(order.shift());
   order.forEach(t=>{const c=picks.get(t.id)[round-1];if(c)items.push({target:t.id,kind:'recall',slot:c.slot,...(c.group?{group:c.group}:{}),round,half:h+1});});
  });
 });
 return items;
}
// 語順：表現ごとに通常の英文1つ＋よく使う組み合わせの英文1つ
// 試作：1つの表現で、同じ段階の問題を出た回数の少ないものから
function trialPlan(s,unit,kind,rng,n,opts={}){
 const t=d.unit(unit).targets[0],own=q=>s.seen[t.id+':'+kind+':'+q.slot]||0;
 return shuffle(poolFor(s,t,kind,opts),rng).sort((a,b)=>own(a)-own(b)||seenTotal(s,t,a,kind)-seenTotal(s,t,b,kind)).slice(0,n).map(q=>({target:t.id,kind,slot:q.slot}));
}
function buildPlan(s,unit,rng){
 if(isTrial(unit))return trialPlan(s,unit,'build',rng,6);
 const list=shuffle(d.unit(unit).targets,rng),first=[],second=[];
 list.forEach(t=>{
  const slot=choose(s,t,'build',rng);if(slot!==null)first.push({target:t.id,kind:'build',slot});
  const gs=shuffle(groupsFor(unit).filter(g=>g.target===t.id),rng).sort((a,b)=>(s.seen[recordKey({target:t.id,kind:'build',group:a.id})+':'+a.slots[0]]||0)-(s.seen[recordKey({target:t.id,kind:'build',group:b.id})+':'+b.slots[0]]||0));
  // 反復練習などで一度見た英文は避ける（全部見ていたら、出た回数の少ないもの）
  const used=t.examples.filter(q=>(s.seen[t.id+':example:'+q.slot]||0)>0).map(q=>q.slot);
  for(const g of gs){const gslot=choose(s,t,'build',rng,[...(slot===null?[]:[slot]),...used],{group:g.id});if(gslot!==null&&gslot!==slot&&!used.includes(gslot)){second.push({target:t.id,kind:'build',slot:gslot,group:g.id});break;}}
  if(!second.some(x=>x.target===t.id))for(const g of gs){const gslot=choose(s,t,'build',rng,slot===null?[]:[slot],{group:g.id});if(gslot!==null&&gslot!==slot){second.push({target:t.id,kind:'build',slot:gslot,group:g.id});break;}}
 });
 const items=[...first,...shuffle(second,rng)];
 for(let i=1;i<items.length;i++)if(items[i].target===items[i-1].target){const j=items.findIndex((x,p)=>p>i&&x.target!==items[i-1].target);if(j>i)[items[i],items[j]]=[items[j],items[i]];}
 return items;
}
// 共通の記録から今日の復習を作るときの差しこみ口（learning-next.js）。切り替える前は、いつも null が返る
let reviewSource=null;
// AIとの会話で出た苦手（learning-ai-record.js）。教材にあるものを、今日の復習に混ぜる。同じ表現がもう入っていれば足さない
let extraSource=null;const FORM=['build','transfer','fast','combine','extend','recall','related'],extraKinds=['build','transfer','fast'];
function extras(day=today(),rows=[]){const have=new Set(rows.filter(r=>FORM.includes(r.kind)&&!r.group).map(r=>r.target));return (extraSource?extraSource(day):[]).filter(id=>d.byId(id)&&!have.has(id));}
function withExtras(items,s,rng,day,size){const add=[];for(const id of extras(day,items).slice(0,3)){for(let i=0;i<extraKinds.length;i++){const kind=extraKinds[(day+i)%extraKinds.length],slot=choose(s,d.byId(id),kind,rng,[],{});if(slot!==null){add.push({target:id,kind,slot,source:'ai'});break;}}}return add.length?add.concat(items).slice(0,size):items;}
// 今日もう練習した英文（同じ日に、同じ文をくり返さないため）。記録や習得の判定には使わない
function practised(s,day=today()){
 const out=new Set();
 Object.entries(s.sessions).forEach(([k,o])=>{if(!o||o.revision!==revision||!Array.isArray(o.items)||!(s.finished[k]?.day===day||!o.complete&&o.pos))return;o.items.slice(0,o.complete?undefined:o.pos).forEach(i=>{if(!['learn','mean','sound','contrast','nuance'].includes(i.kind))out.add(i.target+'-'+i.slot);});});
 return out;
}
function plan(mode,stage,s=load()||empty(),rng=Math.random,day=today(),unit='u01',limit=12){
 const make=(t,kind,exclude=[],opts={},source='current')=>{const slot=choose(s,t,kind,rng,exclude,opts);return slot===null?null:{target:t.id,kind,slot,...(opts.group?{group:opts.group}:{}),...(opts.feature?{feature:opts.feature}:{}),...(source==='current'?{}:{source})};};
 if(mode==='review'){
  const next=stage==='due'&&reviewSource&&reviewSource(s,day,reviewSize(limit,day),rng);if(next)return withExtras(next.filter(valid),s,rng,day,reviewSize(limit,day));
  const due=stage==='random'||stage?.startsWith('weak')?reviewRows(s,stage,day,rng):dueRows(s,day),used=new Set(),items=[];
  // 1セット内では同じ中核語句が3技能分重ならないようにする。他の期限は残す。
  for(const r of due){
   if(r.group&&used.has(r.group))continue;
   const item=make(d.byId(r.target),r.kind,[r.slot],r.group?{group:r.group}:r.feature?{feature:r.feature}:{},'review');
   // 反復練習の復習は空欄なし（3回目の形）から。前回言えなかったものは、かたまりの空欄（2回目の形）
   if(item&&item.kind==='recall'&&(d.coreGroups||[]).some(g=>g.target===item.target))item.round=r.ok?3:2;
   if(item){items.push(item);if(r.group)used.add(r.group);}
   if(items.length===reviewSize(limit,day))break;
  }
  return stage==='due'?withExtras(items,s,rng,day,reviewSize(limit,day)):items;
 }
 if(!validStage(mode,stage))return [];
 unit=d.unit(unit).id;
 if(stage==='test')return hasExtra(mode,stage,unit)?testPlan(s,rng,unit):[];
 if(merged(mode,stage,unit))return stage==='recall'?drillPlan(s,unit,rng):buildPlan(s,unit,rng);
 if(compoundKind(stage)&&!hasCompound(unit)||extraStages[stage]&&!hasExtra(mode,stage,unit))return [];
 // 弱い音：音の種類ごとに1問ずつ
 if(stage==='sound'){
  const rows=[...new Map(unitBank('sounds',unit).map(q=>[q.feature,q.target])).entries()],n=([f,t])=>s.records[t+':sound:'+f]?.attempts||0;
  // 1回12問まで。出た回数の少ない音から
  return shuffle(shuffle(rows,rng).sort((a,b)=>n(a)-n(b)).slice(0,12),rng).map(([feature,target])=>make(d.byId(target),'sound',[],{feature})).filter(Boolean);
 }
 // 分野別：同じ音を、ちがう英文で2回ずつ
 if(soundGroups[stage]){
  const rows=[...new Map(unitBank('sounds',unit).filter(q=>soundGroups[stage].includes(q.feature)).map(q=>[q.feature,q.target])).entries()];
  const one=shuffle(rows,rng).map(([feature,target])=>make(d.byId(target),'sound',[],{feature})).filter(Boolean),two=shuffle(one,rng);
  if(two.length>1&&two[0].feature===one.at(-1)?.feature)two.push(two.shift());
  return [...one,...two.map(x=>make(d.byId(x.target),'sound',[x.slot],{feature:x.feature})).filter(Boolean)];
 }
 if(stage==='listen-speed')return shuffle(d.unit(unit).targets,rng).map(t=>make(t,'listen')).filter(Boolean).slice(0,10);
 if(coreStageValid(mode,stage)){
  const kind=coreKinds[stage],groups=shuffle(groupsFor(unit),rng),items=[];
  for(const g of groups){
   // 通常の想起、語順、発話では直近の他技能の例文を避ける。
   const excluded=['recall','build','fast'].filter(k=>k!==kind).map(k=>s.recent[recordKey({target:g.target,kind:k,group:g.id})]).filter(Number.isInteger);
   const item=make(d.byId(g.target),kind,excluded,{group:g.id},'core');
   if(item)items.push(item);
  }
  // 同じ動詞が連続しにくい順に並べ、問題の丸暗記を減らす。
  for(let i=1;i<items.length;i++)if(items[i].target===items[i-1].target){
   const j=items.findIndex((x,p)=>p>i&&x.target!==items[i-1].target);
   if(j>i)[items[i],items[j]]=[items[j],items[i]];
  }
  return items;
 }
 if(mode==='related'){
  const spec=relatedSpec(stage),group=d.coreById?.(spec.target),did=practised(s,day),again=(t,q)=>Number(did.has(t.id+'-'+q.slot));
  // 種類で選んだとき：その種類の組み合わせを順番に回り、苦手 → 出た回数の少ない文から
  if(spec.type){
   const weak=g=>{const r=s.records[recordKey({target:g.target,kind:'related',group:g.id})];return r&&!r.ok?1:0;};
   const rows=shuffle(typeGroups(spec.type,unit),rng).sort((a,b)=>weak(b)-weak(a)).map(g=>{const t=d.byId(g.target);return shuffle(poolFor(s,t,'related',{group:g.id}),rng).sort((a,b)=>again(t,a)-again(t,b)||seenTotal(s,t,a,'related')-seenTotal(s,t,b,'related')).map(q=>({target:t.id,kind:'related',slot:q.slot,group:g.id}));}),out=[];
   while(out.length<spec.count&&rows.some(r=>r.length))for(const r of rows)if(r.length&&out.length<spec.count)out.push(r.shift());
   return out;
  }
  if(group){
   if(!d.unit(unit).targets.some(t=>t.id===group.target))return [];
   const t=d.byId(group.target),last=s.recent[recordKey({target:t.id,kind:'related',group:group.id})];
   return shuffle(poolFor(s,t,'related',{group:group.id}),rng).sort((a,b)=>again(t,a)-again(t,b)||Number(a.slot===last)-Number(b.slot===last)||seenTotal(s,t,a,'related')-seenTotal(s,t,b,'related')||Number(!!group.applied?.includes(a.slot))-Number(!!group.applied?.includes(b.slot))).slice(0,spec.count).map(q=>({target:t.id,kind:'related',slot:q.slot,group:group.id}));
  }
  const targets=spec.target==='learned'?d.targets.filter(t=>learned(s,t.id)):d.unit(unit).targets.filter(t=>spec.target==='all'||t.id===spec.target);
  const score=r=>r?(r.due<=day?4:0)+(!r.ok?2:0):1;
  const priority=t=>Math.max(score(s.records[t.id+':related']),...(d.coreGroups||[]).filter(g=>g.target===t.id).map(g=>score(s.records[recordKey({target:t.id,kind:'related',group:g.id})])));
  const batches=shuffle(targets,rng).sort((a,b)=>priority(b)-priority(a)).map(t=>{
   const last=s.recent[t.id+':related'];
   const priorityFor=q=>{const r=q.coreId&&s.records[recordKey({target:t.id,kind:'related',group:q.coreId})];return r?(r.due<=day?4:0)+(!r.ok?2:0):1;};
   const repeated=q=>Number(q.slot===(q.coreId?s.recent[recordKey({target:t.id,kind:'related',group:q.coreId})]:last));
   const rows=shuffle(poolFor(s,t,'related'),rng).sort((a,b)=>again(t,a)-again(t,b)||priorityFor(b)-priorityFor(a)||repeated(a)-repeated(b)||seenTotal(s,t,a,'related')-seenTotal(s,t,b,'related'));
   return rows.map(q=>({target:t.id,kind:'related',slot:q.slot,...(q.coreId?{group:q.coreId}:{})}));
  }).filter(a=>a.length);
  const items=[];
  // 一巡ごとに異なる表現を混ぜ、同じ例文はセット内に一度だけ。
  while(items.length<spec.count&&batches.some(a=>a.length)){
   for(const batch of batches){if(batch.length&&items.length<spec.count)items.push(batch.shift());}
  }
  return items;
 }
 if(isTrial(unit)&&stage!=='learn')return stage==='check'?[...trialPlan(s,unit,'fast',rng,3,{check:true}),...trialPlan(s,unit,'build',rng,3)]:trialPlan(s,unit,stage,rng,6);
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
 if(item.feature){const k=recordKey(item);count(k+':'+item.slot);s.recent[k]=item.slot;}
 if(item.group){const groupKey=recordKey(item);count(groupKey+':'+item.slot);s.recent[groupKey]=item.slot;}
}
function record(s,item,ok,day=today(),assessment=null){
 seen(s,item);
 if(item.kind==='learn')return;
 const id=recordKey(item),p=s.records[id];
 let level=0,due=day+1,slot=item.slot;
 const guided=assessment?.hintLevel==='pattern'||assessment?.hintLevel==='word';
 if(ok&&p){
  if(!guided&&p.due<=day&&item.slot!==p.slot){level=Math.min(p.level+1,intervals.length-1);due=day+intervals[level];}
  else{level=p.level;due=p.due;slot=p.slot;}
 }
 // 聞き直し・ゆっくりで正解したとき：不正解にはしない。段階は進めず、翌日に「1回で聞き取れるか」を確かめる
 if(ok&&p&&!guided&&assessment?.assisted&&['listen','sound','react'].includes(item.kind)){level=p.level;slot=p.slot;due=Math.max(p.due,day+1);}
 // 同じ日の関連練習で一度苦手とした型は、別の語句が言えたことだけでは消さない。
 const retainedWeak=ok&&p&&!p.ok&&(guided||((item.kind==='related'||item.group||item.source==='review')&&p.due>day));
 s.records[id]={...p,target:item.target,kind:item.group?groupKind(item.kind):item.kind,...(item.group?{group:item.group}:{}),...(item.feature?{feature:item.feature}:{}),slot,level,due,ok:!!ok&&!retainedWeak,attempts:(p?.attempts||0)+1,...(!retainedWeak&&assessment&&!(guided&&ok&&p?.ok&&p.assessment&&!['pattern','word'].includes(p.assessment.hintLevel))?{assessment}:{} )};
 // 合同課題で別表現も練習するが、個別に検証できないため旧表現の習熟度は自動で上げない。
}
// 苦手には7日分の優先を付ける。長く期限超過した定着済み語句も取りこぼさない。
function dueRows(s=load()||empty(),day=today()){
 return Object.values(s.records).filter(r=>d.byId(r.target)&&Object.hasOwn(labels,r.kind)&&Number.isInteger(r.slot)&&(!r.group||validGroup(r)||r.kind==='fast'&&validGroup({...r,kind:'related'}))&&(!extraStages[r.kind]||!!example(r))&&r.due<=day).sort((a,b)=>(a.due-(a.ok?0:7))-(b.due-(b.ok?0:7))||a.due-b.due||Number(a.ok)-Number(b.ok));
}
// 苦手集中：期限に関係なく、いま苦手のもの（力でしぼれる）。ランダム：定着したものも入れて、練習したものから
const abilityKinds={mean:['mean'],nuance:['contrast','nuance'],form:['recall','build'],listen:['listen','sound'],speed:['fast','related'],apply:['react','transfer','combine','extend']};
const abilityNames={mean:'意味',nuance:'ニュアンス',form:'文型・語順',listen:'聞き取り',speed:'瞬間発話',apply:'応用'};
function reviewRows(s=load()||empty(),stage='weak',day=today(),rng=Math.random){
 const rows=dueRows(s,Infinity);if(stage==='random')return shuffle(rows,rng);
 const kinds=abilityKinds[stage.slice(5)];
 return rows.filter(r=>!r.ok&&(!kinds||kinds.includes(r.kind)));
}
const reviewStage=x=>['weak','random'].includes(x)||/^weak-/.test(x||'')&&!!abilityKinds[x.slice(5)]?x:'due';
// ユニットテスト：力ごとに5問。出た回数の少ない問題から、できるだけちがう表現で
const testParts=[['mean',['mean']],['nuance',['contrast']],['form',['build']],['listen',['listen','listen','listen','sound','sound']],['speed',['fast']],['apply',['transfer']]];
function testPlan(s,rng,unit='u01'){
 if(isTrial(unit))return testParts.flatMap(([ab,kinds])=>trialPlan(s,unit,kinds[0],rng,5).map(x=>({...x,ab})));
 const all=d.unit(unit).targets,used={},items=[];
 for(const [ab,kinds] of testParts){
  const rows=shuffle(all,rng).sort((a,b)=>(used[a.id]||0)-(used[b.id]||0)).slice();let n=0;
  for(const t of rows){
   if(n===5)break;const kind=kinds[n%kinds.length];let feature;
   if(kind==='sound'){const fs=shuffle([...new Set((d.sounds||[]).filter(q=>q.target===t.id).map(q=>q.feature))],rng);if(!fs.length)continue;feature=fs[0];}
   const slot=choose(s,t,kind,rng,[],feature?{feature}:{});if(slot===null)continue;
   items.push({target:t.id,kind,slot,...(feature?{feature}:{}),ab});used[t.id]=(used[t.id]||0)+1;n++;
  }
 }
 return items;
}
// 自力でできたものだけを数える（聞き直し・ヒントありは入れない）
const testScore=rows=>testParts.map(([ab])=>{const a=rows.filter(r=>r.ab===ab),ok=a.filter(r=>r.ok&&!r.assessment?.assisted).length;return {ab,name:abilityNames[ab],n:a.length,ok,pass:a.length>=5&&ok/a.length>=.8};});
function dayLabel(n){if(!Number.isFinite(n))return '—';const x=new Date(n*86400000);return (x.getUTCMonth()+1)+'/'+x.getUTCDate();}
function session(mode,stage,s=load()||empty(),restart=false,rng=Math.random,day=today(),unit='u01',limit=12){
 const k=sk(mode,stage,unit),old=s.sessions[k];
 if(!restart&&old?.revision===revision&&!old.complete&&Array.isArray(old.items)&&old.items.length&&old.items.every(valid)&&Number.isInteger(old.pos)&&old.pos>=0&&old.pos<old.items.length)return old;
 // 旧版の途中セットだけ新形式で出し直す。回答済みの記録・復習日は残る。
 const items=plan(mode,stage,s,rng,day,unit,limit);
 const out={revision,items,pos:0,results:[],complete:false};
 s.sessions[k]=out;if(items.length)s.order[k]=items[0].target;
 save(s);return out;
}
function retry(s,mode,stage,old,rng=Math.random,all=false,unit='u01'){
 const rows=shuffle(old.results.filter(r=>all||!r.ok),rng),items=[];
 for(const r of rows){
  const excluded=[r.slot,...items.filter(x=>x.target===r.target&&x.kind===r.kind).map(x=>x.slot)];
  const t=d.byId(r.target),opts={combined:r.source==='combined',...(r.group?{group:r.group}:{}),...(r.feature?{feature:r.feature}:{})};
  let slot=choose(s,t,r.kind,rng,excluded,opts);
  if(r.kind==='related'||r.group){
   const candidates=poolFor(s,t,r.kind,opts).filter(q=>!excluded.includes(q.slot));
   if(!candidates.length){
    if(r.group){const fallback=poolFor(s,t,r.kind,opts).filter(q=>q.slot!==r.slot);if(fallback.length)slot=shuffle(fallback,rng)[0].slot;else continue;}
    else continue;
   }else{
   // 同じセットの他の問題も可能な限り避ける。
   const unused=candidates.filter(q=>!old.items.some(x=>x.target===r.target&&x.kind===r.kind&&x.slot===q.slot));
   const pool=unused.length?unused:candidates;
   slot=shuffle(pool,rng).sort((a,b)=>seenTotal(s,t,a,r.kind)-seenTotal(s,t,b,r.kind))[0].slot;
   }
  }
  // 組み合わせ再挑戦でも同じ解答の暗唱にしない。単独応用の別場面を用いる場合もある。
  if(r.source==='combined'&&(slot===null||slot===r.slot)){slot=choose(s,t,r.kind,rng,excluded);opts.combined=false;}
  if(slot!==null)items.push({target:r.target,kind:r.kind,slot,...(r.group?{group:r.group}:{}),...(r.feature?{feature:r.feature}:{}),source:opts.combined?'combined':r.source==='combined'?'current':r.source});
 }
 const out={revision,items,pos:0,results:[],complete:false,retry:true};s.sessions[sk(mode,stage,unit)]=out;save(s);return out;
}
// 既存のbool呼び出しも引き続き有効。自己評価の内容・客観判定・補助使用を別々に保存する。
function assessmentFor(input){
 if(!input||typeof input!=='object')return null;
 const kinds={self:['quick','considered','alternative','unable','assisted','recalled'],objective:['correct','incorrect','skipped'],learn:['confirmed']};
 if(!Object.hasOwn(kinds,input.method)||!kinds[input.method].includes(input.outcome))return null;
 const a={method:input.method,outcome:input.outcome,assisted:input.assisted===true,replays:Number.isInteger(input.replays)?Math.max(0,input.replays):0};
 if(Number.isInteger(input.audioPlays)&&input.audioPlays>=0)a.audioPlays=Math.min(input.audioPlays,99);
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
function coreStatus(s,g,day=today()){
 const rows=['recall','build','fast'].map(kind=>s.records[recordKey({target:g.target,kind,group:g.id})]).filter(Boolean);
 const spoken=rows.find(r=>r.kind==='fast');
 return {attempted:rows.length>0,spoken:!!(spoken?.ok&&!spoken.assessment?.assisted&&!['pattern','word'].includes(spoken.assessment?.hintLevel)),weak:rows.some(r=>!r.ok),due:rows.some(r=>r.due<=day)};
}
function summary(s=load()||empty(),unit=null){
 const records=Object.values(s.records).filter(r=>d.byId(r.target)&&Object.hasOwn(labels,r.kind)&&(!unit||unitOf(d.byId(r.target))===unit));
 const now=dueRows(s);return {due:now.filter(r=>!unit||unitOf(d.byId(r.target))===unit).length+extras(today(),now).filter(id=>!unit||unitOf(d.byId(id))===unit).length,targets:new Set(records.map(r=>r.target)).size,attempts:records.reduce((n,r)=>n+(r.attempts||0),0),long:new Set(records.filter(r=>!r.group&&r.level>=2&&r.ok&&!['pattern','word'].includes(r.assessment?.hintLevel)&&['fast','react','transfer','nuance'].includes(r.kind)).map(r=>r.target)).size,next:records.filter(r=>r.due>today()).sort((a,b)=>a.due-b.due)[0]?.due};
}
// いまのユニット：準備のできたユニットを前から見て、まだ終わっていない練習があるもの。全部終わっていれば最後のユニット
const readyUnits=()=>d.readyUnits?d.readyUnits():d.units.slice(0,1);
const unitLeft=(u,s)=>['expression','speaking'].some(m=>stagesFor(m,u.id).some(x=>!s.finished[sk(m,x[0],u.id)]));
const currentUnit=(s=load()||empty())=>{const a=readyUnits();return a.find(u=>unitLeft(u,s))||a[a.length-1];};
// 次にする練習：やりかけ → まだの練習 → もう一度
function nextStage(mode,s=load()||empty(),unit=currentUnit(s).id){
 const list=stagesFor(mode,unit),k=id=>sk(mode,id,unit),open=list.find(x=>{const o=s.sessions[k(x[0])];return o&&o.revision===revision&&!o.complete&&o.items&&o.items.length>o.pos;}),next=list.find(x=>!s.finished[k(x[0])]),x=open||next||list[0];
 return {unit,id:x[0],name:x[1],open:!!open,again:!open&&!next};
}
window.LEARNING_COURSE={practised,isTrial,readyUnits,currentUnit,nextStage,typeNames,typeGroups,hasExtra,inUnit,soundGroups,setExtraSource:f=>{extraSource=f;},extras,setReviewSource:f=>{reviewSource=f;},valid,key,revision,stages,stagesFor,groupsFor,recordKey,coreStatus,labels,sk,validStage,stageInfo,empty,load,save,failed:()=>failed,shuffle,example,plan,record,session,retry,commit,dueRows,summary,today,dayLabel,learned,unitOf,poolFor,choiceAssessment,compoundKind,wordTiles,orderTiles,orderResult,altOrders,stepsFor,reviewRows,reviewStage,abilityKinds,abilityNames,testScore,wordSequence,wordOrderCorrect,moveWord,shuffledWords,speechHint,patternHint,reviewSize,reviewSizes,drillGap,mergedStages};
})();
