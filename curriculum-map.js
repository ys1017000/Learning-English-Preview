/* 既存教材の索引。既存データ自体や記録IDをコピー・変更しない。
   direct: 内容を見て割り当てた項目、candidate: ジャンルによる仮分類、pending: 個別確認が必要。
   教材数は項目数（型・文法ノート等は中に複数の例文がある）。異なる教材の重複は除外しない。
   端末で追加されたマイ単語・DM・学習記録は対象にしない。
*/
(function(){
  'use strict';
  const g=window;
  function expand(spec){const out={}; for(const [u, ids] of Object.entries(spec)) for(const id of ids.split(' ')) if(id) out[id]=u; return out;}
  const grammar=expand({
    u01:'word-order',u05:'adj-noun adj-noun-2 adverb-position',u07:'frequency',u08:'prepositions',
    u11:'long-time',u13:'time-someday intend expected-supposed',u15:'remember',u16:'comparative as-as',u17:'for-usage think-of-about',
    u18:'how-adj else-other',u21:'present-perfect there-have-been',u23:'get-adj think-have',u27:'linking contractions',
    u28:'lately-recently',u32:'thought-would',u33:'would-could would-distance modal-perfect',u34:'hope-wish',u36:'being-done',
    u37:'svoc',u38:'past-perfect',u39:'even',u48:'small-mistakes',u51:'think-simple think-person think-thing',
    u52:'think-phrases think-naru think-image',u58:'think-soft'
  });
  const pat=expand({
    u04:'whose',u06:'tag-question',u07:'i-usually freq-be what-do-you-usually how-often',
    u11:'i-went what-did-you did-you-again it-was-degree it-was-but it-took-me',u12:'while-ing while-was',
    u13:'going-to was-gonna i-wasnt-going-to about-to supposed-to ive-decided',u14:'you-must-be d-better',
    u15:'i-want-to promise-not-to cant-stop spent-all-day kept-ing',u16:'the-most the-more take-longer even-better',
    u17:'happy-with excited-about worried-about sorry-about proud-of interested-in good-at good-for thank-for reminds-of looking-forward means-a-lot during-noun',
    u18:'how-adj how-much-know how-much-is how-many how-long-take how-far how-well what-kind',u19:'adj-because thats-why due-to',
    u20:'can-we-get how-about get-whatever',u21:'have-you-ever ive-been havent-yet ever-since how-long-have',
    u22:'were-out-of ran-out-of get-out-of ended-up',u23:'happy-got-to made-me is-giving-me',u26:'could-you can-i do-you-mind-if ask-to ask-for',
    u28:'how-going how-things what-up-to',u29:'so-you-mean what-mean how-say just-to-make-sure',u30:'how-did-go favorite-thing',
    u31:'im-a-little i-feel im-sorry-if cant-wait i-had-great',u32:'my-opinion i-think-because reasons most-important not-a-fan',
    u33:'we-could i-think-i-might mustve you-must-have',u34:'i-wish-could even-if',u35:'which-btw ask-someone-works',
    u37:'stay-adj',u39:'its-just-that no-matter-what',u42:'thing-for',u43:'i-hope-to',u44:'way-too-for-me',
    u45:'is-it-normal not-polite-to',u46:'stand-for i-support im-against going-to-protest',u47:'i-get-that great-except',
    u48:'didnt-mean not-that sorry-i',u51:'in-a-row or-so',u52:'i-mean it-means',u55:'let-me-x dont-know-what',
    u58:'appreciate',u59:'works-for works-time okay-with okay-with-you check-with better-not-to figure-out-dates'
  });
  // 旧教材の仮分類・未分類を、使う文法と会話目的に基づいて明示的に割り当てる。
  Object.assign(pat,expand({
    u01:'here-comes',u05:'looks-cute thats-adj you-look youre-so can-look can-sound',u06:'are-you-free',
    u10:'i-love-your best-ever',u11:'used-to-do didnt-even i-realized how-long-for',u13:'i-hope ill-make-it thinking-of',u14:'lets-not',
    u15:'i-just-want spent-most',u16:'i-prefer out-of-10',u17:'used-to youre-good-at for-the-sake',u18:'not-sure-how-much',
    u19:'if-you-get in-the-meantime',u20:'go-see thinking-where pick-up-on-way',u21:'heard-from',u22:'keep-an-eye get-to-know',u23:'i-figured',
    u24:'variety-of neither-nor',u25:'you-seem cheering i-hope-you sounds dont-worry-if dont-push good-luck-with must-be-nice you-deserve',
    u26:'do-you-want id-love-but id-like-to ask-person ask-someone-at ask-if if-you-want take-you-out come-see-my',
    u28:'on-my-plate',u29:'let-me-know',u30:'how-was what-think ask-about out-of-curiosity i-wonder',u32:'dont-you-think',
    u33:'would-be-nice i-could-offer',u34:'if-i-were-you shouldnt-have shouldve',u39:'if-you-get-chance while-contrast even-if-just',
    u48:'sorry-for was-that-too-far',u54:'that-means'
  }));
  const patGroups={'受け入れる・都合':'u59','気持ち＋前置詞':'u17','お礼・効果':'u31','提案・誘う':'u26','気遣う・ほめる':'u25','願い・予定':'u13','経験・過去':'u11','謝る・気持ち':'u48','意見・理由':'u32','聞く・質問':'u30','How ＋形容詞（どれくらい？）':'u18','想像の would / could':'u33','ask の型（頼む・聞く）':'u26','while / during':'u39','mean / means（説明する）':'u52','気持ちを言う':'u31','聞き返す・つなぐ':'u29','out of の型（なくなる・中から）':'u22','政治・社会の話':'u46'};
  const quizUnits=[
    48,48,48,48,48,48,52,48,47,47,49,32,50,29,29,29,50,29,30,48,48,33,26,26,26,26,59,26,31,31,31,31,31,31,25,31,25,47,20,34,28,28,55,
    17,17,13,17,42,17,17,31,32,22,9,9,9,42,31,31,31,42,42,33,14,58,58,58,58,22,58,15,15,15,15,32,21,25,44,25
  ];
  const scenes=expand({u25:'cheer thanks praise celebrate',u26:'invite',u28:'daily contact',u31:'worry miss',u42:'love honest',u48:'sorry talk'});
  const reading=expand({u13:'r01 r04',u28:'r02 r03 r05 r10',u45:'r06',u31:'r07 r11',u43:'r08',u48:'r09'});
  const long=expand({u45:'L04 L07',u42:'L05 D05 D06',u43:'L06',u28:'L01 L02 L03 L08',u46:'D01 D02 D03',u58:'D04',u48:'D07'});
  const baseGroups={'恋人・パートナーへの思いやり':'u42','愛情・絆を深める表現':'u42','would / could 恋人同士の会話':'u33','単語 (単体)':'u09','熟語 (イディオム)':'u22','単語・熟語 (形容詞＋名詞)':'u05','単語・熟語 (副詞＋動詞)':'u05','友達・カジュアル雑談':'u28','共感する・寄り添う':'u25','励ます・応援する':'u25','会話フレーズ':'u10','語彙・コロケーション':'u09','実践フレーズ':'u20','音のつながり（リンキング）':'u27','気持ち・関係を伝える':'u42','話し合い・意見の違い':'u47','不安・悩みを受け止める':'u31','差別・人権・文化を話す':'u46','自分の経験・自分らしさ':'u28','謝る・誤解をとく':'u48','短く言える版':'u51','else / tell you what':'u22','会う直前・会ったときの一言':'u10','会う前：食事':'u20','会う前：観光':'u20','会う前：家で過ごす':'u28','会う前：再会・別れ際':'u10','場面で言う（旧ロールプレイ）':'u20','メッセージの一言（旧・手紙）':'u58'};
  const normalize=s=>String(s).trim().toLowerCase().replace(/[’‘]/g,"'").replace(/\s+/g,' ');
  function build(w=g){
    const result=[],seen=new Set();
    const add=(source,id,unit,skill,status)=>{
      const key=source+':'+id; if(seen.has(key))return; seen.add(key);
      result.push({key,source,id,unit:unit||null,skill,status:unit?(status||'candidate'):'pending'});
    };
    const arr=(v)=>Array.isArray(v)?v:[];
    const objects=(source,items,units,skill,guess)=>arr(items).forEach(x=>add(source,x.id,units[x.id]||(guess&&guess(x)),skill,units[x.id]?'direct':'candidate'));
    const tuples=(source,items,skill,guess)=>arr(items).forEach(x=>add(source,x[0],guess&&guess(x),skill));
    const keys=(source,items,skill,unit)=>Object.keys(items||{}).forEach(x=>add(source,x,unit,skill));
    objects('grammar',w.GR?.TOPICS,grammar,'grammar');
    arr(w.PT?.PATTERNS).forEach(x=>add('pattern',x.id,x.courseUnit||pat[x.id]||patGroups[x.group],'instantSpeech',x.courseUnit||pat[x.id]?'direct':'candidate'));
    arr(w.NUANCE_QUIZ).forEach(x=>{const n=quizUnits[Number(x[0].slice(1))-1];add('nuanceQuiz',x[0],n?'u'+String(n).padStart(2,'0'):null,'nuance','direct');});
    objects('reading',w.READING,reading,'nuance');
    objects('longListening',w.LISTEN_LONG,long,'listening');
    arr(w.CONTENT?.SCENES).forEach(x=>arr(x.p).forEach(p=>add('scene',x.id+'|'+normalize(p[0]),scenes[x.id],'expression')));
    Object.entries(w.CONTENT?.MEET||{}).forEach(([k,v])=>arr(v.p).forEach(p=>add('meet',k+'|'+normalize(p[0]),k==='meal'?'u20':'u28','conversation')));
    arr(w.CONTENT?.ROLEPLAYS).forEach(x=>add('roleplay',x.id,'u20','conversation'));
    arr(w.CONTENT?.TOPICS).forEach(x=>add('topic',normalize(x[1]),x[0]===1?'u30':x[0]===2?'u41':'u50','conversation'));
    arr(w.CONTENT?.CHATTER).forEach(x=>add('chatter',normalize(x[0]),'u30','conversation'));
    const phraseUnits=new Map();
    function hint(en,unit){
      if(!unit)return;
      const k=normalize(en), a=phraseUnits.get(k)||new Set();a.add(unit);phraseUnits.set(k,a);
    }
    function match(en){const a=phraseUnits.get(normalize(en));return a&&a.size===1?[...a][0]:null;}
    arr(w.EA?.BASE_PHRASES).forEach(x=>{const u=baseGroups[x[0]];add('basePhrase',x[0]+'|'+normalize(x[1]),u,'expression');hint(x[1],u);});
    arr(w.CONTENT?.SCENES).forEach(x=>arr(x.p).forEach(p=>hint(p[0],scenes[x.id])));
    // 同一の英文に限り、候補ユニットが一意なら補助説明へ引き継ぐ。複数・不明は要確認。
    if(w.RM?.allCards)arr(w.RM.allCards()).forEach(x=>add('roadmapCard',normalize(x[0]),match(x[0]),'instantSpeech'));
    // オフラインの開発検査では静的同梱パックも数える。端末に保存されたマイ単語は読まない。
    arr(w.STATIC_BUNDLES).forEach(pack=>arr(pack.items).forEach(x=>{const u=match(x[0]);add('bundledPhrase',pack.id+'|'+normalize(x[0]),u,'expression');}));

    arr(w.WT_FAM).forEach(x=>add('wordFamily',x.split('=')[0],'u24','vocabulary'));
    arr(w.WT_IDIOMS).forEach(x=>add('idiom',x[0],'u22','vocabulary'));
    keys('dictionary',w.WT_DICT,'vocabulary',null);
    Object.keys(w.NUANCE||{}).forEach(x=>add('nuanceNote',x,match(x),'nuance'));
    Object.keys(w.USAGE||{}).forEach(x=>add('usageNote',x,match(x),'expression'));
    keys('swap',w.SWAP,'vocabulary','u52');
    keys('cardChunks',w.CARD_CHUNKS,'instantSpeech','u39');
    keys('listeningWords',w.LISTEN_WORDS,'vocabulary',null);
    keys('dmWordExample',w.DM_WORD_EX,'vocabulary',null);
    arr(w.GRAMMAR_RULES).forEach(x=>add('grammarTip',x[0],null,'grammar'));
    arr(w.FR?.FRAMES).forEach(x=>add('frame',String(x.re),null,'instantSpeech'));
    arr(w.DM?.PATTERNS).forEach(x=>add('dmPattern',String(x.re),null,'nuance'));
    objects('chunk',w.CHUNK_DATA,{},'instantSpeech',()=> 'u39');
    tuples('iikae',w.IIKAE,'expression',()=> 'u52');
    tuples('rephrase',w.REPHRASE,'listening',()=> 'u54');
    tuples('repair',w.TATE,'conversation',()=> 'u59');
    objects('kudaki',w.KUDAKI,{},'expression',()=> 'u52');
    objects('kudakiExplain',w.KUDAKI_EXPLAIN,{},'expression',()=> 'u53');
    objects('kudakiCompare',w.KUDAKI_COMPARE,{},'nuance',()=> 'u58');
    objects('talkPrompt',w.TALK?.PROMPTS,{},'conversation',x=>({food:'u20',travel:'u28',home:'u28',culture:'u45',daily:'u28',values:'u41'})[x.cat]);
    return result;
  }
  function audit(items){
    const out={direct:0,candidate:0,pending:0,sources:{},units:{}};
    items.forEach(x=>{out[x.status]++;out.sources[x.source]=(out.sources[x.source]||0)+1;if(x.unit){const u=out.units[x.unit]||(out.units[x.unit]={direct:0,candidate:0});u[x.status]++;}});
    return out;
  }
  g.CURRICULUM_MAP={build,audit,quizUnit:id=>{const n=quizUnits[Number(String(id).slice(1))-1];return n?'u'+String(n).padStart(2,'0'):null;},hasQuiz:id=>quizUnits.includes(Number(String(id).slice(1)))};
})();
