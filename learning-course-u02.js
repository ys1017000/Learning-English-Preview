/* ユニット02の見直しと試作（v197-p33）。
   1. 6表現の和訳・場面・問いのずれを直す。番号は変えないので、これまでの記録は続く
   2. 試作：be late / run late の1表現だけ、ユニット01と同じ全部の段階の教材を作る。
      「試作ユニット（u02t）」として別に開く。いまのユニット02の出題（6表現を横断する練習）は変えない
   英文は Claude が作成・確認。英語の母語話者の確認はまだ。 */
(function () {
  'use strict';
  const w = typeof window !== 'undefined' ? window : globalThis, D = w.LEARNING_COURSE_DATA;
  if (!D || !D.units || !D.coreById || !D.addAnswerRef) return;
  // 1. 見直し：[例文の番号, 直す欄]
  const FIX = {
    'be-ready-3': { scene: '来週、友だちが旅行に行く。準備のようすを聞く。' },
    'be-ready-4': { scene: '友だちが玄関で待っている。まだカバンに荷物を入れている。' },
    'be-ready-12': { ja: '発表の準備が、まだ少し残っているんだ。あと10分もらえる？' },
    'be-worried-14': { goal: '時間配分が心配だと伝え、上司に予定を聞いてみると話す。' },
    'be-worried-8': { scene: '友だちが、もう終わった失敗をまだ気にしている。', ja: 'もうそのことは心配しないで。' },
    'work-on-7': { scene: 'むずかしい課題がある。同僚に声をかける。', ja: 'これ、一緒に取り組める？' },
    'work-on-8': { scene: '「最近、何をがんばっているの？」と聞かれて。', ja: '最近は、英語の勉強をがんばっているよ。' },
    'work-on-12': { ja: '料理の腕をみがいているんだ。もっと家で食事を作りたいから。' },
    'feel-like-2': { scene: '長い一日のあと。体の調子を聞かれて。', ja: 'ちょっと疲れた感じがする。', tip: 'feel ＋ 形容詞は、体や気持ちの状態。「〜したい気分」の feel like とは別の形。' },
    'feel-like-12': { ja: '今日は、あまりハイキングの気分じゃないんだ。来週末にしない？' },
    'have-time-2': { ja: 'お昼を食べる時間がない。' },
    'have-time-8': { ja: '今日は、お昼の時間を取れるよ。' },
    'have-time-9': { ja: 'いいよ、今なら少し時間があるから。' },
    'be-late-1': { scene: '待ち合わせに向かっている。まだ着いていない。' },
    'be-late-3': { scene: '電車の中から、同僚に電話で知らせる。' },
    'be-late-8': { scene: '二人で出かける日。支度に時間がかかっている。' }
  };
  D.units[1].targets.forEach(t => t.examples.forEach(q => { if (FIX[q.id]) Object.assign(q, FIX[q.id]); }));

  // 2. 試作：be late / run late
  const T = D.byId('be-late'), ID = 'be-late', norm = D.normalise;
  const push = q => {
    if (T.examples.some(x => norm(x.en) === norm(q.en))) throw Error('duplicate: ' + q.en);
    q.slot = T.examples.length; q.target = ID; q.id = ID + '-' + q.slot; q.added = true; T.examples.push(q); D.addAnswerRef(q.en, ID + ':example:' + q.slot); return q.slot;
  };
  // [ID, 型, 意味, 今ある文 [番号, 空欄], 基本文 [場面, 和訳, 英文, 空欄], 応用文 [場面, 和訳, 英文]]
  const GROUPS = [
    ['run', 'be running late', '（このままだと）遅れそう・遅れている', [[1, 'running a bit late'], [3, 'running late'], [8, 'running late']], [
      ['家を出るのが遅くなった。待ち合わせの相手に電話する。', 'ごめん、遅れそう。', "Sorry, I'm running late.", 'running late'],
      ['二人で出かける前。相手がのんびりしている。', '遅れそうだから、もう行かないと。', "We're running late, so we have to go.", 'running late']
    ], [
      ['待ち合わせの場所に向かう電車の中。', '遅れているけど、もうすぐ着くよ。', "I'm running late, but I'll be there soon."],
      ['駅のホームから電話する。理由も伝えたい。', '電車に乗り遅れて、遅れそう。', "I'm running late because I missed my train."],
      ['会う前の日。相手を待たせて心配させたくない。', '遅れそうなときは、メッセージするね。', "If I'm running late, I'll text you."],
      ['約束の時間の少し前。相手から、まだ連絡がない。', '遅れそう？ 待てるよ。', 'Are you running late? I can wait.'],
      ['レストラン。三人のうち一人が、まだ来ない。', '彼女は遅れるみたいだから、先に注文しよう。', "She's running late, so let's order first."],
      ['バス停で、いっしょに待っている人に話す。', '雪で、バスが遅れているよ。', 'The bus is running late because of the snow.'],
      ['歩いて来るはずだったのに、早く着いた理由を聞かれた。', '遅れそうだったから、タクシーに乗ったんだ。', 'I was running late, so I took a taxi.'],
      ['ライブの会場に、友だちが先に着いている。', '遅れそう。席を取っておいてくれる？', "I'm running late. Can you save me a seat?"],
      ['外は雨。相手があわてて出て行こうとしている。', '急いでいるのは分かるけど、傘を忘れないでね。', "I know you're running late, but don't forget your umbrella."],
      ['イベントの会場。予定が、全部うしろにずれている。', '今日は全部遅れているから、まだ時間はあるよ。', 'Everything is running late today, so we still have time.']
    ]],
    ['for', 'be late for 予定', '〜に遅れる・遅刻する', [], [
      ['夜、家族に今日のことを話す。', '今日、仕事に遅刻したんだ。', 'I was late for work today.', 'late for'],
      ['家族が、夕方に出かけていく。', '夕食に遅れないでね。', "Don't be late for dinner.", 'late for'],
      ['時間を守る友だちのことを話す。', '彼女は、何にも遅れたことがないよ。', "She's never late for anything.", 'late for'],
      ['映画館の前に着いた。友だちが待っている。', '映画に遅れちゃった？', 'Am I late for the movie?', 'late for'],
      ['出かける前。相手の支度が、まだ終わらない。', 'このままだと、パーティーに遅れるよ。', "We're going to be late for the party.", 'late for']
    ], [
      ['上司に、朝いなかった理由を聞かれた。', '寝坊して、仕事に遅れました。', 'I was late for work because I overslept.'],
      ['急いでいるときに、友だちから電話が来た。', '今は話せないんだ。会議に遅れていて。', "I can't talk now. I'm late for a meeting."],
      ['出かける前。相手がまだソファーに座っている。', '今出ないと、ショーに遅れるよ。', "If we don't leave now, we'll be late for the show."],
      ['明日は、朝早い飛行機に乗る。', '飛行機に遅れないように、目覚ましを二つかけたよ。', "I set two alarms so I won't be late for my flight."],
      ['時間にきちんとした友だちのことを話す。', '彼は何かに遅れると、あせるんだ。', "He gets nervous when he's late for something."],
      ['面接の会場に、ずいぶん早く着いた理由を話す。', '面接に遅れたくなかったから、一本早い電車に乗ったんだ。', "I took an earlier train because I didn't want to be late for the interview."],
      ['友だちが、お店で待っていてくれた。', 'お昼に遅れてごめん。会議が長引いたんだ。', 'Sorry I was late for lunch. The meeting ran long.'],
      ['家を出るのが遅くなった。車を持つ家族に頼む。', '駅まで車で送ってくれる？ 電車に遅れそうなんだ。', "Can you drive me to the station? I'm going to be late for my train."],
      ['相手が「ごめん！」と言いながら、急いで入ってきた。', '夕食には間に合ってるよ。今、座ったところ。', "You're not late for dinner. We just sat down."],
      ['授業の前。友だちに、朝のことを話す。', '今朝は、もう少しで授業に遅れるところだった。', 'I was almost late for class this morning.']
    ]],
    ['time', 'be 時間 late', '〜分・〜時間遅れる', [], [
      ['道が混んでいる。どのくらい遅れるか知らせる。', '10分遅れるよ。', "I'll be ten minutes late.", 'ten minutes late'],
      ['駅で長く待った日のことを話す。', '電車が1時間遅れたんだ。', 'The train was an hour late.', 'an hour late'],
      ['友だちが、あわてて走ってきた。', 'たった5分遅れただけだよ。', "You're only five minutes late.", 'five minutes late'],
      ['昨日のパーティーで、彼がなかなか来なかった。', '彼は、2時間遅れてきたよ。', 'He was two hours late.', 'two hours late'],
      ['まだ仕事が終わらない。はっきりとは分からない。', '数分遅れるかもしれない。', 'I might be a few minutes late.', 'a few minutes late']
    ], [
      ['みんなで食事。自分だけ、まだ職場にいる。', '20分くらい遅れそうだから、先に食べてて。', "I'm going to be about twenty minutes late, so go ahead and eat."],
      ['初めて二人で会った日のことを、友だちに話す。', '10分遅れたけど、彼女は気にしていなかったよ。', "I was ten minutes late, but she didn't mind."],
      ['空港から、やっと家に着いた。', '飛行機が3時間遅れて、すごく疲れてるんだ。', "My flight was three hours late, so I'm really tired."],
      ['みんなで始める予定がある。迷惑をかけたくない。', '10分以上遅れたら、先に始めてて。', "If I'm more than ten minutes late, start without me."],
      ['遅れると連絡してきた相手に、時間を聞く。', 'どのくらい遅れそう？ 5分くらい？', 'How late are you going to be? Five minutes?'],
      ['初めて行く店。友だちを待たせてしまった。', '30分も遅れてごめん。道に迷ったんだ。', "I'm sorry I'm half an hour late. I got lost."],
      ['注文した物が届いたか、聞かれた。', '荷物は、二日遅れで届いたよ。', 'The package came two days late.'],
      ['相手が、仕事で遅れることを気にしている。', '1時間遅れても、待ってるよ。', "Even if you're an hour late, I'll wait for you."],
      ['映画がどうだったか聞かれた。', '5分遅れて、最初のところを見逃したんだ。', 'We were five minutes late and missed the beginning.'],
      ['彼女はまだか、と聞かれた。', '15分遅れるって、彼女からメッセージが来たよ。', "She texted me that she'd be fifteen minutes late."]
    ]]
  ];
  GROUPS.forEach(([slug, en, ja, old, basic, applied]) => {
    const id = ID + '-' + slug, g = { id, target: ID, en, ja, slots: [], basic: [], applied: [] };
    old.forEach(([slot, gap]) => { const q = T.examples[slot]; if (!q.en.includes(gap)) throw Error('invalid gap: ' + q.id); q.coreId = id; q.coreGap = gap; g.basic.push(slot); });
    basic.forEach(([scene, j, e, gap]) => { if (!e.includes(gap)) throw Error('invalid gap: ' + e); g.basic.push(push({ role: 'related', level: 'basic', scene, ja: j, en: e, focus: en, coreId: id, coreGap: gap })); });
    applied.forEach(([scene, j, e]) => g.applied.push(push({ role: 'related', level: 'applied', scene, ja: j, en: e, focus: en, coreId: id })));
    g.slots = g.basic.slice(); g.all = g.basic.concat(g.applied); D.coreGroups.push(g);
  });
  // 並び替え（フレーズ単位）：[英文を分けたもの, ほかの自然な順番]
  [
    [['I was running late,', 'so', 'I took', 'a taxi.'], []],
    [["If we don't leave now,", "we'll be late", 'for the show.'], [[1, 2, 0]]],
    [['I set two alarms', "so I won't", 'be late', 'for my flight.'], [[1, 2, 3, 0]]],
    [["If I'm more than", 'ten minutes late,', 'start', 'without me.'], [[2, 3, 0, 1]]],
    [['She texted me', "that she'd be", 'fifteen minutes late.'], []],
    [['I took an earlier train', "because I didn't want to", 'be late', 'for the interview.'], [[1, 2, 3, 0]]]
  ].forEach(([chunks, alts]) => { const q = T.examples.find(x => x.en === chunks.join(' ')); if (!q) throw Error('invalid order: ' + chunks.join(' ')); q.chunks = chunks; q.alts = alts; });
  // 意味を確かめる：[場面, 英文, 正解, ほか1, ほか2, 説明]
  [
    ['待ち合わせの10分前。友だちから電話。', "I'm running late.", '遅れそうなんだ', '夜に走っているんだ', 'もう着いて待っているよ', 'run late は「予定より遅れて進んでいる」。走る話ではない。まだ着いていないときに使うことが多い。'],
    ['旅行の話。「予定どおりだった？」と聞かれた返事。', 'We left late.', '出発が遅くなった', '着くのが早かった', '遅くまで残っていた', 'leave late は「出るのが遅い」。着く時間のことは言っていない。遅くまで残るのは stay late。'],
    ['夕食の時間。席が一つ空いている。', "She's late for dinner.", '彼女は夕食に遅れている', '彼女は夕食を遅い時間に食べる', '彼女は夕食をもう食べた', 'late for 〜 は「〜に遅れている」。遅い時間に食べるのは eat dinner late / have a late dinner。'],
    ['駅のホームで、友だちが掲示を見て言う。', 'The train is ten minutes late.', '電車が10分遅れている', '電車は10分後に終点に着く', '電車は10分前に出た', '時間は late の前に置く。「10分後に出る」なら The train leaves in ten minutes.'],
    ['急いで部屋に入ったら、友だちが笑って言う。', "You're not late.", '遅れていないよ', 'もう遅い時間だよ', '遅れないでね', '今の状態の話。「遅れないでね」は Don’t be late.']
  ].forEach(([scene, en, ja, x, y, note], slot) => D.means.push({ target: ID, scene, en, ja, note, distractors: [x, y], slot }));
  // 似た表現を比べる
  [
    ['会議はもう始まっている。ドアを開けて入る。', '遅れて着いたことを謝る。', [["Sorry I'm late.", '遅れてすみません。', '着いたときの、いちばんふつうの一言。', 1], ["Sorry for being late.", '遅れてすみません。', '意味はほとんど同じ。これも自然。', 1], ["Sorry, I'm running late.", 'すみません、遅れそうです。', 'まだ着いていないときに知らせる言い方。', 0]]],
    ['待ち合わせに向かう電車の中。友だちにメッセージを送る。', 'まだ着いていないが、遅れそうだと知らせる。', [["I'm running late.", '遅れそうなんだ。', '今、予定より遅れていることを知らせる。', 1], ["I'm going to be late.", '遅れることになりそう。', '着く時間に注目した言い方。どちらも自然。', 1], ['I was late.', '遅れたんだ。', 'もう終わったことの話になる。', 0]]],
    ['夜、友だちに今日のことを話す。朝、寝坊した。', '仕事に遅刻したと伝える。', [['I was late for work.', '仕事に遅刻した。', '仕事の始まる時間に遅れた。', 1], ['I got to work late.', '遅れて職場に着いた。', '着いた時間が遅かった。この場面では同じように使える。', 1], ['I worked late.', '遅くまで働いた。', '帰る時間が遅かったという別の話になる。', 0]]]
  ].forEach(([scene, goal, options]) => {
    const slot = D.contrasts.filter(q => q.target === ID).length;
    D.contrasts.push({ id: ID + '-contrast-' + slot, target: ID, slot, scene, goal, options: options.map(([en, ja, note, ok]) => ({ en, ja, note, correct: !!ok })) });
    options.filter(o => o[3]).forEach(o => D.addAnswerRef(o[0], ID + ':contrast:' + slot));
  });
  // 聞き取り（意味）
  [
    ['同僚が、別の同僚のことを話している。', "He's always late for meetings.", '彼は、いつも会議に遅れる。', '彼は、会議に遅れたことがない。', '彼の会議は、いつも長引く。', 'always late で「いつも遅れる」。never late なら「遅れたことがない」。'],
    ['夕方、家族から電話が来た。', "I'll be late tonight, so don't wait up.", '今夜は遅くなるから、先に寝てて。', '今夜は早く帰るから、待ってて。', '今夜はもう遅いから、寝るね。', "don't wait up は「起きて待っていなくていい」。be late は、帰りが遅くなるときにも使う。"],
    ['出かける前。時計を気にしていたら、相手が言った。', "We won't be late if we leave now.", '今出れば、遅れないよ。', '今出ても、遅れるよ。', '今出ると、早すぎるよ。', "won't は will not。「ウォウン(ト)」のように聞こえることが多い。want とのちがいに注意。"]
  ].forEach(([scene, en, ja, x, y, tip]) => push({ role: 'listen', scene, en, ja, distractors: [x, y], tip }));
  // 初めての場面で応用（2文以上）
  [
    ['友だちと映画の約束。電車がしばらく止まっていた。', '遅れること／理由／先に入っていてほしいこと', 'Hey, are you almost here?', 'ねえ、もうすぐ着く？', "Sorry, I'm running late. My train stopped for a while. Please go in without me, and I'll find you inside.", 'ごめん、遅れてる。電車がしばらく止まっていたんだ。先に入ってて。中でさがすから。', "I'm going to be about fifteen minutes late because of the train. Don't wait for me.", '遅れること → 理由 → 相手にどうしてほしいか、の順だと伝わりやすい。'],
    ['昨日、約束に1時間近く遅れた。相手は少し怒っている。', '謝る／理由／次はどうするか', 'I waited for almost an hour yesterday.', '昨日、1時間近く待ったんだけど。', "I'm really sorry I was so late. I lost track of time at work. Next time, I'll call you right away.", '本当に遅くなってごめん。仕事で時間を忘れていたんだ。次は、すぐ電話するね。', "I'm sorry I kept you waiting. I'll set an alarm next time.", 'lose track of time は「時間がたつのを忘れる」。理由は短く、次にどうするかを足すと伝わる。'],
    ['友だちが、待ち合わせに少し遅れて、とても気にしている。', '気にしないで／自分のこと／これからどうするか', "I'm so sorry I'm late!", '遅れて、本当にごめん！', "Don't worry. You're only five minutes late, and I just got here too. Let's get some coffee.", '気にしないで。たった5分だし、私も今来たところ。コーヒーを飲みに行こう。', "It's okay. I was a little late too. Are you hungry?", '相手が気にしているときは、「たった〜分」の only が使いやすい。']
  ].forEach(([scene, goal, partner, partnerJa, en, ja, other, tip]) => push({ role: 'transfer', scene, goal: '次のことを、2文以上で伝えよう。', points: goal.split('／'), partner, partnerJa, en, ja, other, tip }));
  // 短文をつなげる／理由・条件まで話す：[場面, 型, 語句ヒント, 日本語1, 英文1, 日本語2, 英文2, 解説, つないだ英文（extend だけ）, 和訳]
  const two = (role, rows) => rows.forEach(([scene, focus, wordHint, j1, e1, j2, e2, tip, en, ja]) => push({ role, scene, focus, wordHint, parts: [{ ja: j1, en: e1 }, { ja: j2, en: e2 }], en: en || e1 + ' ' + e2, ja: ja || j1 + ' ' + j2, tip }));
  two('combine', [
    ['レストランに向かう途中。友だちは、もう席にいる。', 'be running late ＋ order without me', 'late / without', '遅れそう。', "I'm running late.", '先に注文してて。', 'Please order without me.', '遅れることを先に言い、相手にしてほしいことを続ける。'],
    ['会議のあとで、上司に話しかける。', "be late for ＋ It won't happen", 'late / happen', '会議に遅れてすみません。', "I'm sorry I was late for the meeting.", 'もう二度としません。', "It won't happen again.", '謝ってから、これからのことを短く足す。']
  ]);
  two('extend', [
    ['友だちに、昨日のことを話す。', 'be 時間 late ＋ because', 'late / because', '30分遅れた。', 'I was thirty minutes late.', '道が混んでいた。', 'The traffic was bad.', '結果を先に言い、because で理由をつなぐ。', 'I was thirty minutes late because the traffic was bad.', '道が混んでいて、30分遅れたんだ。'],
    ['明日の待ち合わせ。相手を外で待たせたくない。', 'If ＋ be late', 'if / late', '私が遅れる。', "I'm late.", '店の中で待っていて。', 'Please wait inside the shop.', 'If のあとは、先のことでも現在の形（if I’m late）。', "If I'm late, please wait inside the shop.", '私が遅れたら、店の中で待っていてね。']
  ]);
  const X = w.LEARNING_COURSE_EXPLAIN = w.LEARNING_COURSE_EXPLAIN || {};
  X[ID] = {
    mean: '時間に遅れる・遅れそうになる', pat: ['be late（for 予定）', 'be running late', 'be ＋ 時間 ＋ late'],
    points: [['key', '着いて「遅れてごめん」は Sorry I’m late. / 向かっている途中で「遅れそう」は I’m running late. がよく合う'], ['rule', '何に遅れるかは for（late for work）、どのくらいかは late の前（ten minutes late）'], ['warn', 'leave late は「出るのが遅い」、work late は「遅くまで働く」。「〜に遅刻する」とは別の意味']],
    link: [["I'm running late", 'アイム ラニン レイ(ト)（ng は軽く）'], ['late for work', 'レイ(ト) ファ ワーク（t は止めるだけのことが多い）'], ['an hour late', 'アナウア レイ(ト)']]
  };
  // 試作ユニット：いまのユニット02には、増やした段階を出さない（plain）
  D.units[1].plain = true;
  D.units.push({ id: 'u02t', label: '02（試作）', trial: true, title: 'be late / run late', goal: '遅れそうなときに知らせる・謝る・理由を伝える。1つの表現で、全部の段階を試す。', targets: [T] });
})();
