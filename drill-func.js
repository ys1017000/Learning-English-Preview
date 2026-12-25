/* 入れかえ練習の教材（新設計 v0.28）。1つの組＝同じ場面で使える、意味の近い型3つ × 入れかえる部品6つ。書き方は docs/DRILL-KIT.md
   frames：[型, 英文の作り方, 和訳の作り方, だれに・どんなとき]。英文は {} に部品、{ing} に -ing の形が入る。和訳は {0} {1} … に部品の訳が入る
   pieces：[部品, -ing の形（使わないときは ''）, 訳…]
   決まり：3つの型は、うしろが同じ部品でも言えること。意味がちがう言い方を、並べて選ばせない */
(function (w) {
  'use strict';
  w.DRILL_DATA = [
    { id: 'invite', name: 'さそう', diff: 'さそう気持ちは同じ。ていねいさと、軽さがちがう。',
      frames: [['Do you want to 〜?', 'Do you want to {}?', '{0}？', '友だちや親しい人に。いちばんふつう'], ['Would you like to 〜?', 'Would you like to {}?', '{1}？', 'ていねいに。初対面や目上の人にも'], ['Do you feel like 〜ing?', 'Do you feel like {ing}?', '{2}気分？', '相手の気分を聞く。断りやすい']],
      pieces: [['grab a coffee', 'grabbing a coffee', 'コーヒーでも飲まない', 'コーヒーでも飲みませんか', 'コーヒーでも飲みたい'], ['go for a walk', 'going for a walk', '散歩しない', '散歩しませんか', '散歩したい'], ['watch a movie', 'watching a movie', '映画でも見ない', '映画でも見ませんか', '映画でも見たい'], ['take a break', 'taking a break', 'ひと休みしない', 'ひと休みしませんか', 'ひと休みしたい'], ['eat out tonight', 'eating out tonight', '今夜、外で食べない', '今夜、外で食べませんか', '今夜、外で食べたい'], ['order pizza', 'ordering pizza', 'ピザを頼まない', 'ピザを頼みませんか', 'ピザを頼みたい']] },
    { id: 'favor', name: 'お願いする', diff: '頼むことは同じ。Could you は少していねい、Would you mind は手間をかけるときに。ていねいさは、声の調子でも変わる。',
      frames: [['Can you 〜?', 'Can you {}?', '{0}くれる？', '家族や友だちに、気軽に'], ['Could you 〜?', 'Could you {}?', '{0}もらえますか？', 'お店や仕事でも使える'], ['Would you mind 〜ing?', 'Would you mind {ing}?', '{0}いただけますか？', '手間をかけるとき。「いいよ」の返事は Not at all.']],
      pieces: [['open the window', 'opening the window', '窓を開けて'], ['say that again', 'saying that again', 'もう一回言って'], ['help me with this', 'helping me with this', 'これを手伝って'], ['wait a minute', 'waiting a minute', '少し待って'], ['turn it down a little', 'turning it down a little', '少し音を下げて'], ['take a picture of us', 'taking a picture of us', '私たちの写真を撮って']] },
    { id: 'may', name: '〜してもいい？', diff: '許可をもらうことは同じ。どれも自然。Is it okay if は、相手の都合を気にする感じが少し出る。',
      frames: [['Can I 〜?', 'Can I {}?', '{0}いい？', 'ふだんの会話で。お店でも使える'], ['Could I 〜?', 'Could I {}?', '{0}いいですか？', 'ていねいに'], ['Is it okay if I 〜?', 'Is it okay if I {}?', '{0}大丈夫？', '相手の都合を気にして']],
      pieces: [['sit here', '', 'ここに座っても'], ['call you later', '', 'あとで電話しても'], ['use your charger', '', '充電器を借りても'], ['join you', '', '一緒に行っても'], ['try some', '', '少し味見しても'], ['leave a little early', '', '少し早く帰っても']] },
    { id: 'want', name: '〜したい', diff: 'したい気持ちは同じ。まっすぐ言うか、ひかえめに言うか、気分で言うか。',
      frames: [['I want to 〜.', 'I want to {}.', '{0}。', 'まっすぐに言う'], ["I'd like to 〜.", "I'd like to {}.", '{0}です。', '少していねいに。お店でも使える'], ['I feel like 〜ing.', 'I feel like {ing}.', 'なんか、{0}気分。', '今の気分。軽く']],
      pieces: [['stay home today', 'staying home today', '今日は家にいたい'], ['eat something sweet', 'eating something sweet', '甘いものを食べたい'], ['go somewhere warm', 'going somewhere warm', '暖かい所に行きたい'], ['try that place', 'trying that place', 'あの店に行ってみたい'], ['take a nap', 'taking a nap', '昼寝したい'], ['get some fresh air', 'getting some fresh air', '外の空気を吸いたい']] },
    { id: 'noneed', name: '〜しなくていいよ', diff: 'ほとんど同じ意味。have to と need to は、どちらを使っても大丈夫。',
      frames: [["You don't have to 〜.", "You don't have to {}.", '{0}いいよ。', 'いちばんふつう'], ["You don't need to 〜.", "You don't need to {}.", '{0}大丈夫だよ。', 'ほぼ同じ。「必要ない」が少し前に出る'], ["There's no need to 〜.", "There's no need to {}.", '{1}必要はないよ。', '少しかたい。落ち着いて伝える']],
      pieces: [['rush', '', '急がなくて', '急ぐ'], ['bring anything', '', '何も持ってこなくて', '何か持ってくる'], ['worry about it', '', 'それは心配しなくて', 'それを心配する'], ['do it today', '', '今日やらなくて', '今日やる'], ['explain', '', '説明しなくて', '説明する'], ['apologize', '', '謝らなくて', '謝る']] },
    { id: 'plan', name: '予定を話す', diff: 'これからの話なのは同じ。どのくらい決まっているかの目安がちがう。',
      frames: [["I'm going to 〜.", "I'm going to {}.", '{0}つもり。', 'もう決めている'], ["I'm planning to 〜.", "I'm planning to {}.", '{0}予定。', '準備や計画がある'], ['I might 〜.', 'I might {}.', '{0}かも。', 'まだ決めていない']],
      pieces: [['stay home this weekend', '', '今週末は家にいる'], ['visit my parents', '', '実家に行く'], ['see a friend tomorrow', '', '明日、友だちに会う'], ['take Monday off', '', '月曜は休みを取る'], ['get a haircut', '', '髪を切る'], ['try a new recipe', '', '新しい料理を作ってみる']] },
    { id: 'state', name: '相手の様子を言う', diff: '相手の様子なのは同じ。何から、そう思ったかがちがう。',
      frames: [['You look 〜.', 'You look {}.', '{0}だね。', '顔や姿を見て'], ['You seem 〜.', 'You seem {}.', '{1}みたいだね。', '話し方や返事など、全体の感じから'], ['You must be 〜.', 'You must be {}.', 'きっと、{1}よね。', '話を聞いて、想像して']],
      pieces: [['tired', '', '疲れてそう', '疲れてる'], ['busy', '', '忙しそう', '忙しい'], ['hungry', '', 'お腹がすいてそう', 'お腹がすいてる'], ['happy', '', 'うれしそう', 'うれしい'], ['nervous', '', '緊張してそう', '緊張してる'], ['bored', '', '退屈してそう', '退屈してる']] },
    { id: 'think', name: '思ったことを言う', diff: '自分の考えなのは同じ。I guess は「たぶん」の推測、I feel like は自分の印象。重なる所も多く、どれでもだいたい通じる。',
      frames: [['I think 〜.', 'I think {}.', '{0}と思う。', 'ふつうに意見を言う'], ['I guess 〜.', 'I guess {}.', 'たぶん、{0}かな。', '自信は少なめ'], ['I feel like 〜.', 'I feel like {}.', '{0}気がする。', 'なんとなく感じる']],
      pieces: [["it's going to rain", '', '雨が降る'], ["it's too early", '', 'まだ早い'], ["he's right", '', '彼が正しい'], ['we need more time', '', 'もっと時間がいる'], ['this one is better', '', 'こっちのほうがいい'], ['she likes it', '', '彼女は気に入ってる']] },
    { id: 'why', name: '「それは分かる」と言う', diff: '理由が分かるのは同じ。言葉の軽さがちがう。「分かる」は、賛成とはかぎらない。upset は、怒り・悲しみ・動揺のどれにも使う。',
      frames: [['I can see why 〜.', 'I can see why {}.', '{0}のも、わかる気がする。', '話や様子から「なるほど」と思って'], ['I get why 〜.', 'I get why {}.', '{0}の、分かるよ。', 'くだけた言い方'], ['I understand why 〜.', 'I understand why {}.', '{0}理由は、理解できるよ。', '落ち着いた言い方']],
      pieces: [["you're tired", '', '疲れてる'], ['you like it', '', 'それを気に入ってる'], ["you're upset", '', 'いやな気持ちになった'], ['she said no', '', '彼女が断った'], ['he moved here', '', '彼がここに引っ越した'], ['you want to change jobs', '', '仕事を変えたい']] }
  ];
})(typeof window !== 'undefined' ? window : globalThis);
