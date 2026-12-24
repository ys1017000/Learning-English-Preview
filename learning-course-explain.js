/* 解説（v195-p4）。色の決まりは全ユニット共通（docs/DECISIONS.md 2026-12-23）：
     pat ＝ 型（青）／ key ＝ いちばん大事なポイント（黄色のマーカー）／ rule ＝ どこでも使えるルール（緑）／ warn ＝ まちがえやすい点（赤）
   並び：意味1行 → 型 → ポイント2〜3個 → 🔗 音のつながり（1つずつ手で書く。カタカナは目安）
   ここに無い表現は、教材の note をそのまま出す。 */
(function () {
  'use strict';
  var X = {
    'make-food': {
      mean: '食べ物・飲み物を作る（料理する・コーヒーを淹れる・お弁当を用意する）',
      pat: ['make ＋ 食べ物・飲み物'],
      points: [
        ['key', '料理も飲み物の用意も、ほとんど make でOK（make dinner / make coffee / make a sandwich）'],
        ['rule', '「作る・淹れる・用意する」で迷ったら make'],
        ['warn', 'cook は火を使う料理だけ。コーヒーやサンドイッチに cook は使わない']
      ],
      link: [['make it', 'メイキッ(ト)'], ['made a sandwich', 'メイダ サンウィッチ'], ['make some coffee', 'メイク サム カーフィー（k は軽く）']]
    },
    'make-person': {
      mean: '人に何かを作ってあげる',
      pat: ['make 人 物', 'make 物 for 人'],
      points: [
        ['key', '受け手（だれのため）は、make のすぐ後ろか、for の後ろ。どちらも自然'],
        ['rule', '物が it / this のときは make it for you（make you it とは言わない）'],
        ['warn', 'with は「一緒に作る相手」。make it with you ＝ あなたと一緒に作る']
      ],
      link: [['make you', 'メイキュ'], ['made it for you', 'メイディッ フォユ'], ['make her a drink', 'メイカー ア ドリンク（h が消える）']]
    },
    'buy-for': {
      mean: '人に物を買ってあげる',
      pat: ['buy 人 物', 'buy 物 for 人'],
      points: [
        ['key', '受け手の置き方は make と同じ（buy her a drink / buy a drink for her）'],
        ['rule', '物が it / this のときは buy it for you'],
        ['warn', 'from は「買った店・相手」。I bought it from him ＝ 彼から買った']
      ],
      link: [['buy you', 'バイユ'], ['bought it', 'ボーリッ(ト)（t がラ行っぽくなる）'], ['for me', 'フォミ（for は軽く）']]
    },
    'give-hand': {
      mean: '人を手伝う',
      pat: ['give 人 a hand', 'help 人 with 物事'],
      points: [
        ['key', 'give 人 a hand は「ちょっと手を貸す」軽い言い方'],
        ['rule', '何を手伝うかを言うときは help 人 with 〜（help me with my homework）'],
        ['warn', 'help my homework とは言わない。人を先に：help me with 〜。assist は少しかたい']
      ],
      link: [['give me a hand', 'ギミア ハンド'], ['help you with', 'ヘルピュ ウィズ'], ['gave him a hand', 'ゲイヴィマ ハンド（h が消える）']]
    },
    'send': {
      mean: '人に物・情報を送る',
      pat: ['send 人 物', 'send 物 to 人'],
      points: [
        ['key', 'メッセージ・メール・写真・リンク・ファイルは、全部 send で言える'],
        ['rule', '物が it / this のときは send it to me（send me it とは言わない）'],
        ['warn', '「メッセージする」は text でも言える（I\'ll text you.）']
      ],
      link: [['send me', 'センミ（d が消える）'], ['sent it', 'セニッ(ト)'], ['send you', 'センジュ']]
    },
    'tell': {
      mean: '人に伝える・教える',
      pat: ['tell 人 内容', 'tell 人 what / how 〜', 'let 人 know'],
      points: [
        ['key', 'tell のすぐ後ろには「人」（tell me / tell her）'],
        ['rule', '「分かったら知らせて」は let me know（if 〜 / when 〜）'],
        ['warn', '疑問文の語順にしない：tell me what happened / tell me how you feel（how do you feel にしない）']
      ],
      link: [['tell me', 'テルミ'], ['let me know', 'レミ ノウ'], ['what happened', 'ワッ ハプンド']]
    },
    'say': {
      mean: '言葉を口にする・〜と言う',
      pat: ['say 〜', 'say (that) 主語＋動詞', 'say 〜 to 人'],
      points: [
        ['key', 'say の後ろは「言ったこと」。人をすぐ後ろに置かない（say me とは言わない）'],
        ['rule', '人を入れるなら say 〜 to 人。人を先に言いたいなら tell 人'],
        ['warn', '聞き返しは Could you say that again? が自然']
      ],
      link: [['say that again', 'セイ ザッタゲン'], ['said it', 'セディッ(ト)'], ['she said she', 'シー セッ シー（d は飲みこむ）']]
    },
    'ask': {
      mean: '人に尋ねる・頼む',
      pat: ['ask 人 about 話題', 'ask 人 for 物', 'ask 人 to do'],
      points: [
        ['key', '後ろの語で意味が変わる：about ＝ 〜について聞く／for ＝ 〜をくださいと頼む／to do ＝ 〜してと頼む'],
        ['rule', '人は ask のすぐ後ろ（ask him about 〜）'],
        ['warn', 'Can I ask you 〜? は自分が聞く。Can you ask her 〜? は相手に頼む']
      ],
      link: [['ask him', 'アスキム（h が消える）'], ['asked her', 'アスクター'], ['ask you', 'アスキュ']]
    },
    'show': {
      mean: '人に見せる・やり方を示す',
      pat: ['show 人 物', 'show 物 to 人', 'show 人 how / what / where to do'],
      points: [
        ['key', '「やり方を見せて」は show me how to 〜'],
        ['rule', '物が it / this のときは show it to me'],
        ['warn', '言葉で説明するだけなら tell / explain。show は実際にやって見せる・画面や地図で見せる感じ']
      ],
      link: [['show me', 'ショウミ'], ['how to', 'ハウタ（to は軽く）'], ['showed him', 'ショウディム（h が消える）']]
    },
    'bring': {
      mean: '持ってくる／持っていく',
      pat: ['bring 物（話している場所へ）', 'take 物（ほかの場所へ）'],
      points: [
        ['key', '相手のいる所・今いる所・これから会う場所へ持っていくなら bring。それ以外の所へ持っていくなら take'],
        ['rule', '「傘を持っていって」は Take an umbrella.'],
        ['warn', '日本語の「持っていく」を、いつも bring にしない']
      ],
      link: [['bring it', 'ブリンギッ(ト)'], ['take an umbrella', 'テイカン アンブレラ'], ['brought it', 'ブローリッ(ト)']]
    },
    'pick-up': {
      mean: '人を迎えに行く・車で送って降ろす',
      pat: ['pick 人 up', 'drop 人 off'],
      points: [
        ['key', '迎える ＝ pick 人 up ／ 降ろす（送る）＝ drop 人 off'],
        ['rule', '人が me / you / her などのときは真ん中に置く：pick me up（pick up me とは言わない）'],
        ['warn', '名前なら pick up Ken も pick Ken up もOK']
      ],
      link: [['pick you up', 'ピキュ アップ'], ['pick me up', 'ピッミ アップ'], ['drop you off', 'ドラッピュ オフ']]
    },
    'care': {
      mean: '世話をする・対応する',
      pat: ['take care of 人・物', 'deal with 物事'],
      points: [
        ['key', '人・ペットの世話 ＝ take care of。問題・苦情への対応 ＝ deal with'],
        ['rule', 'take care of は「やっておく」にも使える（I\'ll take care of it. ＝ 私がやっておくね）'],
        ['warn', 'deal の過去形は dealt（デルト）。look after もほぼ同じ意味']
      ],
      link: [['take care of', 'テイケアロヴ'], ['take care of it', 'テイケアロヴィッ(ト)'], ['deal with', 'ディール ウィズ']]
    }
  };
  (typeof window !== 'undefined' ? window : globalThis).LEARNING_COURSE_EXPLAIN = X;
})();
