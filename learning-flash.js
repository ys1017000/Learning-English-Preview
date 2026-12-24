/* 瞬発カード（お試し・ユニット01）：よく使う組み合わせ30個を、短く何度も口に出す。
   段階 1＝かたまり / 2＝短い文 / 3＝場面を見て自分で言う。例文と場面は学習コースの教材をそのまま使う。
   コロケーション21個は、段階2で基本文5つ、段階3で応用文10を順番に使う（learning-course-more.js）。 */
(function (w) {
  'use strict';
  const KEY = 'english_app_flash_v1';
  const SIZE = 6;
  const SECONDS = { 1: 3, 2: 5, 3: 8 };
  const LATER = [7, 14, 30, 60, 180]; // 段階3で言えたあとの間隔（日）。180日のあとは180日ごと。保存済みの復習日は書きかえない
  // かたまり：[英語, 日本語]
  const CHUNKS = {
    'make-food-coffee': ['make some coffee', 'コーヒーを淹れる'],
    'make-food-dinner': ['make dinner', '夕食を作る'],
    'make-person-drink': ['make her a drink', '彼女に飲み物を作る'],
    'make-person-for': ['make this for you', '君のためにこれを作る'],
    'buy-for-ticket': ['buy you a ticket', '君にチケットを買う'],
    'buy-for-drink': ['buy me a drink', '私に飲み物を買う'],
    'give-hand-hand': ['give me a hand', '私に手を貸す'],
    'give-hand-help-with': ['help me with my homework', '私の宿題を手伝う'],
    'send-message': ['send me a message', '私にメッセージを送る'],
    'send-email': ['send him an email', '彼にメールを送る'],
    'send-photo': ['send me a photo', '私に写真を送る'],
    'send-link': ['send you the link', '君にそのリンクを送る'],
    'send-file': ['send her the file', '彼女にそのファイルを送る'],
    'tell-what': ['tell me what happened', '何があったか私に教える'],
    'tell-how': ['tell me how you feel', 'どう感じているか私に教える'],
    'tell-let-know': ['let me know', '私に知らせる'],
    'say-again': ['say that again', 'それをもう一度言う'],
    'ask-for': ['ask you for a favor', '君にお願いをする'],
    'ask-about': ['ask him about his trip', '彼に旅行のことを聞く'],
    'ask-to': ['ask her to wait', '彼女に待つように頼む'],
    'show-how-to': ['show me how to do it', 'やり方を私に見せる'],
    'show-what-to': ['show me what to do', '何をすればいいか私に見せる'],
    'show-where-to': ['show you where to press', 'どこを押すか君に見せる'],
    'bring-document': ['bring the document', 'その書類を持ってくる'],
    'bring-umbrella': ['take an umbrella', '傘を持っていく'],
    'pick-up-person': ['pick you up', '君を（車で）迎えに行く'],
    'pick-up-drop-off': ['drop me off', '私を（車から）降ろす'],
    'care-person': ['take care of your cat', '君の猫の世話をする'],
    'care-deal-with': ['deal with the problem', 'その問題に対応する']
  };

  // 教材の分類（1枚に複数つけてよい）：collocation＝コロケーション / pattern＝文型 / preposition＝前置詞 / nuance＝ニュアンス（語の選び方）
  // 集計と教材づくりのための目じるし。出題の順番・画面・記録には使っていない
  const TAGS = {
    'make-food-coffee': ['collocation'], 'make-food-dinner': ['collocation'],
    'make-person-drink': ['collocation', 'pattern'], 'make-person-for': ['pattern', 'preposition'],
    'buy-for-ticket': ['collocation', 'pattern'], 'buy-for-drink': ['collocation', 'pattern'],
    'give-hand-hand': ['collocation', 'pattern'], 'give-hand-help-with': ['collocation', 'pattern', 'preposition'],
    'send-message': ['collocation', 'pattern'], 'send-email': ['collocation', 'pattern'], 'send-photo': ['collocation', 'pattern'],
    'send-link': ['collocation', 'pattern'], 'send-file': ['collocation', 'pattern'],
    'tell-what': ['pattern'], 'tell-how': ['pattern'], 'tell-let-know': ['collocation', 'pattern'],
    'say-again': ['collocation'], 'ask-for': ['collocation', 'pattern', 'preposition'], 'ask-about': ['pattern', 'preposition'], 'ask-to': ['pattern'],
    'show-how-to': ['pattern'], 'show-what-to': ['pattern'], 'show-where-to': ['pattern'],
    'bring-document': ['collocation', 'nuance'], 'bring-umbrella': ['collocation', 'nuance'],
    'pick-up-person': ['collocation', 'pattern'], 'pick-up-drop-off': ['collocation', 'pattern'],
    'care-person': ['collocation', 'preposition'], 'care-deal-with': ['collocation', 'preposition']
  };

  function cards(D) {
    const perTarget = {};
    return (D.coreGroups || []).filter(g => CHUNKS[g.id]).map((g, i) => {
      const t = D.byId(g.target);
      perTarget[g.target] = (perTarget[g.target] || 0) + 1;
      return {
        id: g.id, target: g.target, pattern: g.en, order: perTarget[g.target] * 100 + i,
        chunk: CHUNKS[g.id], tags: TAGS[g.id] || [], sentences: (g.basic || g.slots).map(s => t.examples[s]).filter(Boolean),   // 段階2：基本文
        applied: (g.applied || g.slots).map(s => t.examples[s]).filter(Boolean)     // 段階3：応用文（まだ分けていない組み合わせは同じ文）
      };
    });
  }
  function empty() { return { v: 1, cards: {} }; }
  function load() {
    try {
      const s = JSON.parse(localStorage.getItem(KEY));
      if (!s || s.v !== 1 || !s.cards || typeof s.cards !== 'object') return empty();
      // v195-p6〜p8 の記録（間隔の番号 s）を、この版の形（step）に直す。ほかの練習の記録も消さない
      Object.keys(s.cards).forEach(id => { const r = s.cards[id]; if (r.step === undefined) { r.step = r.lv >= 3 ? Math.max(0, (r.s || 1) - 1) : 0; delete r.s; } });
      delete s.sv;
      return s;
    } catch (e) { return empty(); }
  }
  function save(s) { try { localStorage.setItem(KEY, JSON.stringify(s)); return true; } catch (e) { return false; } }
  const isWeak = r => !!r && r.weak === true;

  // 期限の来たもの → まだ見ていないもの（表現が偏らない順） → 次に近いもの
  function pickRound(list, state, today, weakOnly) {
    const rec = c => state.cards[c.id];
    if (weakOnly) return list.filter(c => isWeak(rec(c))).slice(0, SIZE);
    const byDue = (a, b) => rec(a).due - rec(b).due || a.order - b.order;
    const due = list.filter(c => rec(c) && rec(c).due <= today).sort(byDue);
    const fresh = list.filter(c => !rec(c)).sort((a, b) => a.order - b.order);
    const rest = list.filter(c => rec(c) && rec(c).due > today).sort(byDue);
    return due.concat(fresh, rest).slice(0, SIZE);
  }
  // その回の1回目の答えだけで段階を動かす。期限前にやり直して言えても、段階は先に進めない。
  function answer(state, id, ok, today) {
    const old = state.cards[id];
    const r = old ? Object.assign({}, old) : { lv: 1, step: 0, due: today, n: 0, weak: false };
    r.n = (r.n || 0) + 1;
    if (!ok) { r.lv = Math.max(1, r.lv - 1); r.step = 0; r.due = today; r.weak = true; }
    else {
      r.weak = false;
      if (!old || old.due <= today) {
        if (r.lv < 3) { r.lv += 1; r.due = today + (r.lv === 2 ? 1 : 3); }
        else { r.due = today + LATER[Math.min(r.step, LATER.length - 1)]; r.step += 1; }
      }
    }
    state.cards[id] = r;
    return r;
  }
  function summary(list, state, today) {
    const rows = list.map(c => state.cards[c.id]).filter(Boolean);
    return {
      total: list.length, started: rows.length,
      sentence: rows.filter(r => r.lv >= 2).length,
      own: rows.filter(r => r.lv >= 3).length,
      due: rows.filter(r => r.due <= today).length,
      weak: rows.filter(isWeak).length
    };
  }
  // 出す問題を作る（文は、その組み合わせの3文を順番に使う）
  function question(card, lv, n) {
    if (lv === 1) return { lv, ja: card.chunk[1], en: card.chunk[0], scene: '' };
    const pool = lv === 3 && card.applied && card.applied.length ? card.applied : card.sentences, q = pool[(n || 0) % pool.length];
    return { lv, ja: q.ja, en: q.en, scene: q.scene || '', id: q.id };
  }
  w.LEARNING_FLASH = { KEY, SIZE, SECONDS, CHUNKS, TAGS, cards, empty, load, save, pickRound, answer, summary, question };
})(typeof window !== 'undefined' ? window : globalThis);
