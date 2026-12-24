/* AI会話の模擬の相手（設計 C-33）。**通信しない・記録しない。** 決まった台本と、よくある誤りの表だけで動く。
   本物のAIとはちがい、書いてある誤りしか見つけられない。画面と流れを確かめるためのもの */
(function (w) {
  'use strict';
  const MODES = {
    daily: ['日常会話', '最近のことを気軽に話す'], scene: ['場面の会話', '店・駅・家などの場面'], opinion: ['意見・価値観', '考えと理由を話す'], unit: ['ユニット01の表現', '習った表現を使いやすい話題']
  };
  // 相手のことば：[英文, 和訳, ヒント]
  const TALKS = {
    daily: { title: '週末のこと', turns: [["Hi! How was your weekend?", "こんにちは！週末はどうだった？", "I went to … / I stayed home and …"], ["Oh, nice. What was the best part?", "いいね。いちばん良かったのは？", "The best part was …"], ["Who did you go with?", "だれと行ったの？", "I went with … / I was alone, but …"], ["Would you like to do it again?", "またしたい？", "Yes, because … / Maybe, but …"], ["Sounds good. What are you doing next weekend?", "いいね。次の週末は何をするの？", "I'm going to …"]] },
    scene: { title: '友人の家に行く前の電話', turns: [["Hey! Are you still coming tonight?", "やあ！今夜、来られそう？", "Yes, I'll be there at …"], ["Great. Could you bring something to drink?", "よかった。飲み物を持ってきてくれる？", "Sure. I'll bring …"], ["Thanks! Do you know how to get here?", "ありがとう！ここまでの来かたは分かる？", "Could you send me …? / Can you tell me how to …?"], ["Okay, I'll send you the map. What time will you get to the station?", "分かった、地図を送るね。駅には何時に着く？", "I'll get there around …"], ["Perfect. Let me know when you get there!", "ばっちり。着いたら知らせてね！", "I'll let you know when …"]] },
    opinion: { title: '仕事と自分の時間', turns: [["Which is more important to you, work or free time?", "仕事と自分の時間、どちらが大切？", "I think … because …"], ["Interesting. Why do you feel that way?", "なるほど。どうしてそう感じるの？", "Because … / For me, …"], ["Have you always thought so?", "前からそう思っていた？", "No, I used to think … / Yes, since …"], ["What would you do if you had one free day a week?", "週に1日、自由な日が増えたら何をする？", "If I had more time, I would …"], ["I see your point. Is there anything you want to change now?", "言いたいことは分かるよ。いま変えたいことはある？", "I want to … / I'm trying to …"]] },
    unit: { title: '友人を手伝う', turns: [["Hi. I'm moving next week and there's so much to do.", "来週引っ越しで、することが山ほどあるんだ。", "Can I give you a hand? / Do you need …?"], ["Really? That would help a lot. What can you do?", "本当？すごく助かる。何をしてもらえる？", "I can … for you. / I'll take care of …"], ["Thank you. When can you come?", "ありがとう。いつ来られる？", "I can come … / Let me know when …"], ["Okay. How will you get here?", "分かった。どうやって来るの？", "Could you pick me up at …?"], ["No problem. Is there anything I should tell you before then?", "いいよ。それまでに伝えておくことはある？", "Please send me … / Tell me what to bring."]] }
  };
  // よくある誤り：[見つける形, 直し方, 理由, 種類, 確かさ, 教材の番号]
  const RULES = [
    [/\bexplain me\b/i, () => 'explain it to me', 'explain は、相手を to で足します。tell me ならそのまま言えます。', 'error', .95, 'tell'],
    [/\b(speak|talk|say it)( english)? (more )?natural\b/i, m => m[0].replace(/natural$/i, 'naturally'), '動詞（speak など）を説明するので、副詞の naturally にします。', 'error', .95, null],
    [/\bdiscuss about\b/i, () => 'discuss', 'discuss は「〜について話し合う」までを含むので、about は要りません。', 'error', .95, null],
    [/\b(sent|send) to (me|him|her|them|you) (a|an|the) (\w+)/i, m => `${m[1]} ${m[2]} ${m[3]} ${m[4]}`, 'send のあとは「人＋物」の順です。send a photo to him の形もあります。', 'error', .9, 'send'],
    [/\bbuy (a|an|the|some) (\w+) to (me|him|her|them|you|my \w+)/i, m => `buy ${m[1]} ${m[2]} for ${m[3]}`, 'だれのために買うかは for で表します。', 'error', .9, 'buy-for'],
    [/\bi am agree\b|\bi'm agree\b/i, () => 'I agree', 'agree は動詞なので、am は要りません。', 'error', .95, null],
    [/\bi go (.*)\b(yesterday|last (week|night|weekend))\b/i, m => m[0].replace(/\bgo\b/i, 'went'), '過ぎたことなので、過去の形にします。', 'error', .9, null],
    [/\bpick up (me|you|him|her|them)\b/i, m => `pick ${m[1]} up`, 'me や you などは、pick と up の間に入れます。', 'error', .95, 'pick-up'],
    [/\bi want you to help me\b/i, () => 'Could you give me a hand', '頼むときは Could you 〜? のほうが、相手が断りやすい言い方です。いまの文も正しい文です。', 'suggest', .8, 'give-hand'],
    [/\bvery fun\b/i, () => 'a lot of fun', '会話では very fun も聞きますが、a lot of fun のほうが広く使われます。', 'suggest', .7, null]
  ];
  const words = t => String(t).trim().split(/\s+/).filter(Boolean), ID = () => 'm' + Math.random().toString(36).slice(2, 10);
  // 相手の番。短すぎるときは広げてもらい、分からないときは聞き返す。同じ話題の次の質問へ
  function reply(mode, n, said) {
    const T = TALKS[mode].turns;
    if (said === undefined) return { en: T[0][0], ja: T[0][1], hint: T[0][2], next: 1 };
    if (!/[a-z]{2}/i.test(said)) return { en: "Sorry, I didn't catch that. Could you say it again?", ja: 'ごめん、聞き取れなかった。もう一度言ってくれる？', hint: T[Math.max(0, n - 1)][2], next: n };
    if (words(said).length < 3 && !/^(yes|no|sure|okay|ok)\b/i.test(said.trim())) return { en: 'Can you tell me a little more?', ja: 'もう少しくわしく教えてくれる？', hint: T[Math.max(0, n - 1)][2], next: n };
    if (n >= T.length) return { en: "It was nice talking with you. Let's talk again soon!", ja: '話せてよかった。またすぐ話そうね！', hint: '', next: n, end: true };
    return { en: T[n][0], ja: T[n][1], hint: T[n][2], next: n + 1 };
  }
  // 添削（模擬）。形は本物と同じにして、learning-ai-core.js の確認を通す
  function evaluate(said) {
    const points = [], ok = /[a-z]{2}/i.test(said);
    RULES.forEach(([re, better, why, kind, sure, target]) => { const m = said.match(re); if (m && points.length < 3) points.push({ kind, quote: m[0], better: better(m), why, target, sure }); });
    const err = points.some(p => p.kind === 'error'), short = words(said).length < 3;
    return { v: 1, id: ID(), states: { intent: ok ? 'ok' : 'na', accuracy: !ok ? 'na' : err ? 'part' : 'ok', natural: !ok || short ? 'na' : points.length ? 'part' : 'ok', choice: ok ? 'ok' : 'na', combine: words(said).length >= 8 ? 'ok' : 'na' }, points, sample: '' };
  }
  // 個人別の教材（模擬）：1つはわざと不合格の例。確認の流れを見るため
  const MATERIAL = {
    send: { en: 'I sent my brother the address this morning.', ja: '今朝、弟に住所を送ったよ。', scene: '「弟さん、場所分かるかな？」と聞かれた。', why: 'send のあとに「だれに」「何を」の順で置く。', target: 'send' },
    tell: { en: 'Can you explain it to me one more time?', ja: 'もう一度、説明してくれる？', scene: '使い方を聞いたけれど、まだ分からない。', why: 'explain は、相手を to で足す。', target: 'tell' },
    'pick-up': { en: 'Could you pick them up after work?', ja: '仕事のあと、彼らを迎えに行ってくれる？', scene: '友人たちが駅に着くが、自分は行けない。', why: 'them は pick と up の間に入れる。', target: 'pick-up' },
    'buy-for': { en: 'I want to buy something nice for her.', ja: '彼女に何かいいものを買いたい。', scene: '友人の誕生日が近い。', why: '受け取る人は for で表す。', target: 'buy-for' },
    other: { en: 'He explained it more clearly this time.', ja: '彼は今回、前よりはっきり説明してくれた。', scene: '同じ話を二度聞いたあとで。', why: '動詞 explain を説明するので、clear ではなく clearly。', target: 'adverb' },
    bad: { en: 'I am happy.', ja: 'うれしい。', scene: '', why: '自然だから。', target: 'adverb' }
  };
  const material = keys => keys.map(k => MATERIAL[k] || MATERIAL.other).filter((x, i, a) => a.indexOf(x) === i).concat(MATERIAL.bad);
  const FAIL = { offline: 'インターネットにつながっていません。会話はここで止め、受け取った分は残してあります。', auth: '本人の確認の期限が切れました。もう一度確認すると続けられます。', budget: '今月のAIの上限に近づいたので、AIだけ止めました。ほかの学習は、いつもどおり使えます。', timeout: '返事に時間がかかりすぎています。もう一度試すか、ここで終わりにできます。', shape: '添削の答えの形がおかしかったので、使いませんでした。この文は「評価なし」にします。' };
  w.LEARNING_AI_MOCK = { MODES, TALKS, RULES, reply, evaluate, material, FAIL };
})(typeof window !== 'undefined' ? window : globalThis);
