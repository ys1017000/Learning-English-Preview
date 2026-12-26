/* 聞いて返す：軽い日常の会話（T-30。本人の承認 2026-12-27 08:42）。書き方は docs/HEAR-KIT.md
   s＝[英文, 訳, 話す人, 音のヒント [かたまり, カタカナの目安]]。{{ }} は長文リスニングの辞書にある語
   ask＝[質問, 答え, 手がかりの英文, 説明]。key＝まねする文（聞けなかった所がないとき）
   back＝相手の一言と、返し方3つ [気持ち, 英文, 訳]。r1 は会話の中から、r2 は別の場面 */
(function (w) {
  'use strict';
  w.HEAR_DATA = [
    { id: 'cafe', lv: 2, title: 'カフェで1時間待った話', who: { A: '友だち1', B: '友だち2' },
      s: [
        ['You look tired. What happened?', '疲れてるみたいだね。どうしたの？', 'A'],
        ['I waited an hour for a coffee.', 'コーヒーに1時間待ったんだ。', 'B', ['waited an hour', 'ウェイリダナワー']],
        ['No way! An hour? Was it worth it?', 'うそでしょ！1時間？待ったかいはあった？', 'A', ['worth it', 'ワースィッ']],
        ['{{Honestly}}? It was just a normal coffee.', '正直？ただの普通のコーヒーだった。', 'B', ['just a normal', 'ジャスタノーモー']],
        ['Then why did you wait so long?', 'じゃあ、なんでそんなに長く待ったの？', 'A', ['did you wait', 'ディジュウェイッ']],
        ["Well, after thirty minutes, I couldn't leave. That's how they get you.", 'いや、30分たったら帰れなくなって。そうやって、うまくやられるんだよ。', 'B', ["couldn't leave", 'クドゥンリーヴ']],
        ['I {{usually}} give up after ten minutes.', '私はふだん、10分であきらめるよ。', 'A', ['give up after', 'ギヴァッパーフター']],
        ['Me too. But everyone said it was {{amazing}}.', '私も。でも、みんなすごくいいって言ってたから。', 'B', ['said it was', 'セディッワズ']],
        ['Did you at least get a nice photo?', 'せめて、いい写真は撮れた？', 'A', ['at least get a', 'アッリースゲッタ']],
        ['I got one, but my finger is in it.', '1枚撮れたけど、指が写ってる。', 'B', ['is in it', 'イズィニッ']],
        ["That's so you. Next time, let's just make coffee at my place.", 'あなたらしいね。次は、うちでコーヒーをいれようよ。', 'A', ['make coffee at my place', 'メイコーフィー アッマイプレイス']],
        ["Deal. But only if I don't have to wait an hour.", '決まり。1時間待たなくていいならね。', 'B', ['wait an hour', 'ウェイタナワー']]
      ],
      ask: [
        ['待った人は、コーヒーに満足した？', 'あまり満足していない', 'Honestly? It was just a normal coffee.', 'just a normal 〜 は「ただの普通の〜」。がっかりした感じ。'],
        ['「That\'s so you.」は、どんな気持ち？', '親しみをこめて、からかっている', "That's so you.", '「あなたらしいね」。言い方が冷たいと、いやみにも聞こえる。親しい人に、笑いながら。']
      ],
      key: [2, 5, 9],
      r1: [
        [1, [['おどろく', 'No way! Was it worth it?', 'まさか！待ったかいはあった？'], ['気持ちに寄りそう', 'An hour? That sounds exhausting.', '1時間も？それは疲れるね。'], ['冗談で返す', 'I hope it was made of gold.', '金でできてたんだよね？']]],
        [7, [['聞き返す', 'What did you think?', 'あなたはどう思った？'], ['同じだと伝える', "Yeah, I've heard that too.", 'うん、私もそう聞いたよ。'], ['やわらかく疑う', "Hmm, I'm not so sure.", 'うーん、どうかなあ。']]],
        [9, [['からかう（親しい人に）', "That's so you.", 'あなたらしいね。'], ['気持ちに寄りそう', 'That happens to me too.', '私もよくやるよ。'], ['もっと聞く', 'Can I see it?', '見てもいい？']]]
      ],
      r2: [
        ['I missed the last train yesterday.', '昨日、終電を逃したんだ。', [['おどろいて聞く', 'No way! How did you get home?', 'うそ！どうやって帰ったの？'], ['気持ちに寄りそう', 'That must have been tough.', 'それは大変だったでしょう。'], ['冗談で返す', 'So you got some exercise.', 'じゃあ、いい運動になったね。']]],
        ['I finally got tickets for the concert!', 'ついにコンサートのチケットが取れた！', [['よろこぶ', "That's amazing! When is it?", 'すごい！いつなの？'], ['気持ちに寄りそう', "I'm so happy for you.", '私までうれしいよ。'], ['冗談で返す', 'Is there one for me?', '私の分もあるよね？']]],
        ['My phone died right before I met her.', '彼女に会う直前に、スマホの電池が切れたの。', [['心配して聞く', 'Oh no. Did you find her?', 'えー。会えたの？'], ['気持ちに寄りそう', "That's the worst.", '最悪だね。'], ['冗談で返す', 'It always happens at the best time.', 'いつも「最高のタイミング」で起きるよね。']]]
      ] },
    { id: 'plan', lv: 2, title: '週末の予定が変わった話', who: { A: '友だち1', B: '友だち2' },
      s: [
        ['Hey, are we {{still}} on for Saturday?', 'ねえ、土曜の約束はそのままで大丈夫？', 'A', ['still on for', 'スティローンフォー']],
        ["About that... I'm so sorry. I have to work.", 'そのことなんだけど…本当にごめん。仕事になっちゃって。', 'B', ['have to work', 'ハフタワーク']],
        ['Oh no. Again?', 'えー。また？', 'A'],
        ["I know. My boss asked me this morning, and I couldn't say no.", 'そうなの。今朝、上司に頼まれて、断れなかった。', 'B', ['asked me', 'アスクッミー']],
        ["That's okay. It happens. When do you finish?", '大丈夫。そういうこともあるよ。何時に終わるの？', 'A', ['It happens', 'イッハプンズ']],
        ["Around six, if I'm lucky.", '運がよければ、6時ごろ。', 'B', ["if I'm lucky", 'イファイムラッキー']],
        ["Then let's have dinner instead. We don't have to go hiking.", 'じゃあ、代わりに晩ごはんにしよう。ハイキングじゃなくてもいいよ。', 'A', ['dinner instead', 'ディナリンステッ']],
        ['Are you sure? You were {{really}} {{looking forward to|look forward to}} it.', '本当にいいの？すごく楽しみにしてたのに。', 'B', ['looking forward to it', 'ルッキンフォーワートゥイッ']],
        ["I was, but it's {{probably}} going to rain anyway.", 'そうだけど、どうせ雨が降りそうだし。', 'A', ['going to rain anyway', 'ゴナレイネニウェイ']],
        ["You're just saying that to make me feel better.", '元気づけようとして言ってるだけでしょ。', 'B', ['saying that to', 'セイインザットゥ']],
        ["Maybe. But the mountain isn't going anywhere.", 'かもね。でも、山はどこにも行かないよ。', 'A', ["isn't going anywhere", 'イズンゴーイネニウェア']],
        ['Thank you. Dinner is on me.', 'ありがとう。晩ごはんは、おごるね。', 'B', ['is on me', 'イズォンミー']]
      ],
      ask: [
        ['予定が変わって、友だち1は怒っている？', '少し残念そうだけど、怒ってはいない', "That's okay. It happens.", 'It happens. は「そういうこともあるよ」。相手を責めない言い方。'],
        ['「You\'re just saying that to make me feel better.」は、どんな気持ち？', '気をつかってくれたと分かって、うれしい', "You're just saying that to make me feel better.", '言葉は「言ってるだけでしょ」。でもここでは文句ではなく、ありがとうに近い。']
      ],
      key: [4, 7, 9],
      r1: [
        [1, [['受け止める', "That's okay. It happens.", '大丈夫。そういうこともあるよ。'], ['残念だと伝える', 'Aw, I was looking forward to it.', 'えー、楽しみにしてたのに。'], ['別の案を出す', 'How about Sunday instead?', '代わりに、日曜はどう？']]],
        [9, [['冗談で返す', 'Maybe. Is it working?', 'かもね。効いてる？'], ['本気だと伝える', 'No, I really mean it.', 'ううん、本気だよ。'], ['やさしく伝える', "I just don't want you to worry.", '心配してほしくないだけだよ。']]],
        [11, [['よろこぶ', 'Really? Thank you!', 'ほんと？ありがとう！'], ['えんりょする', "You don't have to do that.", 'そんなことしなくていいのに。'], ['冗談で返す', "Then I'm getting dessert too.", 'じゃあ、デザートも頼むね。']]]
      ],
      r2: [
        ['Can we meet a little later tomorrow?', '明日、少し遅めに会える？', [['受け止める', 'Sure. What time works for you?', 'いいよ。何時なら都合がいい？'], ['心配する', 'No problem. Is everything okay?', '問題ないよ。何かあった？'], ['冗談で返す', 'Great. I can sleep in.', 'やった。朝寝坊できる。']]],
        ['I forgot to book the restaurant.', 'お店を予約するのを忘れてた。', [['安心させる', "Don't worry. Let's find another place.", '大丈夫。ほかのお店を探そう。'], ['気持ちに寄りそう', 'It happens to everyone.', 'だれにでもあるよ。'], ['冗談で返す', 'So, dinner at the convenience store?', 'じゃあ、コンビニで晩ごはん？']]],
        ["I don't really feel like going out today.", '今日は、あんまり出かけたい気分じゃない。', [['受け止める', "That's fine. We can stay in.", 'いいよ。家で過ごそう。'], ['心配する', 'Are you feeling okay?', '体調は大丈夫？'], ['軽く返す', "Honestly, I'm a little relieved.", '正直、ちょっとほっとした。']]]
      ] },
    { id: 'cook', lv: 2, title: '料理に失敗した話', who: { A: '友だち1', B: '友だち2' },
      s: [
        ["What's that smell?", '何のにおい？', 'A', ["What's that", 'ワッツザッ']],
        ["Don't come in! I'm making dinner.", '入ってこないで！晩ごはんを作ってるの。', 'B', ["Don't come in", 'ドンカミン']],
        ['Is something burning?', '何か焦げてない？', 'A'],
        ['No. Well... {{a little bit}}.', 'ううん。まあ…ちょっとだけ。', 'B', ['a little bit', 'アリルビッ']],
        ['Let me see. Oh, wow. What was it?', '見せて。うわあ。これ、何だったの？', 'A', ['Let me see', 'レミスィー']],
        ['It was chicken. I just left it for five minutes.', '鶏肉。5分ほうっておいただけなのに。', 'B', ['left it for', 'レフティッフォー']],
        ['Five minutes? It looks like you left it for five hours.', '5分？5時間ほうっておいたみたいに見えるよ。', 'A', ['looks like you', 'ルックスライキュー']],
        ['Very funny. I was trying to surprise you.', 'はいはい、おもしろい。びっくりさせようと思ってたのに。', 'B', ['trying to surprise you', 'トライナサプライズュー']],
        ["You did. I'm {{definitely}} surprised.", 'したよ。間違いなく、びっくりしてる。', 'A', ['You did', 'ユーディッ']],
        ["I'm sorry. I followed the recipe, I promise.", 'ごめん。レシピどおりにやったんだよ、本当に。', 'B'],
        ["Don't worry about it. It's {{really}} sweet that you tried.", '気にしないで。作ろうとしてくれたのが、すごくうれしいよ。', 'A', ['worry about it', 'ウォーリーアバウリッ']],
        ['So... should we get pizza?', 'じゃあ…ピザにする？', 'B'],
        ['I already have the menu open.', 'もうメニューを開いてるよ。', 'A', ['have the menu open', 'ハヴザメニューオープン']]
      ],
      ask: [
        ['台所で、何が起きた？', '鶏肉を焦がした', 'It was chicken. I just left it for five minutes.', 'left it は「ほうっておいた」。'],
        ['「You did. I\'m definitely surprised.」は、本気？冗談？', '冗談。でも、相手を傷つけないように言っている', "You did. I'm definitely surprised.", '「びっくりさせたかった」に「うん、びっくりした」と、わざとそのまま返す冗談。すぐあとに、うれしい気持ちも伝えている。']
      ],
      key: [6, 7, 10],
      r1: [
        [1, [['気になって聞く', 'What are you making?', '何を作ってるの？'], ['手伝いを申し出る', 'Do you need any help?', '手伝おうか？'], ['冗談で返す', 'Should I be worried?', '心配したほうがいい？']]],
        [7, [['うれしいと伝える', "That's so sweet of you.", 'すごくやさしいね。'], ['冗談で返す', 'Well, it worked.', 'まあ、成功したね。'], ['気持ちに寄りそう', 'It means a lot that you tried.', 'やってくれたことが、とてもうれしいよ。']]],
        [9, [['安心させる', "Don't worry about it.", '気にしないで。'], ['軽く返す', "It's not that bad.", 'そこまでひどくないよ。'], ['別の案を出す', 'Should we get pizza?', 'ピザにする？']]]
      ],
      r2: [
        ['I put salt in my coffee this morning.', '今朝、コーヒーに塩を入れちゃった。', [['おどろいて聞く', 'No way! Did you drink it?', 'うそ！飲んだの？'], ['気持ちに寄りそう', "I've done that before.", '私もやったことあるよ。'], ['冗談で返す', 'So, how was it?', 'で、お味は？']]],
        ['This is my first time making sushi.', 'おすしを作るのは、これが初めて。', [['ほめる', 'It looks great.', 'すごくおいしそう。'], ['はげます', "You're doing really well.", 'とても上手だよ。'], ['冗談で返す', "I'll keep the pizza menu ready.", 'ピザのメニュー、用意しておくね。']]],
        ['I think I bought too much food.', '食べ物を買いすぎたかも。', [['安心させる', 'We can eat it tomorrow.', '明日食べればいいよ。'], ['助ける', "I'm really hungry, so it's fine.", 'すごくおなかすいてるから大丈夫。'], ['冗談で返す', "I don't see a problem.", '何か問題ある？']]]
      ] }
  ];
  const NO = { cafe: [['とても満足した', 'おいしくて、また行きたい'], ['本気で怒っている', 'うらやましがっている']], plan: [['とても怒っている', '予定が変わって喜んでいる'], ['うそをつかれて怒っている', '話を聞いていない']], cook: [['ピザを落とした', 'レシピをなくした'], ['本気で怒っている', '料理をほめている']] };
  // 長文リスニングにも同じ会話を足す（穴埋め・シャドーイング・書き取りに使う）。前からある15本は変えない
  if (Array.isArray(w.LISTEN_LONG)) w.HEAR_DATA.forEach(h => { if (!w.LISTEN_LONG.some(p => p.id === 'H-' + h.id)) w.LISTEN_LONG.push({ id: 'H-' + h.id, lv: h.lv, title: '💬 ' + h.title, who: h.who, q: h.ask.map((a, i) => [a[0], [a[1], ...NO[h.id][i]], 0]), s: h.s.map(x => x.slice(0, 3)) }); });
})(typeof window !== 'undefined' ? window : globalThis);
