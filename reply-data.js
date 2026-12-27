/* 型で返す：教材（T-31）。型は1つ、＿＿だけを入れかえて、相手の一言に返す。画面は reply.js
   words：[英語, 意味, 型に入れたときの和訳]
   sets：1回目は0番、2回目は1番…と、相手の一言を変えて出す（前と同じ組み合わせを思い出す練習にしない）
   pick：[相手の一言, 和訳, [[言葉, ◎ぴったり／○通じる／△合わない, ひとこと]×3]]（◎を1つ目に書く。画面では混ぜて出す）
   free：[相手の一言, 和訳, [返し方の例×2]]
   add ：[相手の一言, 和訳, 言葉, [[気持ち・質問, 英語, 和訳]×2]]
   talk：[英語, 和訳, 話す人]。B があなた */
window.REPLY_DATA = [{
  id: 'so', frame: "That's so 〜.", ja: 'それは、すごく〜だね', name: "That's so ＿＿.",
  tip: '相手の話を聞いて、どう感じたかをすぐ返す型。後ろの言葉だけを変えます。',
  words: [
    ['sweet', 'やさしい', 'すごくやさしいね'],
    ['annoying', 'イライラする', 'それはイライラするね'],
    ['sad', '悲しい', 'すごく悲しいね'],
    ['funny', 'おもしろい・笑える', 'すごくおもしろいね'],
    ['cool', 'かっこいい・すごい', 'すごくかっこいいね']
  ],
  sets: [{
    pick: [
      ['I waited for an hour.', '1時間も待ったんだ。', [['annoying', '◎', '待たされて嫌だったね、という気持ち'], ['sad', '○', '通じる。少し大げさに聞こえる'], ['sweet', '△', '「やさしい」なので、ここでは合わない']]],
      ['I made dinner for you.', '夕飯を作ったよ。', [['sweet', '◎', '自分のためにしてくれて、うれしいとき'], ['cool', '○', '通じる。「すごいね」に近い'], ['annoying', '△', '「迷惑だ」と聞こえてしまう']]],
      ['My cat is sick.', '猫が病気なんだ。', [['sad', '◎', '相手の悲しい気持ちに寄りそう'], ['annoying', '△', '猫が迷惑、のように冷たく聞こえる'], ['funny', '△', '笑っているように聞こえる']]],
      ['I put salt in my coffee.', 'コーヒーに塩を入れちゃった。', [['funny', '◎', '相手も笑って話しているとき'], ['annoying', '○', '相手が本当に困っているなら、こちら'], ['sweet', '△', '「やさしい」なので、ここでは合わない']]]
    ],
    free: [
      ['I lost my phone.', 'スマホをなくしたんだ。', ['annoying', 'sad']],
      ['I can play the drums.', 'ドラムをたたけるよ。', ['cool', 'funny']],
      ['My grandma still calls me her baby.', 'おばあちゃんは、今でも私を「赤ちゃん」って呼ぶんだ。', ['sweet', 'funny']]
    ],
    add: [
      ['I bought you some flowers.', 'あなたに花を買ったよ。', 'sweet', [['気持ち', "I'm so happy.", 'すごくうれしい'], ['質問', 'Where did you find them?', 'どこで見つけたの？']]],
      ['My train was late again.', 'また電車が遅れたんだ。', 'annoying', [['気持ち', "I'm sorry.", '大変だったね'], ['質問', 'How long did you wait?', 'どのくらい待ったの？']]]
    ],
    talk: { who: '友だち', title: 'クッキーを持ってきた友だち', s: [
      ['Sorry. My bus was an hour late.', 'ごめん。バスが1時間も遅れたんだ。', 'A'],
      ["That's so annoying. Are you cold?", 'それはイライラするね。寒い？', 'B'],
      ['A little. But I made you some cookies.', '少しね。でも、クッキーを作ってきたよ。', 'A'],
      ["That's so sweet. Can I have one now?", 'すごくやさしいね。今1つ食べていい？', 'B'],
      ['Sure. But my brother ate half of them.', 'いいよ。でも、兄が半分食べちゃった。', 'A'],
      ["That's so funny. Did he like them?", 'すごくおもしろいね。気に入ってた？', 'B'],
      ['No. He said they were too hard.', 'ううん。硬すぎるって言ってた。', 'A'],
      ["That's so sad. I'll eat them all.", 'それは悲しいね。私が全部食べるよ。', 'B']
    ] }
  }, {
    pick: [
      ['I met a famous singer today.', '今日、有名な歌手に会ったんだ。', [['cool', '◎', '「すごい！」と一緒に盛り上がる'], ['funny', '○', '会い方がおもしろかったなら合う'], ['annoying', '△', '嫌なことのように聞こえる']]],
      ['My neighbor was loud all night.', '隣の人が、一晩中うるさかったんだ。', [['annoying', '◎', '嫌だった気持ちに寄りそう'], ['sad', '○', '通じる。少し大げさに聞こえる'], ['cool', '△', '「いいね」と聞こえてしまう']]],
      ['My son called just to say hi.', '息子が、ただあいさつするために電話をくれたんだ。', [['sweet', '◎', '小さなやさしさに、心が温まるとき'], ['cool', '○', '通じる。「いいね」くらいの軽さ'], ['sad', '△', '悲しい話のように聞こえる']]],
      ['My best friend is moving away.', '親友が遠くに引っこすんだ。', [['sad', '◎', '相手のさびしい気持ちに寄りそう'], ['annoying', '△', '親友が迷惑、のように聞こえる'], ['funny', '△', '笑っているように聞こえる']]]
    ],
    free: [
      ['I wore two different shoes to work.', '左右ちがう靴で仕事に行っちゃった。', ['funny', 'cool']],
      ['My computer stopped working again.', 'またパソコンが動かなくなったんだ。', ['annoying', 'sad']],
      ['I saved the last piece of cake for you.', '最後のケーキを、あなたに取っておいたよ。', ['sweet', 'cool']]
    ],
    add: [
      ['I learned a song for you.', 'あなたのために、歌を1曲覚えたよ。', 'sweet', [['気持ち', 'I want to hear it.', '聞きたいな'], ['質問', 'What song is it?', '何の歌？']]],
      ['My favorite cafe closed.', 'お気に入りのカフェが閉店したんだ。', 'sad', [['気持ち', "I'm sorry.", '残念だったね'], ['質問', 'When did it close?', 'いつ閉店したの？']]]
    ],
    talk: { who: '友だち', title: 'クジラを見た友だち', s: [
      ['Guess what? I saw a whale today.', 'ねえ聞いて。今日クジラを見たんだ。', 'A'],
      ["That's so cool. Where were you?", 'すごくかっこいいね。どこにいたの？', 'B'],
      ['On a boat. But I dropped my phone in the water.', '船の上。でも、スマホを水に落としたんだ。', 'A'],
      ["That's so annoying. Is it broken?", 'それはイライラするね。壊れた？', 'B'],
      ['Yes. So I have no pictures of the whale.', 'うん。だからクジラの写真がないんだ。', 'A'],
      ["That's so sad. Can you draw it for me?", 'それは悲しいね。絵にかいてくれる？', 'B'],
      ['I already did. It looks like a potato.', 'もうかいたよ。ジャガイモみたい。', 'A'],
      ["That's so funny. Can I keep it?", 'すごくおもしろいね。もらっていい？', 'B']
    ] }
  }]
}];
