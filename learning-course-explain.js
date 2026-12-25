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
        ['warn', 'cook は「加熱して料理する」のが基本。コーヒーを淹れる・サンドイッチを作る、と言うときは make がふつう']
      ],
      link: [['make it', 'メイキッ(ト)'], ['made a sandwich', 'メイダ サンウィッチ'], ['make some coffee', 'メイク サム カーフィー（k は軽く）']]
    },
    'make-person': {
      mean: '人に何かを作ってあげる',
      pat: ['make 人 物', 'make 物 for 人'],
      points: [
        ['key', '受け手（だれのため）は、make のすぐ後ろか、for の後ろ。どちらも自然'],
        ['rule', '物が it のときは make it for you の順にする（this なら I made you this. も自然）'],
        ['warn', 'with は「一緒に作る相手」。make it with you ＝ あなたと一緒に作る']
      ],
      link: [['make you', 'メイキュ'], ['made it for you', 'メイディッ フォユ'], ['make her a drink', 'メイカラ ドリンク（her の h が弱くなることが多い）']]
    },
    'buy-for': {
      mean: '人に物を買ってあげる',
      pat: ['buy 人 物', 'buy 物 for 人'],
      points: [
        ['key', '受け手の置き方は make と同じ（buy her a drink / buy a drink for her）'],
        ['rule', '物が it のときは buy it for you の順にする（this なら I bought you this. も自然）'],
        ['warn', 'from は「買った店・相手」。I bought it from him ＝ 彼から買った']
      ],
      link: [['buy you', 'バイユ'], ['bought it', 'ボーリッ(ト)（アメリカなどでは t がラ行に近くなる）'], ['for me', 'フォミ（for は軽く）']]
    },
    'give-hand': {
      mean: '人を手伝う',
      pat: ['give 人 a hand', 'help 人 with 物事'],
      points: [
        ['key', 'give 人 a hand は「ちょっと手を貸す」軽い言い方'],
        ['rule', '何を手伝うかを言うときは help 人 with 〜（help me with my homework）'],
        ['warn', 'help my homework とは言わない。人を先に：help me with 〜。give him a hand は、場面によって「彼に拍手を」の意味にもなる']
      ],
      link: [['give me a hand', 'ギミア ハンド'], ['help you with', 'ヘルピュ ウィズ'], ['gave him a hand', 'ゲイヴィマ ハンド（h が弱くなって、落ちることが多い）']]
    },
    'send': {
      mean: '人に物・情報を送る',
      pat: ['send 人 物', 'send 物 to 人'],
      points: [
        ['key', 'メッセージ・メール・写真・リンク・ファイルは、全部 send で言える'],
        ['rule', '物が it のときは send it to me を基本にする（send me it は、地域によっては使われる）'],
        ['warn', '「メッセージする」は text でも言える（I\'ll text you.）']
      ],
      link: [['send me', 'センミ（d が弱くなることが多い）'], ['sent it', 'セニッ(ト)'], ['send you', 'センジュ']]
    },
    'tell': {
      mean: '人に伝える・教える',
      pat: ['tell 人 内容', 'tell 人 what / how 〜', 'let 人 know'],
      points: [
        ['key', '「人に伝える」ときは、tell のすぐ後ろに「人」（tell me / tell her）。tell the truth / tell a story のように、決まった語がすぐ後ろに来る言い方もある'],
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
      link: [['say that again', 'セイ ザラゲン（アメリカなどでは t がラ行に近くなる）'], ['said it', 'セディッ(ト)'], ['she said she', 'シー セッ シー（d は、はじかないことが多い）']]
    },
    'ask': {
      mean: '人に尋ねる・頼む',
      pat: ['ask 人 about 話題', 'ask 人 for 物', 'ask 人 to do'],
      points: [
        ['key', '後ろの語で意味が変わる：about ＝ 〜について聞く／for ＝ 〜をくださいと頼む／to do ＝ 〜してと頼む'],
        ['rule', '人を言うときは、ask のすぐ後ろ（ask him about 〜）。ask a question / ask for help のように、人を言わない形もある'],
        ['warn', 'Can I ask you 〜? は自分が聞く。Can you ask her 〜? は相手に頼む']
      ],
      link: [['ask him', 'アスキム（h が弱くなって、落ちることが多い）'], ['asked her', 'アスクター'], ['ask you', 'アスキュ']]
    },
    'show': {
      mean: '人に見せる・やり方を示す',
      pat: ['show 人 物', 'show 物 to 人', 'show 人 how / what / where to do'],
      points: [
        ['key', '「やり方を見せて」は show me how to 〜'],
        ['rule', '物が it のときは show it to me を基本にする'],
        ['warn', 'show は、実際にやって見せる・画面や地図で見せる感じ。言葉だけなら tell / explain が合うが、「教えて」と頼むときは、どちらも自然なことが多い']
      ],
      link: [['show me', 'ショウミ'], ['how to', 'ハウタ（to は軽く）'], ['showed him', 'ショウディム（h が弱くなって、落ちることが多い）']]
    },
    'bring': {
      mean: '持ってくる／持っていく',
      pat: ['bring 物（話している場所へ）', 'take 物（ほかの場所へ）'],
      points: [
        ['key', '相手のいる所・今いる所・これから会う場所へ持っていくなら bring。それ以外の所へ持っていくなら take'],
        ['rule', '「傘を持っていって」は Take an umbrella.'],
        ['warn', '日本語が「持っていく」でも、相手の所へなら bring（I\'ll bring it to your place.）。見方や地域によって、bring と take のどちらも使われる場面もある']
      ],
      link: [['bring it', 'ブリンイッ(ト)（ng のあとに、強いグを足さない）'], ['take an umbrella', 'テイカナンブレラ'], ['brought it', 'ブローリッ(ト)']]
    },
    'pick-up': {
      mean: '人を迎えに行く（pick 人 up）。反対の「人を送って、降ろす」は drop 人 off',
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
        ['key', '人・ペットの世話は take care of。問題への対応は、deal with も take care of も使える'],
        ['rule', 'take care of は「やっておく」にも使える（I\'ll take care of it. ＝ 私がやっておくね）'],
        ['warn', 'deal with は「世話をする」の意味では使わない。過去形は dealt（デルト）。世話の意味なら look after も自然']
      ],
      link: [['take care of', 'テイケアラ(ヴ)'], ['take care of it', 'テイケアラヴィッ(ト)'], ['deal with', 'ディール ウィズ']]
    }
  };
  (typeof window !== 'undefined' ? window : globalThis).LEARNING_COURSE_EXPLAIN = X;
})();
