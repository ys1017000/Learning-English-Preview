/* 瞬発トレーニングの問題（お試し用・少数）。コロケーションは learning-flash.js の CHUNKS と学習コースの教材を使う。
   どれも話し言葉で短く。見た日の問題（qs など）と、別の日の復習（rev＝別の英文 / scene＝場面だけ）は、ちがう英文にする。 */
(function (w) {
  'use strict';

  /* 文型・前置詞：型を見る → 中身を替えて3問 → 別の日は動詞だけ → 場面だけ */
  const PATTERNS = [
    { id: 'pt-tell-about', label: 'tell 人 about 物', verb: 'tell', mean: '人に、物のことを話す・教える',
      model: ['家族のことを教えて。', 'Tell me about your family.'],
      qs: [['旅行のことを教えて。', 'Tell me about your trip.'], ['彼に仕事のことを話した。', 'I told him about my job.'], ['後で、その映画のことを話すね。', "I'll tell you about the movie later."]],
      rev: [['週末のことを教えて。', 'Tell me about your weekend.'], ['彼女は友だちのことを話してくれた。', 'She told me about her friends.']],
      scene: [['友だちが京都から帰ってきた。どんな旅行だったか聞きたい。', 'Tell me about your trip to Kyoto.'], ['新しい仕事が決まった。今夜くわしく話すと伝える。', "I'll tell you about my new job tonight."]],
      tip: 'tell のすぐ後ろは「人」。tell about you とは言わず、tell me about you。' },
    { id: 'pt-explain-to', label: 'explain 物 to 人', verb: 'explain', mean: '物を、人に説明する',
      model: ['それを私に説明してくれる？', 'Can you explain it to me?'],
      qs: [['彼女にルールを説明した。', 'I explained the rules to her.'], ['後で君に理由を説明するね。', "I'll explain the reason to you later."], ['彼は私たちに計画を説明した。', 'He explained the plan to us.']],
      rev: [['この言葉を私に説明してくれる？', 'Can you explain this word to me?'], ['両親に状況を説明した。', 'I explained the situation to my parents.']],
      scene: [['メニューが読めない。店員さんに説明してほしい。', 'Could you explain the menu to me?'], ['友だちが日本の習慣を知らなかった。説明してあげた、と話す。', 'I explained the Japanese custom to my friend.']],
      tip: 'explain me は言えない。人の前に to がいる。' },
    { id: 'pt-agree-with', label: 'agree with 人・意見', verb: 'agree', mean: '人や意見に賛成する',
      model: ['君に賛成だよ。', 'I agree with you.'],
      qs: [['彼の意見に賛成だよ。', 'I agree with his opinion.'], ['彼女は私に賛成してくれた。', 'She agreed with me.'], ['そのことは、君に賛成できない。', "I don't agree with you on that."]],
      rev: [['みんなが彼に賛成した。', 'Everyone agreed with him.'], ['全部に賛成ではないよ。', "I don't agree with everything."]],
      scene: [['友だちが「もっと休むべきだ」と言った。自分も同じ考えだと伝える。', 'I agree with you. We should rest more.'], ['ニュースで聞いた意見に、自分は賛成できないと話す。', "I don't agree with that opinion."]],
      tip: '「〜の点で」と話題を足すときは、後ろに on that。' },
    { id: 'pt-want-to', label: 'want 人 to 動詞', verb: 'want', mean: '人に〜してほしい',
      model: ['君に幸せでいてほしい。', 'I want you to be happy.'],
      qs: [['私の家族に会ってほしい。', 'I want you to meet my family.'], ['彼に手伝ってほしい。', 'I want him to help me.'], ['両親は私に帰ってきてほしがっている。', 'My parents want me to come home.']],
      rev: [['もっとゆっくり話してほしい。', 'I want you to speak more slowly.'], ['心配しないでほしい。', "I don't want you to worry."]],
      scene: [['自分が作った料理を、相手に食べてみてほしい。', 'I want you to try my cooking.'], ['大事な話がある。相手に聞いてほしい。', 'I want you to listen to me.']],
      tip: 'I want that you ～ とは言わない。親しい人以外への頼みごとは Could you ～? のほうがやわらかい。' },
    { id: 'pt-matter-to', label: '物 matters to 人', verb: 'matter', mean: '物が、人にとって大事だ',
      model: ['君の意見は、私にとって大事だよ。', 'Your opinion matters to me.'],
      qs: [['家族は私にとって大事。', 'My family matters to me.'], ['それは彼にとって大事だった。', 'It mattered to him.'], ['お金は彼女にとって、そんなに大事じゃない。', "Money doesn't matter much to her."]],
      rev: [['時間を守ることは、私にとって大事。', 'Being on time matters to me.'], ['これが君にとって大事なのは、知ってるよ。', 'I know this matters to you.']],
      scene: [['相手が「小さいことだね」と言った。自分には大事なことだと伝える。', 'It matters to me.'], ['正直でいることを大切にしている、と話す。', 'Honesty matters to me.']],
      tip: '主語は「大事なもの」。人は後ろに to で置く。' },
    { id: 'pt-remind-to', label: 'remind 人 to 動詞', verb: 'remind', mean: '忘れないように、人に〜してと声をかける',
      model: ['牛乳を買うのを忘れないように、声をかけて。', 'Remind me to buy milk.'],
      qs: [['彼に電話するのを忘れないように、後で声をかけて。', 'Remind me to call him later.'], ['薬を飲むのを忘れないように、彼女に声をかけた。', 'I reminded her to take her medicine.'], ['明日、早く起きるように声をかけるね。', "I'll remind you to get up early tomorrow."]],
      rev: [['傘を持ってくるのを忘れないように、声をかけて。', 'Remind me to bring my umbrella.'], ['彼が、鍵を閉めるように声をかけてくれた。', 'He reminded me to lock the door.']],
      scene: [['明日が支払いの期限。忘れそうなので、声をかけてほしい。', 'Remind me to pay the bill tomorrow.'], ['友だちが予約を忘れていそう。声をかけておくと言う。', "I'll remind her to make a reservation."]],
      tip: 'remember は自分が覚えておくこと。remind は人に思い出させること。' }
  ];

  /* ニュアンス：同じような意味の2つを比べる。ok が2つなら「どちらもOK」 */
  const NUANCES = [
    { id: 'nu-chance', a: ['chance', 'たまたまのタイミング・ひま。気軽'], b: ['opportunity', '先につながる良い機会。少し改まる'],
      qs: [
        { scene: '忙しくて昼ごはんを食べるひまがなかった、と友だちに話す。', opts: ["I didn't get a chance to eat lunch.", "I didn't get an opportunity to eat lunch."], ok: [0], why: '「ひまがなかった」は chance。opportunity だと大げさに聞こえる。' },
        { scene: '仕事で大きな企画を任された。いい機会だと話す。', opts: ["It's a great opportunity.", "It's a great chance."], ok: [0, 1], why: 'どちらも言える。opportunity のほうが「将来につながる」感じが強い。' }],
      rev: [['旅行中に忙しくて、お土産を買うひまがなかったと話す。', "I didn't get a chance to buy souvenirs."], ['海外で働く機会をもらって、うれしいと話す。', "I'm happy to have the opportunity to work abroad."]] },
    { id: 'nu-believe', a: ['think', 'ふつうの「〜と思う」'], b: ['believe', '本気で信じている。重みがある'],
      qs: [
        { scene: '空を見て「午後は雨だと思う」と軽く言う。', opts: ["I think it's going to rain.", "I believe it's going to rain."], ok: [0], why: '軽い予想は think。believe だと重く、改まって聞こえる。' },
        { scene: '試験前で不安な友だちを、心から励ます。', opts: ['I believe you can do it.', 'I think you can do it.'], ok: [0], why: 'believe は「本気で信じてる」。think だと「できるんじゃない？」くらいに聞こえることがある。' }],
      rev: [['あの店はもう閉まっていると思う、と軽く言う。', "I think it's already closed."], ['人は変われると、本気で信じていることを話す。', 'I believe people can change.']] },
    { id: 'nu-care', a: ['care about', '大切に思う・気にかける（気持ち）'], b: ['value', '価値を認めて、尊重する'],
      qs: [
        { scene: '親しい友だちに、あなたのことを大切に思っていると伝える。', opts: ['I care about you.', 'I value you.'], ok: [0], why: 'care about は気持ちが伝わる。value you は、仕事の相手に言うように聞こえることがある。' },
        { scene: '話し合いの中で、相手の意見を大切にしていると伝える。', opts: ['I value your opinion.', 'I care about your opinion.'], ok: [0, 1], why: 'どちらも言える。value は「価値があると思っている」、care about は「気にしている」。' }],
      rev: [['環境のことを気にかけている、と話す。', 'I care about the environment.'], ['正直に言ってくれるところを尊重している、と伝える。', 'I value your honesty.']] },
    { id: 'nu-probably', a: ['maybe', '五分五分くらい'], b: ['probably', 'たぶんそうなる（7〜8割）'],
      qs: [
        { scene: '明日行けるかは、まだ半々。', opts: ['Maybe I can go.', 'I can probably go.'], ok: [0], why: '半々なら maybe。probably だと「ほぼ行ける」と受け取られる。' },
        { scene: '仕事が早く終わりそう。ほぼ行けると伝える。', opts: ['I can probably go.', 'Maybe I can go.'], ok: [0], why: 'maybe だと「行けないかも」とも聞こえる。' }],
      rev: [['彼が来るかどうかは、半々だと言う。', "Maybe he'll come."], ['電車が遅れている。たぶん遅刻すると伝える。', "I'll probably be late."]] },
    { id: 'nu-might-want', a: ['should', '〜したほうがいい（はっきり）'], b: ['might want to', '〜するといいかも（やわらかい）'],
      qs: [
        { scene: '人気の店なので「予約するといいかも」と、やわらかく教える。', opts: ['You might want to book a table.', 'You should book a table.'], ok: [0], why: 'should でも失礼ではないが、はっきりしたすすめになる。' },
        { scene: '高い熱がある友だちに、病院に行くよう、はっきりすすめる。', opts: ['You should see a doctor.', 'You might want to see a doctor.'], ok: [0], why: 'はっきりすすめたいときは should。might want to だと「行かなくてもいい」とも聞こえる。' }],
      rev: [['外は寒そう。上着を持っていくといいかもと、やわらかく教える。', 'You might want to take a jacket.'], ['とてもいい映画だった。見たほうがいいと、はっきりすすめる。', 'You should watch it.']] },
    { id: 'nu-get', a: ['get', 'ピンときた・わかった。くだけた言い方'], b: ['understand', 'きちんと理解した。落ち着いた言い方'],
      qs: [
        { scene: '友だちが冗談の意味を説明してくれた。軽く「あ、わかった」と言う。', opts: ['Oh, I get it.', 'Oh, I understand.'], ok: [0], why: '冗談や説明がピンときたときは get it が自然。understand は少しかたい。' },
        { scene: '相手がつらい気持ちを話してくれた。気持ちはわかると伝える。', opts: ['I understand how you feel.', 'I get how you feel.'], ok: [0, 1], why: 'どちらも言える。understand は落ち着いていて、get は友だちっぽい。' }],
      rev: [['ゲームのルールを教わった。「あ、もうわかった」と軽く言う。', 'Okay, I get it now.'], ['相手が、来られない理由を話してくれた。事情はわかったと、落ち着いて言う。', "I understand. Don't worry about it."]] }
  ];

  /* 副詞・比較・品詞・語順：もとの文に言葉を足す・形を変える。1問目は並び替え、あとは声に出す */
  const FORMS = [
    { id: 'fm-more-verb', label: '動詞 ＋ more', mean: '「もっと〜する」の more は、文の最後に置く',
      model: ['もっと話したい。', 'I want to talk more.'],
      qs: [['I want to practice.', '＋ more', 'もっと練習したい。', 'I want to practice more.'], ['We should travel.', '＋ more', 'もっと旅行したほうがいいね。', 'We should travel more.'], ['You need to rest.', '＋ more', 'もっと休まないとだめだよ。', 'You need to rest more.']],
      rev: [['もっと会いたい。', 'I want to see you more.'], ['もっと英語を使いたい。', 'I want to use English more.']],
      scene: [['最近あまり話せていない。もっと話そうと言う。', "Let's talk more."], ['運動不足だと感じている。', 'I need to exercise more.']] },
    { id: 'fm-more-noun', label: 'more ＋ 名詞', mean: '「もっと多くの〜」の more は、名詞の前に置く',
      model: ['話す時間がもっとほしい。', 'I want more time to talk.'],
      qs: [['I need money.', '＋ more', 'お金がもっと必要。', 'I need more money.'], ["Let's take photos.", '＋ more', 'もっと写真を撮ろう。', "Let's take more photos."], ['Do you want rice?', '＋ more', 'ごはん、もっといる？', 'Do you want more rice?']],
      rev: [['もっとたくさん本を読みたい。', 'I want to read more books.'], ['もっと野菜を食べて。', 'Eat more vegetables.']],
      scene: [['相手のお茶がなくなりそう。もっといるか聞く。', 'Do you want more tea?'], ['話し合いの時間が足りなかった、と話す。', 'We needed more time.']] },
    { id: 'fm-ly', label: '動詞 ＋ 〜ly', mean: '「どんなふうに」するかは 〜ly の形にして、後ろに置く（easy → easily）',
      model: ['簡単に見つかった。', 'I found it easily.'],
      qs: [['He explained it.', '＋ clear の形を変えて', '彼は、はっきり説明してくれた。', 'He explained it clearly.'], ['We talked.', '＋ quiet の形を変えて', '私たちは静かに話した。', 'We talked quietly.'], ['Please drive.', '＋ careful の形を変えて', '気をつけて運転してね。', 'Please drive carefully.']],
      rev: [['ゆっくり食べて。', 'Eat slowly.'], ['彼はすばやく返事をした。', 'He replied quickly.']],
      scene: [['赤ちゃんが寝ている。静かに話してと頼む。', 'Please speak quietly.'], ['宿題はどうだったか聞かれた。簡単に終わったと言う。', 'I finished it easily.']] },
    { id: 'fm-than-before', label: '〜er / more 〜 than before', mean: '「前より」は than before。短い語は -er、長い語や 〜ly は more をつける',
      model: ['前より簡単。', "It's easier than before."],
      qs: [["I'm busy.", '＋ 前より', '前より忙しい。', "I'm busier than before."], ['I speak naturally.', '＋ 前より', '前より自然に話せている。', 'I speak more naturally than before.'], ['My English is good.', '＋ 前より', '私の英語は、前より良くなった。', 'My English is better than before.']],
      rev: [['前より安い。', "It's cheaper than before."], ['前より簡単に話せる。', 'I can speak more easily than before.']],
      scene: [['引っ越した。駅が前より近くなった、と話す。', 'The station is closer than before.'], ['久しぶりに来た店。前より混んでいる。', "It's more crowded than before."]] },
    { id: 'fm-even', label: 'not even 〜', mean: '「〜さえ…ない」の even は、not のすぐ後ろに置く',
      model: ['彼の名前さえ知らない。', "I don't even know his name."],
      qs: [["I can't cook rice.", '＋ even', 'ごはんさえ炊けない。', "I can't even cook rice."], ["She didn't say goodbye.", '＋ even', '彼女は、さよならさえ言わなかった。', "She didn't even say goodbye."], ["I haven't started.", '＋ even', 'まだ始めてさえいない。', "I haven't even started."]],
      rev: [['彼は謝りさえしなかった。', "He didn't even apologize."], ['覚えてさえいない。', "I don't even remember."]],
      scene: [['疲れすぎて、立つことさえできなかった、と話す。', "I couldn't even stand up."], ['約束を忘れた友だちが、電話さえくれなかった、と話す。', "He didn't even call me."]] },
    { id: 'fm-enough', label: 'enough の場所', mean: 'enough は、名詞の前・形容詞の後ろに置く',
      model: ['十分あたたかい。', "It's warm enough."],
      qs: [["I don't have time.", '＋ enough', '時間が足りない。', "I don't have enough time."], ["My English isn't good.", '＋ enough', '私の英語は、まだ十分じゃない。', "My English isn't good enough."], ['Did you get sleep?', '＋ enough', '十分寝た？', 'Did you get enough sleep?']],
      rev: [['いすが足りない。', "We don't have enough chairs."], ['この部屋は十分広い。', 'This room is big enough.']],
      scene: [['料理が足りるか心配された。みんなの分は足りると言う。', 'We have enough food for everyone.'], ['靴をためした。大きさが足りない。', "These shoes aren't big enough."]] }
  ];

  /* 長い文：短い文 → 1つ足す → もう1つ足す */
  const LONGS = [
    { id: 'ln-even-if', label: 'even if 〜', mean: 'たとえ〜でも（まだ起きていないこと）',
      model: ['疲れていても、毎日練習する。', "I practice every day even if I'm tired."],
      steps: [['出かけたい。', 'I want to go out.'], ['雨が降っても、出かけたい。', 'I want to go out even if it rains.'], ['ずっと家にいたから、雨が降っても出かけたい。', "I want to go out even if it rains because I've been home all day."]],
      rev: [['忙しくても、連絡するね。', "I'll text you even if I'm busy."], ['高くても、それを買いたい。', "I want to buy it even if it's expensive."]],
      scene: [['明日は寒くなりそう。それでも散歩に行くと伝える。', "I'm going for a walk even if it's cold."]] },
    { id: 'ln-even-though', label: 'even though 〜', mean: '〜なのに（本当にあったこと）',
      model: ['寒かったのに、窓を開けた。', 'I opened the window even though it was cold.'],
      steps: [['楽しかった。', 'I had fun.'], ['疲れていたのに、楽しかった。', 'I had fun even though I was tired.'], ['みんなが優しかったから、疲れていたのに楽しかった。', 'I had fun even though I was tired because everyone was so kind.']],
      rev: [['眠かったのに、最後まで見た。', 'I watched it to the end even though I was sleepy.'], ['雨だったのに、大勢来た。', 'A lot of people came even though it was raining.']],
      scene: [['お金があまりないのに、高い靴を買ってしまった、と話す。', "I bought expensive shoes even though I didn't have much money."]] },
    { id: 'ln-want-to-say', label: 'What I want to say is 〜', mean: '言いたいのは〜ということ（言い直すときに便利）',
      model: ['言いたいのは、うれしかったってこと。', 'What I want to say is I was happy.'],
      steps: [['怒ってないよ。', "I'm not angry."], ['言いたいのは、怒ってないってこと。', "What I want to say is I'm not angry."], ['言いたいのは、怒ってるんじゃなくて、心配だっただけってこと。', "What I want to say is I'm not angry, I was just worried."]],
      rev: [['言いたいのは、君の考えを聞きたいってこと。', 'What I want to say is I want to hear what you think.'], ['言いたいのは、急がなくていいってこと。', "What I want to say is we don't have to hurry."]],
      scene: [['話が長くなって伝わらなかった。要するに時間がほしい、と言い直す。', 'What I want to say is I need more time.']] },
    { id: 'ln-reason', label: 'The reason 〜 is that 〜', mean: '〜の理由は、〜だから',
      model: ['電話した理由は、声を聞きたかったから。', 'The reason I called is that I wanted to hear your voice.'],
      steps: [['英語を勉強している。', "I'm studying English."], ['英語を勉強している理由は、君と話したいから。', "The reason I'm studying English is that I want to talk with you."], ['英語を勉強している理由は、君ともっと深い話をしたいから。', "The reason I'm studying English is that I want to talk with you about deeper things."]],
      rev: [['遅れた理由は、電車が止まったから。', 'The reason I was late is that the train stopped.'], ['ここが好きな理由は、みんな優しいから。', 'The reason I like this place is that everyone is kind.']],
      scene: [['なぜこの店を選んだか聞かれた。静かだから、と答える。', "The reason I chose this place is that it's quiet."]] },
    { id: 'ln-if-i-were', label: "If I were you, I'd 〜", mean: '私があなたなら〜する（現実から一歩引いた想像）',
      model: ['私があなたなら、待つかな。', "If I were you, I'd wait."],
      steps: [['休みを取るかな。', "I'd take a day off."], ['私があなたなら、休みを取るかな。', "If I were you, I'd take a day off."], ['私があなたなら、休みを取って、よく考えるかな。', "If I were you, I'd take a day off and think it over."]],
      rev: [['私があなたなら、彼に電話するかな。', "If I were you, I'd call him."], ['私があなたなら、行かないかな。', "If I were you, I wouldn't go."]],
      scene: [['友だちが2つの仕事で迷っている。自分なら小さい会社を選ぶ、と言う。', "If I were you, I'd choose the smaller company."]] },
    { id: 'ln-depends', label: 'It depends on whether 〜', mean: '〜かどうかによる',
      model: ['彼が来るかどうかによるね。', 'It depends on whether he comes.'],
      steps: [['場合によるね。', 'It depends.'], ['仕事が早く終わるかどうかによるね。', 'It depends on whether I finish work early.'], ['行きたいけど、仕事が早く終わるかどうかによるね。', 'I want to go, but it depends on whether I finish work early.']],
      rev: [['天気がいいかどうかによるね。', 'It depends on whether the weather is good.'], ['席があるかどうかによるね。', 'It depends on whether they have a table.']],
      scene: [['今夜は泊まるのか聞かれた。終電に間に合うかどうかで決まる、と答える。', 'It depends on whether I can catch the last train.']] }
  ];

  /* 会話：相手の一言 → 返す → もう1文 → 聞き返す。[すること, 出だしのヒント, 英文, 日本語] */
  const TALKS = [
    { id: 'tk-weekend', label: '答えて、広げる', partner: ['How was your weekend?', '週末はどうだった？'],
      steps: [['まず答える', 'It was 〜', 'It was pretty relaxing.', 'けっこうのんびりできたよ。'], ['もう1文足す', 'I stayed 〜', 'I stayed home and watched a movie.', '家にいて、映画を見たんだ。'], ['聞き返す', 'How about 〜?', 'How about yours?', 'あなたの週末は？']],
      rev: [{ partner: ['How was your day?', '今日はどうだった？'], en: 'It was busy, but good. I finished a big project. How was yours?', ja: '忙しかったけど、よかったよ。大きな仕事が終わったんだ。あなたは？' }, { partner: ['What do you usually do after work?', '仕事のあとは、いつも何してる？'], en: 'I usually cook dinner. I like trying new recipes. What about you?', ja: 'たいてい夕食を作るよ。新しいレシピを試すのが好きなんだ。あなたは？' }] },
    { id: 'tk-opinion', label: '意見を言って、理由を足す', partner: ['Do you think people should always say what they think?', '人は、思ったことをいつも言うべきだと思う？'],
      steps: [['意見を言う', 'I think so, but 〜', 'I think so, but not always.', 'そう思うけど、いつもではないかな。'], ['理由を足す', 'Sometimes 〜', "Sometimes it's better to wait.", '待ったほうがいいときもあるよ。'], ['相手の考えを聞く', 'What do you 〜?', 'What do you think?', 'あなたはどう思う？']],
      rev: [{ partner: ['Do you think money makes people happy?', 'お金で幸せになれると思う？'], en: "I think it helps, but it's not everything. Good friends are more important. What do you think?", ja: '助けにはなるけど、全部じゃないと思う。いい友だちのほうが大事だよ。あなたはどう思う？' }, { partner: ['Is it better to live in the city or the countryside?', '都会と田舎、どっちに住むほうがいい？'], en: "I'd say the city. It's easier to get around. How about you?", ja: '都会かな。移動が楽だから。あなたは？' }] },
    { id: 'tk-mean', label: '意図を確かめる', partner: ['I just need some space tonight.', '今夜は、ちょっとひとりの時間がほしい。'],
      steps: [['意図を確かめる', 'Do you mean 〜?', 'Do you mean you want to be alone?', 'ひとりになりたいってこと？'], ['受け止める', "That's 〜", "That's okay. Take your time.", '大丈夫だよ。ゆっくりして。'], ['できることを聞く', 'Is there 〜?', 'Is there anything I can do?', '何かできることはある？']],
      rev: [{ partner: ["I'm not sure about this weekend.", '今週末は、どうかな。'], en: "Do you mean you're busy? That's fine. We can do it another day.", ja: '忙しいってこと？ 大丈夫だよ。別の日にしよう。' }, { partner: ["It's fine. Forget about it.", '大丈夫。もう忘れて。'], en: 'Are you sure? You look upset. Do you want to talk about it?', ja: '本当に？ 気にしてるみたいに見えるよ。話したい？' }] },
    { id: 'tk-dig', label: '話を掘り下げる', partner: ["I don't really trust the news these days.", '最近、ニュースをあまり信用してないんだ。'],
      steps: [['受け止める', 'I know 〜', 'I know what you mean.', '言いたいことはわかるよ。'], ['理由を聞く', 'What makes you 〜?', 'What makes you think that?', 'どうしてそう思うの？'], ['例を聞く', 'Can you give me 〜?', 'Can you give me an example?', '例を1つ教えてくれる？']],
      rev: [{ partner: ['I think people work too much here.', 'ここの人は働きすぎだと思う。'], en: "That's true. What makes you say that? Is it different in your country?", ja: 'そうだね。どうしてそう思ったの？ あなたの国ではちがう？' }, { partner: ["I've changed a lot since I moved here.", 'ここに来てから、かなり変わったよ。'], en: 'Really? How have you changed? What was the biggest reason?', ja: '本当？ どんなふうに変わったの？ いちばんの理由は何だった？' }] },
    { id: 'tk-word', label: '知らない言葉を聞く', partner: ['That movie was so cheesy.', 'あの映画、すごく cheesy だった。'],
      steps: [['意味を聞く', 'What do you mean by 〜?', 'What do you mean by "cheesy"?', 'cheesy って、どういう意味？'], ['自分の理解を言う', "So it's like 〜?", "So it's like too romantic?", 'つまり、ロマンチックすぎるって感じ？'], ['自分のことを言う', 'I actually 〜', 'I actually like movies like that.', '実は、そういう映画が好きなんだ。']],
      rev: [{ partner: ["He's so stubborn.", '彼は本当に stubborn だよ。'], en: 'What does "stubborn" mean? Oh, so he never changes his mind? I know someone like that.', ja: 'stubborn ってどういう意味？ ああ、考えを変えない人ってこと？ そういう人、知ってるよ。' }, { partner: ["I'm so burned out.", 'もう burned out だよ。'], en: 'What do you mean by "burned out"? So you\'re really tired from work? You should take a break.', ja: 'burned out ってどういう意味？ 仕事ですごく疲れてるってこと？ 休んだほうがいいよ。' }] },
    { id: 'tk-around', label: '単語が出ないとき、言い換える', partner: ['What are you looking for?', '何を探してるの？'], setup: '延長コードを探している。でも英語の名前が出てこない。',
      steps: [['言葉が出ないと伝える', "I don't know 〜", "I don't know the word.", '言葉がわからないんだけど。'], ['何かを説明する', "It's a long 〜", "It's a long cable you plug things into.", '物をつなぐ、長いコードだよ。'], ['伝わったか聞く', 'Do you know 〜?', 'Do you know what I mean?', '言ってること、わかる？']],
      rev: [{ partner: ['What do you need?', '何がいるの？'], setup: '栓抜きがほしい。英語の名前が出てこない。', en: "I don't know the word. It's a small thing for opening bottles. Do you have one?", ja: '言葉がわからないんだけど、びんを開ける小さい物。ある？' }, { partner: ['Where did you go?', 'どこに行ってたの？'], setup: '市役所に行った。英語の名前が出てこない。', en: "I went to a place for city paperwork. I don't know the name. Do you know what I mean?", ja: '市の手続きをする所に行ったんだ。名前がわからないんだけど、わかる？' }] }
  ];

  /* 聞き取り：音だけ聞く → 文字と音の変化 → まねする → 返事。say は読み上げ用（くだけた発音の形） */
  const LISTENS = [
    { id: 'ls-could-you', label: 'could you / would you', mean: 'd と y がくっついて「ジュ」になる',
      items: [
        { en: 'Could you close the window?', ja: '窓を閉めてくれる？', sound: [['could you', 'クッジュ']], reply: ['Sure, no problem.', 'もちろん、いいよ。'] },
        { en: 'Would you like some tea?', ja: 'お茶はいかが？', sound: [['would you', 'ウッジュ'], ['like some', 'ライクサム']], reply: ['Yes, please. Thank you.', 'うん、お願い。ありがとう。'] },
        { en: 'Could you wait a minute?', ja: 'ちょっと待ってくれる？', sound: [['could you', 'クッジュ'], ['wait a', 'ウェイラ']], reply: ['Sure. Take your time.', 'もちろん。ゆっくりでいいよ。'] }] },
    { id: 'ls-gonna', label: 'going to', mean: '会話では「ゴナ」（gonna）になりやすい',
      items: [
        { en: 'What are you going to do tonight?', say: 'What are you gonna do tonight?', ja: '今夜は何をするつもり？', sound: [['going to', 'ゴナ'], ['what are you', 'ワラユ']], reply: ["I'm going to cook at home.", '家で料理するつもり。'] },
        { en: "I'm going to be a little late.", say: "I'm gonna be a little late.", ja: 'ちょっと遅れそう。', sound: [['going to', 'ゴナ'], ['little late', 'リルレイ(ト)']], reply: ["No worries. I'll wait here.", '大丈夫。ここで待ってるね。'] },
        { en: 'Are you going to eat that?', say: 'Are you gonna eat that?', ja: 'それ、食べる？', sound: [['going to', 'ゴナ'], ['eat that', 'イー(ト)ダッ(ト)']], reply: ['No, you can have it.', 'ううん、食べていいよ。'] }] },
    { id: 'ls-did-you', label: 'did you', mean: 'd と y がくっついて「ディジュ」になる',
      items: [
        { en: 'What did you eat for lunch?', ja: '昼は何を食べた？', sound: [['did you', 'ディジュ'], ['for lunch', 'フォランチ']], reply: ['I had ramen.', 'ラーメンを食べたよ。'] },
        { en: 'Where did you buy that?', ja: 'それ、どこで買ったの？', sound: [['did you', 'ディジュ'], ['buy that', 'バイダッ(ト)']], reply: ['I got it online.', 'ネットで買ったよ。'] },
        { en: 'Did you sleep well?', ja: 'よく眠れた？', sound: [['did you', 'ディジュ']], reply: ['Yeah, really well.', 'うん、とてもよく。'] }] },
    { id: 'ls-of', label: '弱い of / for', mean: 'of や for は弱く短くなり、前の語にくっつく',
      items: [
        { en: 'Do you want a cup of coffee?', ja: 'コーヒー飲む？', sound: [['want a', 'ワナ'], ['cup of', 'カッパ(ヴ)']], reply: ['Yeah, that sounds good.', 'うん、いいね。'] },
        { en: 'I waited for an hour.', ja: '1時間待ったよ。', sound: [['waited for', 'ウェイリッ(ド)フォ'], ['for an hour', 'フォラナワー']], reply: ["Oh no, I'm sorry.", 'ああ、ごめんね。'] },
        { en: "I'm kind of tired.", ja: 'ちょっと疲れた。', sound: [['kind of', 'カインダ(ヴ)']], reply: ["Let's take a break.", '休もうか。'] }] },
    { id: 'ls-flap-t', label: 'ラ行になる t', mean: '母音にはさまれた t は、ラ行のような音になる',
      items: [
        { en: "Let's get out of here.", ja: 'ここを出よう。', sound: [['get out of', 'ゲラウラ(ヴ)']], reply: ["Okay, let's go.", 'うん、行こう。'] },
        { en: 'I thought about it a lot.', ja: 'そのこと、たくさん考えたよ。', sound: [['thought about it', 'ソーラバウリッ(ト)'], ['a lot', 'アラッ(ト)']], reply: ['And what did you decide?', 'それで、どう決めたの？'] },
        { en: "I don't mind at all.", ja: '全然かまわないよ。', sound: [['at all', 'アロー']], reply: ['Thank you so much.', '本当にありがとう。'] }] },
    { id: 'ls-should-have', label: 'should have / must have', mean: 'have が弱くなり「ァヴ」だけになる',
      items: [
        { en: 'You should have called me.', ja: '電話してくれればよかったのに。', sound: [['should have', 'シュダ(ヴ)'], ['called me', 'コール(ド)ミ']], reply: ['Sorry, my phone died.', 'ごめん、電池が切れたんだ。'] },
        { en: 'I should have told you earlier.', ja: 'もっと早く言えばよかった。', sound: [['should have', 'シュダ(ヴ)'], ['told you', 'トウルジュ']], reply: ["It's okay. Thanks for telling me.", '大丈夫。話してくれてありがとう。'] },
        { en: 'It must have been hard.', ja: '大変だったでしょう。', sound: [['must have been', 'マスタ(ヴ)ビン']], reply: ["Yeah, but I'm okay now.", 'うん、でも今は大丈夫。'] }] }
  ];

  /* 深い話題（週1回）：短い言い方3つ → 3行で考える → 1分話す → 例を見る。言い方は毎日の復習にも入る */
  const DEEPS = [
    { id: 'dp-honest', theme: ['Should we always be honest?', 'いつも正直でいるべき？'],
      phrases: [
        { id: 'ph-necessarily', chunk: ["I don't necessarily think so.", '必ずしもそうは思わない'], rev: [['必ずしも悪いとは思わない。', "I don't necessarily think it's bad."]], scene: [['相手が「若い人は本を読まない」と言った。必ずしもそうではないと、やわらかく言う。', "I don't necessarily think so."]] },
        { id: 'ph-person', chunk: ['I think it depends on the person.', '人によると思う'], rev: [['人によると思うけど、私は好き。', 'I think it depends on the person, but I like it.']], scene: [['「ひとり旅は楽しい？」と聞かれた。人によると答える。', 'I think it depends on the person.']] },
        { id: 'ph-one-way', chunk: ["That's one way to look at it.", 'そういう見方もあるね'], rev: [['そういう見方もあるけど、私は少しちがう。', "That's one way to look at it, but I see it a little differently."]], scene: [['相手の考えに賛成ではない。でも、まず受け止める。', "That's one way to look at it."]] }],
      think: ['私の答え（結論）', 'そう思う理由', '例、または迷うところ'],
      sample: ["I don't necessarily think so. I think it depends on the person. Some people want to hear the truth, but others just want support. For me, how you say it is more important. What do you think?", '必ずしもそうは思わない。人によると思う。本当のことを聞きたい人もいれば、ただ味方でいてほしい人もいる。私には、どう言うかのほうが大事。あなたはどう思う？'] },
    { id: 'dp-values', theme: ['Can people with different values get along?', '価値観がちがう人どうしは、うまくやれる？'],
      phrases: [
        { id: 'ph-same-way', chunk: ["We don't see things the same way.", '私たちは物の見方がちがう'], rev: [['見方はちがうけど、それでいい。', "We don't see things the same way, but that's okay."]], scene: [['家族とよく意見が分かれる。見方がちがうんだと話す。', "We don't see things the same way."]] },
        { id: 'ph-understand-why', chunk: ['I understand why you think that.', 'そう考える理由はわかる'], rev: [['そう考える理由はわかるけど、賛成はできない。', "I understand why you think that, but I can't agree."]], scene: [['反対の意見を聞いた。まず、そう考える理由はわかると言う。', 'I understand why you think that.']] },
        { id: 'ph-never-thought', chunk: ["I've never thought about it that way.", 'そんなふうに考えたことはなかった'], rev: [['そんなふうに考えたことはなかった。面白いね。', "I've never thought about it that way. That's interesting."]], scene: [['相手の新しい見方に感心した。', "I've never thought about it that way."]] }],
      think: ['私の答え（結論）', 'そう思う理由', '自分や知り合いの例'],
      sample: ["I think they can. One of my friends and I don't see things the same way, but I understand why he thinks that. We don't always have to agree. Listening is more important. Have you ever felt that way?", 'できると思う。友だちの1人とは物の見方がちがうけど、彼がそう考える理由はわかる。いつも賛成する必要はない。聞くことのほうが大事。そう感じたことはある？'] }
  ];

  w.LEARNING_FLASH_DATA = { PATTERNS, NUANCES, FORMS, LONGS, TALKS, LISTENS, DEEPS };
})(typeof window !== 'undefined' ? window : globalThis);
