/* 会話から学ぶ教材（新設計 v0.28）。書き方は docs/DEEP-KIT.md。会話・人物・出来事は、すべて架空。
   freq：core＝よく使う / need＝回数は少ないが必要（**仮の分類**。頻度の資料でまだ確かめていない）
   talk：[だれ, 英文, 和訳, ほかの言い方]。a＝相手、me＝自分
   compare：同じ場面の似た表現。和訳のちがいが中心で、note は補足。差がほとんどないときは same に書く
   parts：声に出す最小の部品（g＝しくみの一言）。joins：部品のつなぎ（lv 1 短い・2 中くらい・3 長い）
   other：初めての組み合わせ。hear：聞き取り（正しい訳, ちがう訳2つ）。free：自分の考えを話す */
(function (w) {
  'use strict';
  // 部品は、いくつもの会話で使い回す。1つの会話で言えるようになれば、次の会話でも「言えた」になる
  const PARTS = {
    'i-dont-know': ["I don't know", '分からない'],
    'i-want-to': ['I want to', '〜したい', 'to のあとは、動詞のそのままの形'],
    'i-cant': ["I can't", '〜できない'],
    'tell-you': ['tell you', 'あなたに伝える', 'tell＋人。あいだに to は入れない'],
    'how-i-feel': ['how I feel', '私がどう感じているか', '文の途中では how＋私＋動詞。how do I feel の順にしない'],
    'how-you-feel': ['how you feel', 'あなたがどう感じているか', '文の途中では how＋あなた＋動詞'],
    'how-to-explain-it': ['how to explain it', 'どう説明したらいいか', 'how to＋動詞＝「〜のしかた」'],
    'find-the-right-words': ['find the right words', 'ぴったりの言葉を見つける', 'right は「正しい」より「ぴったりの」'],
    'understand': ['understand', '分かる・理解する'],
    'i-get': ['I get', '分かるよ（くだけた言い方）', 'この get は「つかむ → 分かる」'],
    'what-you-mean': ['what you mean', 'あなたが言いたいこと', 'what＋あなた＋動詞＝「〜すること」'],
    'i-can-see-why': ['I can see why', 'どうしてか、よく分かる', 'why のあとは、ふつうの文の順'],
    'youre-tired': ["you're tired", 'あなたは疲れている'],
    'i-feel-the-same-way': ['I feel the same way', '同じ気持ちだよ', 'feel the same way は、いつもこの組み合わせ'],
    'its-not-just-you': ["It's not just you", 'あなただけじゃない'],
    'you-dont-have-to': ["You don't have to", '〜しなくていい', '「してはいけない」ではない'],
    'do-everything': ['do everything', '全部やる'],
    'by-yourself': ['by yourself', 'ひとりで', '自分のことなら by myself'],
    'i-dont-want-to': ["I don't want to", '〜したくない'],
    'let-people-down': ['let people down', '人をがっかりさせる', 'let＋人＋down。人は、あいだに入る'],
    'i-see-your-point': ['I see your point', '言いたいことは分かる', 'point＝話のいちばん大事な所'],
    'i-see-it': ['I see it', '私は、それを（〜と）見ている', 'see＝「見る → とらえる」'],
    'a-little-differently': ['a little differently', '少しちがうふうに', '動詞 see をくわしくするので differently（-ly）'],
    'i-think': ['I think', '〜と思う'],
    'it-depends-on': ['it depends on', '〜による・〜しだい', 'いつも on。あとに名詞か how / what の文'],
    'how-you-say-it': ['how you say it', 'どう言うか・言い方'],
    'what-i-mean-is': ['What I mean is', '私が言いたいのはね'],
    'we-can': ['we can', '（私たちは）〜できる'],
    'be-honest': ['be honest', '正直でいる', 'honest は形容詞。「正直さ」は honesty'],
    'still-be-kind': ['still be kind', 'それでも優しくいる', 'still＝「それでも」。動詞の前'],
    'im-sorry': ["I'm sorry", 'ごめん'],
    'i-didnt-mean-to': ["I didn't mean to", '〜するつもりはなかった', 'mean to＋動詞＝「〜するつもり」'],
    'hurt-you': ['hurt you', 'あなたを傷つける', 'hurt は、過去でも hurt のまま'],
    'youre-right': ["You're right", 'その通りだね'],
    'i-should-have': ['I should have', '〜するべきだった（しなかった）', 'あとは過去分詞：listened / told'],
    'listened-to-you': ['listened to you', 'あなたの話を聞いた', 'listen to＋人'],
    'tell-me': ['tell me', '私に教えて'],
    'do-better': ['do better', 'もっとちゃんとする'],
    'take-things-slow': ['take things slow', 'ゆっくり進める', '会話でよく使う組み合わせ'],
    'theres-no-pressure': ["There's no pressure", '無理しなくていいよ'],
    'im-glad': ["I'm glad", 'うれしい・よかった', 'あとに、ふつうの文を続けられる'],
    'you-told-me': ['you told me', '（あなたが）話してくれた'],
    'is-it-okay-if': ['Is it okay if', '〜してもいい？', 'if のあとは、ふつうの文'],
    'i-hold-your-hand': ['I hold your hand', '（私が）手をつなぐ'],
    'im-comfortable-with': ["I'm comfortable with", '〜は大丈夫・抵抗がない', 'with＋もの・こと'],
    'im-not-ready-for': ["I'm not ready for", '〜の心の準備ができていない', 'for＋もの・こと'],
    'let-me-know': ['let me know', '教えてね・言ってね']
  };
  const LESSONS = [
    {
      id: 'words', freq: 'core', theme: '気持ち', title: '気持ちが、うまく言葉にならない', can: '言葉に詰まっても、黙らずに気持ちを伝えられる', scene: '口数が少ないのを、相手が気にかけてくれた。',
      talk: [
        ['a', "You've been quiet today. Is everything okay?", '今日、口数が少ないね。大丈夫？'],
        ['me', "I'm okay. I just don't know how to explain it.", '大丈夫。ただ、どう説明したらいいか分からなくて。', "I'm fine. It's just hard to explain."],
        ['a', "That's fine. Take your time.", 'いいよ。急がなくて大丈夫。'],
        ['me', "I want to tell you how I feel, but I can't find the right words.", '気持ちを伝えたいんだけど、ぴったりの言葉が見つからない。', "I can't put it into words."],
        ['a', "You don't have to say it perfectly. I just want to understand how you feel.", '完璧に言わなくていいよ。どう感じているのか、分かりたいだけ。'],
        ['me', 'Thank you. That means a lot to me.', 'ありがとう。そう言ってもらえて、すごくうれしい。', 'Thank you. That makes me feel better.']
      ],
      ask: { q: '相手は、どうしてほしいと思っている？', opts: ['上手に説明してほしい', '下手でもいいから、気持ちを知りたい', 'もう話を終わりにしたい'], ok: 1, why: 'You don’t have to say it perfectly.（完璧に言わなくていい）と、I just want to 〜（ただ〜したいだけ）で、急かさず受けとめています。' },
      compare: [
        { scene: '静かな理由を聞かれて、答える。', rows: [["I don't know what to say.", '何を言えばいいか分からない。', '言う中身が見つからない'], ["I don't know how to say it.", 'どう言えばいいか分からない。', '言いたいことはある。言い方が見つからない'], ["I don't want to talk about it.", 'その話は、したくない。', '話すこと自体を断る']],
          pick: [['言いたいことはある。でも、うまい言い方が出てこない。', [1], 'how to say it＝「言い方」。中身はもうあります。'], ['友だちからつらい知らせを聞いた。かける言葉が見つからない。', [0], 'what to say＝「何を言うか」。中身が見つかりません。'], ['その話題には、触れてほしくない。', [2], '「分からない」ではなく「したくない」。はっきり線を引く言い方です。']] },
        { scene: '落ちこんでいる相手に、声をかける。', rows: [['I know how you feel.', 'その気持ち、分かるよ。', '自分にも覚えがあるとき'], ['I want to understand how you feel.', 'どう感じているのか、分かりたい。', 'まだ分からない。だから聞きたい'], ["I can't imagine how you feel.", 'どんなにつらいか、想像もつかない。', '軽々しく「分かる」と言えないほど大きなこと']],
          pick: [['同じ失敗をしたことがある。だから、よく分かる。', [0], '経験がないのに言うと、「本当に？」と思われることもあります。'], ['相手の事情を、まだよく知らない。ちゃんと聞きたい。', [1], '「教えて」という気持ちが伝わります。'], ['相手が、自分の経験したことのない、とても大きなことを話してくれた。', [2, 1], 'どちらも言えます。can’t imagine は、つらさの大きさを認める言い方です。']] }
      ],
      parts: ['i-dont-know', 'how-to-explain-it', 'i-want-to', 'tell-you', 'how-i-feel', 'understand', 'how-you-feel', 'i-cant', 'find-the-right-words'],
      joins: [
        ['a1', 1, "I don't know how to explain it.", 'どう説明したらいいか分からない。', ['i-dont-know', 'how-to-explain-it']],
        ['a2', 1, 'I want to tell you.', 'あなたに伝えたい。', ['i-want-to', 'tell-you']],
        ['a3', 1, "I don't know how I feel.", '自分がどう感じているのか、分からない。', ['i-dont-know', 'how-i-feel']],
        ['a4', 1, 'I understand how you feel.', 'あなたの気持ちは分かるよ。', ['understand', 'how-you-feel']],
        ['a5', 1, "I can't find the right words.", 'ぴったりの言葉が見つからない。', ['i-cant', 'find-the-right-words']],
        ['b1', 2, 'I want to tell you how I feel.', '気持ちを、あなたに伝えたい。', ['i-want-to', 'tell-you', 'how-i-feel']],
        ['b2', 2, 'I want to understand how you feel.', 'あなたがどう感じているのか、分かりたい。', ['i-want-to', 'understand', 'how-you-feel']],
        ['c1', 3, "I want to tell you how I feel, but I can't find the right words.", '気持ちを伝えたいけど、ぴったりの言葉が見つからない。', ['i-want-to', 'tell-you', 'how-i-feel', 'i-cant', 'find-the-right-words']],
        ['c2', 3, "I understand how you feel, but I don't know how to explain it.", '気持ちは分かるけど、どう説明したらいいか分からない。', ['understand', 'how-you-feel', 'i-dont-know', 'how-to-explain-it']]
      ],
      other: [
        ['o1', "I don't know how to say this.", '（今から言うことを）どう言えばいいか分からないんだけど。', ['i-dont-know'], 'how to say this＝これをどう言うか'],
        ['o2', 'I want to tell you how much this means to me.', 'これが私にとってどれだけ大切か、伝えたい。', ['i-want-to', 'tell-you'], 'how much＝どれだけ'],
        ['o3', 'I understand how hard it is.', 'それがどれだけ大変か、分かるよ。', ['understand'], 'how hard＝どれだけ大変']
      ],
      hear: [
        ['h1', "I don't know how he feels about me.", '彼が私をどう思っているのか、分からない。', '彼は、私の気持ちを知らない。', '彼に、どう伝えたらいいか分からない。'],
        ['h2', 'Tell me how you really feel.', '本当はどう感じているのか、教えて。', '本当にそう感じているの？', '本当の気持ちを伝えたよ。'],
        ['h3', "I'm trying to find the right words.", 'ぴったりの言葉を、探しているところ。', 'ぴったりの言葉が見つかった。', '正しい単語を覚えようとしている。']
      ],
      free: { q: 'When is it hard for you to say how you feel?', ja: '気持ちを言いにくいのは、どんなとき？', sample: "It's hard when I'm tired. I want to tell you how I feel, but I don't know how to explain it. So I need a little time.", sja: '疲れているときは難しい。気持ちを伝えたいけど、どう説明したらいいか分からない。だから、少し時間がほしい。' }
    },
    {
      id: 'get', freq: 'core', theme: '人間関係', title: '相手の気持ちを、受けとめる', can: '助言を急がず、「分かるよ」を自然に返せる', scene: '頼まれごとを全部引き受けて、相手が疲れている。',
      talk: [
        ['a', "I said yes to everyone this week, and now I'm exhausted.", '今週、頼まれたことを全部引き受けて、もうくたくた。'],
        ['me', "I can see why you're tired.", 'それは、疲れるのも無理ないよ。', 'No wonder you\'re tired.'],
        ['a', "I know I should say no sometimes. But I don't want to let people down.", 'たまには断ったほうがいいって、分かってる。でも、がっかりさせたくなくて。'],
        ['me', 'I get what you mean. I feel the same way sometimes.', '言いたいこと、分かるよ。私も、ときどき同じ気持ちになる。', 'I know what you mean. I do that, too.'],
        ['a', 'Really? I thought it was just me.', 'ほんと？ 私だけかと思ってた。'],
        ['me', "It's not just you. You don't have to do everything by yourself.", 'あなただけじゃないよ。全部ひとりでやらなくていいんだよ。', "You're not alone. It's okay to ask for help."]
      ],
      ask: { q: 'I thought it was just me. に、いちばん近い気持ちは？', opts: ['自分だけが得をして、うれしい', '自分だけがおかしいのかと、不安だった', '自分だけでやりたかった'], ok: 1, why: 'just me＝「私だけ」。同じ人がいると知って、ほっとしています。' },
      compare: [
        { scene: '相手の話を聞いて、うなずく。', same: '意味はほとんど同じ。親しい会話なら、どれを使っても大丈夫です。', rows: [['I get what you mean.', '言いたいこと、分かるよ。', 'くだけた言い方'], ['I understand what you mean.', '言いたいことは、分かります。', '少し落ち着いた言い方。仕事でも使いやすい'], ['I know what you mean.', '分かる、分かる。', '「自分にも覚えがある」が入りやすい']],
          pick: [['友だちの失敗談に「分かる！ 私もやる」と気軽に返す。', [2, 0], 'どちらも自然。know は「自分にも覚えがある」が、いちばん出ます。'], ['仕事の話し合い。落ち着いた言い方で、理解したと伝える。', [1], 'ほかの2つでも通じます。いちばん落ち着いて聞こえるのが understand です。']] },
        { scene: '疲れている相手に、ひとこと。', rows: [['You look tired.', '疲れてるみたいだね。', '見た目から'], ['You must be tired.', 'きっと疲れてるよね。', '話から想像して'], ["I can see why you're tired.", '疲れるのも、無理ないよ。', '理由を聞いて、なるほどと思って']],
          pick: [['電話で「朝から8時間も歩いた」と聞いた。顔は見えない。', [1, 2], '見えないので look は合いません。'], ['会った瞬間、相手が眠そうな顔をしている。まだ何も聞いていない。', [0], '見た目だけで言うのは look です。'], ['くわしい事情を聞いて、「それはそうなるよ」と寄りそう。', [2], '「あなたが疲れるのは当然」と認める言い方です。']] }
      ],
      parts: ['i-get', 'what-you-mean', 'i-can-see-why', 'youre-tired', 'i-feel-the-same-way', 'its-not-just-you', 'you-dont-have-to', 'do-everything', 'by-yourself', 'i-dont-want-to', 'let-people-down'],
      joins: [
        ['a1', 1, 'I get what you mean.', '言いたいこと、分かるよ。', ['i-get', 'what-you-mean']],
        ['a2', 1, "I can see why you're tired.", '疲れるのも、無理ないよ。', ['i-can-see-why', 'youre-tired']],
        ['a3', 1, "You don't have to do everything.", '全部やらなくていいよ。', ['you-dont-have-to', 'do-everything']],
        ['a4', 1, "I don't want to let people down.", '人をがっかりさせたくない。', ['i-dont-want-to', 'let-people-down']],
        ['b1', 2, "You don't have to do everything by yourself.", '全部ひとりでやらなくていいんだよ。', ['you-dont-have-to', 'do-everything', 'by-yourself']],
        ['b2', 2, 'I get what you mean. I feel the same way.', '言いたいこと、分かるよ。私も同じ気持ち。', ['i-get', 'what-you-mean', 'i-feel-the-same-way']],
        ['c1', 3, "It's not just you. You don't have to do everything by yourself.", 'あなただけじゃないよ。全部ひとりでやらなくていいんだよ。', ['its-not-just-you', 'you-dont-have-to', 'do-everything', 'by-yourself']],
        ['c2', 3, "I get what you mean. I don't want to let people down, either.", '言いたいこと、分かるよ。私も、人をがっかりさせたくない。', ['i-get', 'what-you-mean', 'i-dont-want-to', 'let-people-down'], '「私も〜ない」は、最後に either']
      ],
      other: [
        ['o1', "I can see why you're upset.", '腹が立つのも、無理ないよ。', ['i-can-see-why'], 'upset＝いやな気持ちになっている（怒り・悲しみ）'],
        ['o2', "I don't want to let you down.", 'あなたを、がっかりさせたくない。', ['i-dont-want-to'], '人の所を入れかえる：let you down'],
        ['o3', "You don't have to decide by yourself.", 'ひとりで決めなくていいよ。', ['you-dont-have-to', 'by-yourself'], 'decide＝決める']
      ],
      hear: [
        ['h1', 'I get why you said that.', 'どうしてそう言ったのか、分かるよ。', 'どうして、そんなことを言ったの？', 'そう言ってくれて、うれしい。'],
        ['h2', "You didn't let me down.", 'がっかりなんて、してないよ。', 'あなたには、がっかりした。', '私を落ちこませないで。'],
        ['h3', "I don't have to go, but I want to.", '行かなくてもいいんだけど、行きたい。', '行ってはいけないけど、行きたい。', '行かないといけないけど、行きたくない。']
      ],
      free: { q: 'Is it hard for you to say no?', ja: '断るのは、苦手？', sample: "Yes, it is. I don't want to let people down. But I'm learning that I don't have to do everything by myself. How about you?", sja: '苦手。人をがっかりさせたくないから。でも、全部ひとりでやらなくていいって、分かってきた。あなたは？' }
    },
    {
      id: 'view', freq: 'core', theme: '意見・価値観', title: 'ちがう意見を、やわらかく言う', can: '相手を否定せずに、自分の考えと理由を言える', scene: '「いつも正直でいるべきか」を話している。',
      talk: [
        ['a', 'I think people should always be honest, even if it hurts.', '傷つけることになっても、いつも正直でいるべきだと思う。'],
        ['me', 'I see your point, but I see it a little differently.', '言いたいことは分かるけど、私は少しちがう見方かな。', 'I get what you mean, but I feel a bit differently.'],
        ['a', 'Really? How do you see it?', 'そう？ どう考えてるの？'],
        ['me', 'I think it depends on how you say it. Honesty is important, but so is kindness.', '言い方によると思う。正直さは大事。でも、優しさも同じくらい大事。', 'For me, how you say it is more important.'],
        ['a', "So you mean we shouldn't say everything?", '全部は言わないほうがいい、ってこと？'],
        ['me', 'Not exactly. What I mean is, we can be honest and still be kind.', 'ちょっとちがうかな。私が言いたいのはね、正直でいながら、優しくもできるってこと。', "Not quite. I'm saying we can do both."]
      ],
      ask: { q: 'Not exactly. は、どんな返事？', opts: ['全然ちがう、と強く否定', '近いけど、少しちがう', 'その通り、と賛成'], ok: 1, why: 'exactly＝「ぴったり」。「ぴったりではない」なので、近いけれど少しちがう、という返事です。' },
      compare: [
        { scene: '相手と考えがちがうと伝える。', rows: [["I don't agree.", '賛成できない。', '反対だと、はっきり言う'], ['I see it differently.', '私は、ちがう見方をしてる。', '「見方のちがい」として言う'], ["I'm not sure about that.", 'それは、どうかなあ。', '迷い。または、遠回しな反対']],
          pick: [['自分の考えはある。でも、相手を否定したくない。', [1], 'どちらが正しいかではなく、「見方がちがう」と言えます。'], ['大事な話し合い。反対の立場だと、はっきり示したい。', [0], '強めですが、失礼な言い方ではありません。理由を続けると伝わります。'], ['まだ自分の中で、答えが出ていない。', [2], '「確信がない」という、そのままの意味です。']] },
        { scene: '自分の話が、少しちがう形で伝わった。', rows: [["That's not what I mean.", 'そういう意味じゃないよ。', 'ちがう、とはっきり止める'], ['Not exactly.', 'ちょっとちがうかな。', '近いけれど、ぴったりではない'], ['What I mean is, ...', '私が言いたいのはね、…', '言い直しを始める']],
          pick: [['だいたい合っている。でも、少しだけ直したい。', [1], '相手の理解を、半分は認める返事です。'], ['すぐに、自分の言葉で説明し直したい。', [2], 'Not exactly. のあとに続けることも多い形です。'], ['まったく逆の意味に取られた。まず止めたい。', [0], '強く言うと冷たく聞こえることもあるので、すぐ説明を続けると安心です。']] }
      ],
      parts: ['i-see-your-point', 'i-see-it', 'a-little-differently', 'i-think', 'it-depends-on', 'how-you-say-it', 'what-i-mean-is', 'we-can', 'be-honest', 'still-be-kind'],
      joins: [
        ['a1', 1, 'I see it a little differently.', '私は、少しちがう見方かな。', ['i-see-it', 'a-little-differently']],
        ['a2', 1, 'It depends on how you say it.', '言い方によるよ。', ['it-depends-on', 'how-you-say-it']],
        ['a3', 1, 'We can be honest.', '（私たちは）正直でいられる。', ['we-can', 'be-honest']],
        ['b1', 2, 'I see your point, but I see it a little differently.', '言いたいことは分かるけど、私は少しちがう見方かな。', ['i-see-your-point', 'i-see-it', 'a-little-differently']],
        ['b2', 2, 'I think it depends on how you say it.', '言い方によると思う。', ['i-think', 'it-depends-on', 'how-you-say-it']],
        ['b3', 2, 'We can be honest and still be kind.', '正直でいながら、優しくもできる。', ['we-can', 'be-honest', 'still-be-kind']],
        ['c1', 3, 'What I mean is, we can be honest and still be kind.', '私が言いたいのはね、正直でいながら、優しくもできるってこと。', ['what-i-mean-is', 'we-can', 'be-honest', 'still-be-kind']],
        ['c2', 3, 'I see your point, but I think it depends on how you say it.', '言いたいことは分かるけど、言い方によると思う。', ['i-see-your-point', 'i-think', 'it-depends-on', 'how-you-say-it']]
      ],
      other: [
        ['o1', 'I think it depends on the person.', '人によると思う。', ['i-think', 'it-depends-on'], 'on のあとを入れかえる：the person'],
        ['o2', "I see your point, but I'm not sure about that.", '言いたいことは分かるけど、それはどうかなあ。', ['i-see-your-point'], 'さっき比べた I’m not sure about that. とつなぐ'],
        ['o3', 'What I mean is, we need more time.', '私が言いたいのはね、もっと時間が必要だってこと。', ['what-i-mean-is'], '後ろは、ふつうの文なら何でも入る']
      ],
      hear: [
        ['h1', 'It depends on what you want.', 'あなたが何を望むかによるよ。', '欲しいものは、何でも言って。', 'あなたに頼りたいんだ。'],
        ['h2', 'I used to see it that way, too.', '私も、前はそう考えていた。', '私も、そう考えるようになった。', '前にも、それを見たことがある。'],
        ['h3', 'Not necessarily.', '必ずしも、そうじゃないよ。', 'その必要はないよ。', '絶対にちがうよ。']
      ],
      free: { q: 'Should we always be honest?', ja: 'いつも正直でいるべき？', sample: 'I think it depends on the person. Some people want to hear the truth, but others just want support. For me, how you say it is more important. What do you think?', sja: '人によると思う。本当のことを聞きたい人もいれば、ただ味方でいてほしい人もいる。私には、どう言うかのほうが大事。あなたはどう思う？' }
    },
    {
      id: 'sorry', freq: 'core', theme: '人間関係・恋愛', title: '傷つけてしまったとき', can: '言い訳にせず謝って、これからどうするかを言える', scene: 'さっきの一言で、相手が傷ついたと話してくれた。',
      talk: [
        ['a', 'Can I be honest? What you said earlier hurt me a little.', '正直に言っていい？ さっき言われたこと、少し傷ついた。'],
        ['me', "I'm sorry. I didn't mean to hurt you.", 'ごめん。傷つけるつもりはなかったんだ。', "I'm so sorry. That came out wrong."],
        ['a', "I know. But it felt like you weren't listening to me.", '分かってる。でも、話を聞いてもらえていない気がしたの。'],
        ['me', "You're right. I should have listened to you first.", 'その通りだね。先に、ちゃんと話を聞くべきだった。', 'You have every right to feel that way.'],
        ['a', 'Thank you for saying that.', 'そう言ってくれて、ありがとう。'],
        ['me', 'Next time, please tell me how you feel. I want to do better.', '次は、どう感じたか教えて。もっとちゃんとしたいから。', "I'll try to listen better next time."]
      ],
      ask: { q: 'it felt like 〜 と言った相手は、何を伝えている？', opts: ['あなたは絶対に聞いていなかった、と責めている', '自分には、そう感じられたと伝えている', 'もう話したくないと伝えている'], ok: 1, why: 'it felt like 〜＝「〜のように感じた」。事実だと決めつけず、自分の感じ方として話しています。' },
      compare: [
        { scene: '謝る。', rows: [["I'm sorry I hurt you.", '傷つけて、ごめん。', '自分がしたこととして認める'], ["I'm sorry if I hurt you.", 'もし傷つけたなら、ごめん。', '傷つけたかどうか、分からないとき'], ["I'm sorry you feel that way.", 'そう感じたのは、残念だね。', '自分のせいではない、と聞こえることがある']],
          pick: [['「傷ついた」と、はっきり言われた。', [0], 'もう分かっているので、if を付けると「本当に？」と聞こえることがあります。'], ['相手が急に静かになった。自分の言葉のせいか、分からない。', [1], '決めつけずに、確かめながら謝れます。'], ['責任を避けている、と受け取られやすいのは？', [2], '謝っているのは「あなたの感じ方」についてで、自分のしたことに触れていません。']] },
        { scene: '話をちゃんと聞かなかった。', rows: [['I should have listened.', '聞くべきだった。', 'しなかったことを、後悔している'], ['I could have listened.', '聞こうと思えば、聞けたのに。', 'できたのに、しなかった'], ['I should listen.', '聞いたほうがいいな。', 'これからの話']],
          pick: [['もう終わったことを、悪かったと認める。', [0], 'should have＋過去分詞＝「するべきだった（しなかった）」。'], ['今から相手の話が始まる。ちゃんと聞こうと思う。', [2], 'have が付かないので、これからの話です。'], ['時間はあった。その気になれば、できたはずだと言う。', [1], 'could have は「できたのに」。']] }
      ],
      parts: ['im-sorry', 'i-didnt-mean-to', 'hurt-you', 'youre-right', 'i-should-have', 'listened-to-you', 'tell-me', 'how-you-feel', 'i-want-to', 'do-better'],
      joins: [
        ['a1', 1, "I didn't mean to hurt you.", '傷つけるつもりはなかった。', ['i-didnt-mean-to', 'hurt-you']],
        ['a2', 1, 'I should have listened to you.', 'あなたの話を、聞くべきだった。', ['i-should-have', 'listened-to-you']],
        ['a3', 1, 'Tell me how you feel.', 'どう感じているか、教えて。', ['tell-me', 'how-you-feel']],
        ['a4', 1, 'I want to do better.', 'もっとちゃんとしたい。', ['i-want-to', 'do-better']],
        ['b1', 2, "I'm sorry. I didn't mean to hurt you.", 'ごめん。傷つけるつもりはなかった。', ['im-sorry', 'i-didnt-mean-to', 'hurt-you']],
        ['b2', 2, "You're right. I should have listened to you.", 'その通りだね。あなたの話を、聞くべきだった。', ['youre-right', 'i-should-have', 'listened-to-you']],
        ['c1', 3, "I'm sorry I hurt you. I should have listened to you first.", '傷つけてごめん。先に、あなたの話を聞くべきだった。', ['im-sorry', 'hurt-you', 'i-should-have', 'listened-to-you'], '「先に」は最後に first'],
        ['c2', 3, 'Please tell me how you feel. I want to do better.', 'どう感じているか、教えて。もっとちゃんとしたいから。', ['tell-me', 'how-you-feel', 'i-want-to', 'do-better']]
      ],
      other: [
        ['o1', "I didn't mean to make you worry.", '心配させるつもりはなかった。', ['i-didnt-mean-to'], 'make you worry＝あなたを心配させる'],
        ['o2', 'I should have told you earlier.', 'もっと早く、言うべきだった。', ['i-should-have'], 'told you earlier＝もっと早くあなたに言った'],
        ['o3', "I'm sorry I didn't call you.", '電話しなくて、ごめん。', ['im-sorry'], 'I’m sorry のあとに、ふつうの文']
      ],
      hear: [
        ['h1', 'You should have told me.', '言ってくれれば、よかったのに。', '私に言ったほうがいいよ。', '私には、言ったはずだよ。'],
        ['h2', "I didn't mean it that way.", 'そういう意味で、言ったんじゃないよ。', 'そんなことは、言っていないよ。', 'そのやり方は、意味がないよ。'],
        ['h3', "I felt like you didn't care.", 'どうでもいいと、思われている気がした。', '気にしないでほしかった。', 'あなたのことは、どうでもいい。']
      ],
      free: { q: 'What do you do after an argument?', ja: '言い合いのあと、どうする？', sample: "I need a little time first. Then I say sorry and try to listen. I don't want to hurt them again. What about you?", sja: 'まず、少し時間がほしい。それから謝って、話を聞くようにする。もう傷つけたくないから。あなたは？' }
    },
    {
      id: 'pace', freq: 'need', theme: '恋愛・親密さ', title: '急がず、確かめ合う', can: '相手の気持ちを確かめ、自分の「まだ」も言える', scene: '親しくなってきた二人が、進め方を話している。',
      talk: [
        ['a', 'I really like being with you. But I want to take things slow.', '一緒にいるの、すごく好き。でも、ゆっくり進めたいな。'],
        ['me', "Of course. There's no pressure.", 'もちろん。無理しなくていいよ。', 'Sure. We can go at your pace.'],
        ['a', 'Thank you. I was nervous to tell you that.', 'ありがとう。それを言うの、緊張してた。'],
        ['me', "I'm glad you told me. Is it okay if I hold your hand?", '話してくれて、うれしい。手をつないでもいい？', 'Thank you for telling me. Can I hold your hand?'],
        ['a', "Yeah, I'm comfortable with that.", 'うん、それは大丈夫。'],
        ['me', 'If you want to stop, just let me know.', 'やめたくなったら、言ってね。', 'You can say no anytime.']
      ],
      ask: { q: 'I’m comfortable with that. は、どんな返事？', opts: ['座り心地がいい', 'それなら抵抗がない・大丈夫', '仕方なく合わせる'], ok: 1, why: 'comfortable with 〜＝「〜に抵抗がない」。聞かれたこと（手をつなぐこと）だけへの返事で、ほかのことまで OK したわけではありません。' },
      compare: [
        { scene: '触れてもいいか、確かめる。', rows: [['Can I hold your hand?', '手をつないでもいい？', '短く、まっすぐ'], ['Is it okay if I hold your hand?', '手をつないでも、大丈夫？', '相手の気持ちを確かめる感じが、少し強い'], ['Do you mind if I hold your hand?', '手をつないだら、嫌かな？', '「嫌？」と聞くので、No, not at all. が「いいよ」']],
          pick: [['相手が迷っているかもしれない。気持ちをていねいに確かめたい。', [1, 0], 'どちらでも大丈夫です。Is it okay if は、相手の返事を待つ感じが少し強く出ます。'], ['相手が No, not at all.（全然）と答えた。それが「いいよ」になる聞き方は？', [2], 'mind＝「嫌だと思う」。No は「嫌じゃない」です。はっきりしないときは、もう一度確かめます。']] },
        { scene: '今は、したくないと伝える。', same: 'どれも、りっぱな「しない」の返事です。言われた人は、理由を問いつめずに止まります。', rows: [["I'm not ready for that yet.", 'まだ、心の準備ができていない。', '今は、まだ'], ["I don't feel like it today.", '今日は、そういう気分じゃない。', '今日の気分'], ["I'm not comfortable with that.", 'それは、したくない。', 'そのこと自体に抵抗がある']],
          pick: [['いつかは分からない。でも、今はまだ早いと感じている。', [0], 'yet＝「まだ」。'], ['普段はいい。でも、今日は疲れている。', [1], 'today で、今日の話だと分かります。'], ['そのこと自体が、自分には合わない。', [2], '時期や気分の話ではない、と伝わります。']] }
      ],
      parts: ['i-want-to', 'take-things-slow', 'theres-no-pressure', 'im-glad', 'you-told-me', 'is-it-okay-if', 'i-hold-your-hand', 'im-comfortable-with', 'im-not-ready-for', 'let-me-know'],
      joins: [
        ['a1', 1, 'I want to take things slow.', 'ゆっくり進めたい。', ['i-want-to', 'take-things-slow']],
        ['a2', 1, "I'm glad you told me.", '話してくれて、うれしい。', ['im-glad', 'you-told-me']],
        ['a3', 1, 'Is it okay if I hold your hand?', '手をつないでもいい？', ['is-it-okay-if', 'i-hold-your-hand']],
        ['a4', 1, "I'm comfortable with that.", 'それは大丈夫だよ。', ['im-comfortable-with'], 'that＝今、話に出たこと'],
        ['a5', 1, "I'm not ready for that yet.", 'まだ、心の準備ができていない。', ['im-not-ready-for'], '「まだ」は最後に yet'],
        ['b1', 2, "There's no pressure. Just let me know.", '無理しなくていいよ。言ってくれればいいから。', ['theres-no-pressure', 'let-me-know'], 'just を付けると、気軽な感じになる'],
        ['c1', 3, "I'm not ready for that yet. I want to take things slow.", 'まだ、心の準備ができていない。ゆっくり進めたいな。', ['im-not-ready-for', 'i-want-to', 'take-things-slow']],
        ['c2', 3, "I'm glad you told me. If you want to stop, just let me know.", '話してくれて、うれしい。やめたくなったら、言ってね。', ['im-glad', 'you-told-me', 'let-me-know']]
      ],
      other: [
        ['o1', 'Is it okay if we stay like this?', 'このままでいても、いい？', ['is-it-okay-if'], 'stay like this＝このままでいる'],
        ['o2', "I'm not comfortable with that yet.", 'それは、まだ抵抗がある。', [], "I'm comfortable with の I'm のあとに not を足す"],
        ['o3', "I'm glad you asked me first.", '先に聞いてくれて、うれしい。', ['im-glad'], 'asked me first＝先に私に聞いた']
      ],
      hear: [
        ['h1', 'You can change your mind anytime.', 'いつでも、気が変わっていいからね。', 'いつも、気をつけてね。', 'いつか、考えは変わるよ。'],
        ['h2', "I'd rather just talk tonight.", '今夜は、話すだけのほうがいいな。', '今夜は、話したくないな。', '今夜は、少し話しただけだよ。'],
        ['h3', 'Are you sure you want to?', '本当に、そうしたい？（無理してない？）', '絶対に、そうしてほしい。', '何がしたいか、分かる？']
      ],
      free: { q: 'What makes you feel comfortable with someone?', ja: '一緒にいて安心できるのは、どんな人？', sample: "I feel comfortable with someone who listens to me. I like to take things slow, so I'm glad when they don't rush me. How about you?", sja: '話を聞いてくれる人といると、安心する。ゆっくり進めたいほうだから、急かされないとうれしい。あなたは？' }
    }
  ];
  // 近い言い方（どちらでも伝わる）と、問題で先に見せる「使う語」。日本語だけでは1つに決まらない部品に付ける
  const NEAR = {
    'i-want-to': ["I'd like to", 'want'],
    'i-get': ['I understand', 'get'],
    'i-can-see-why': ['I understand why', 'see'],
    'i-feel-the-same-way': ['Me, too', 'feel'],
    'its-not-just-you': ["You're not alone", 'just'],
    'you-dont-have-to': ["You don't need to", 'have'],
    'do-everything': ['do it all', 'everything'],
    'by-yourself': ['on your own / alone', 'by'],
    'let-people-down': ['disappoint people', 'let'],
    'i-see-your-point': ['I get your point', 'see'],
    'a-little-differently': ['a bit differently', 'little'],
    'what-i-mean-is': ["What I'm trying to say is", 'mean'],
    'i-didnt-mean-to': ["I wasn't trying to", 'mean'],
    'youre-right': ["That's true", 'right'],
    'tell-me': ['let me know', 'tell'],
    'do-better': ['be better', 'do'],
    'take-things-slow': ['go slow', 'take'],
    'theres-no-pressure': ['No rush', 'pressure'],
    'im-glad': ["I'm happy", 'glad'],
    'is-it-okay-if': ['Can I / Do you mind if', 'okay'],
    'im-comfortable-with': ["I'm okay with", 'comfortable'],
    'let-me-know': ['tell me', 'let']
  };
  // つなぎ・入れかえの場面
  const SCENES = {
    words: { a1: '黙っている理由を聞かれた。説明しようとして、詰まった。', a2: 'ずっと黙っていたことがある。今日、話すと決めた。', a3: 'うれしいのか不安なのか、自分でもはっきりしない。', a4: '相手が、つらかったことを話してくれた。', a5: 'お礼を言いたい。でも、いい言葉が出てこない。', b1: '大事な話の始めに、切り出す。', b2: '相手が黙っている。責めずに、聞きたい。', c1: '大事な話を始めたのに、途中で詰まった。', c2: '同じ気持ちになったことがある。でも、言葉にするのは難しい。', o1: '言いにくいことを、切り出す前に。', o2: '相手が、手作りの物をくれた。', o3: '相手が、慣れない仕事の苦労を話している。' },
    get: { a1: '相手の説明が、すとんと腹に落ちた。', a2: '相手が、忙しかった一週間のことを話してくれた。', a3: '相手が、仕事も家のことも抱えこんでいる。', a4: '頼まれると断れない。その理由を話す。', b1: '相手が、だれにも頼らずにがんばっている。', b2: '相手の「断れない」という悩みに、自分も覚えがある。', c1: '「自分だけがだめなんだ」と、相手が落ちこんでいる。', c2: '期待にこたえようと無理をしている相手に、共感する。', o1: '相手が、約束を急に取り消されたと話している。', o2: '相手に大事なことを任された。その気持ちにこたえたい。', o3: '相手が、大きな決断を前に悩んでいる。' },
    view: { a1: '相手の意見に、完全には賛成できない。', a2: '「本当のことは、傷つけると思う？」と聞かれた。', a3: '二人で、隠しごとをしない関係について話している。', b1: '相手の意見を受けとめてから、自分の見方を出す。', b2: '「正直な意見は、失礼だと思う？」と聞かれた。', b3: '「正直だと、冷たくなる」と相手が言った。', c1: '「じゃあ、うそをつくの？」と誤解された。', c2: '「いつも本音で話すべき」と言われた。', o1: '「遠距離の恋愛は、うまくいくと思う？」と聞かれた。', o2: '相手の考えは分かる。でも、まだ納得しきれない。', o3: '「やめたいってこと？」と誤解された。' },
    sorry: { a1: '冗談のつもりの一言で、相手が傷ついた。', a2: '相手の話を、途中でさえぎってしまった。', a3: '相手が、何か言いたそうにしている。', a4: '同じ失敗を、もうくり返したくない。', b1: '傷ついたと言われて、まず謝る。', b2: '「話を聞いてくれなかった」と言われた。', c1: '相手の話も聞かずに、言い返してしまった。', c2: '仲直りのあと、これからのことを話す。', o1: '連絡が遅れて、相手が心配していた。', o2: '予定が変わったのを、直前まで黙っていた。', o3: '電話する約束を、忘れてしまった。' },
    pace: { a1: '付き合い始めたばかり。急ぎたくない。', a2: '相手が、不安な気持ちを打ち明けてくれた。', a3: '並んで歩いている。相手の気持ちを確かめたい。', a4: '「写真を一緒に撮ってもいい？」と聞かれた。', a5: '「家族に会ってほしい」と言われた。今は早いと感じる。', b1: '相手が、返事に迷っている。', c1: '「一緒に住もう」と言われた。気持ちはうれしい。', c2: '相手が、少し緊張していると話してくれた。', o1: '肩を寄せて、静かに座っている。', o2: '「二人の写真を、みんなに見せてもいい？」と聞かれた。', o3: '相手が、触れる前にちゃんと聞いてくれた。' }
  };
  w.DEEP_DATA = { PARTS, LESSONS, NEAR, SCENES };
})(typeof window !== 'undefined' ? window : globalThis);
