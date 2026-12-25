/* 瞬発カード（お試し・ユニット01）：よく使う組み合わせ30個を、短く何度も口に出す。
   段階 1＝かたまり / 2＝短い文 / 3＝場面を見て自分で言う。例文と場面は学習コースの教材をそのまま使う。
   コロケーション21個は、段階2で基本文5つ、段階3で応用文10を順番に使う（learning-course-more.js）。 */
(function (w) {
  'use strict';
  const KEY = 'english_app_flash_v1';
  const SIZE = 6;
  const SECONDS = { 1: 3, 2: 5, 3: 7 };   // かたまり3・基本文5・応用文7秒（C-01）。学習の結果を見て後から調整する
  // かたまり：[英語, 日本語]。ここにあるのはユニット01の分だけ。後のユニットは、教材のファイルの card に書く（learning-course-kit.js）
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

  const chunkOf = g => CHUNKS[g.id] || g.chunk, tagsOf = g => TAGS[g.id] || g.tags || [];
  // unit を言わないときは、準備のできたユニット全部（前のユニットから順）。試作のユニットは混ぜない
  function cards(D, unit) {
    const ids = !D.units ? null : (unit ? [D.unit(unit)] : D.readyUnits ? D.readyUnits() : D.units.slice(0, 1)).flatMap(u => u.targets.map(t => t.id));
    const perTarget = {};
    return (D.coreGroups || []).filter(g => chunkOf(g) && (!ids || ids.includes(g.target))).map((g, i) => {
      const t = D.byId(g.target);
      perTarget[g.target] = (perTarget[g.target] || 0) + 1;
      return {
        id: g.id, target: g.target, pattern: g.en, order: perTarget[g.target] * 100 + i,
        chunk: chunkOf(g), tags: tagsOf(g), sentences: (g.basic || g.slots).map(s => t.examples[s]).filter(Boolean),   // 段階2：基本文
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
      Object.keys(s.cards).forEach(id => { const r = s.cards[id]; if (r.ok !== undefined && !Array.isArray(r.ok)) delete r.ok; });
      return s;
    } catch (e) { return empty(); }
  }
  function save(s) { try { localStorage.setItem(KEY, JSON.stringify(s)); return true; } catch (e) { return false; } }
  const isWeak = r => !!r && r.weak === true;

  /* 1枚の記録（v197-p7。前からある欄 lv・step・due・n・weak はそのまま使う）
     ok＝最初に自力で言えた文（c＝かたまり / b番号＝基本文 / a番号＝応用文）　iv＝いまの間隔の番号　back＝失敗する前の間隔
     wk＝苦手になってから言えた [日, 文]　first＝始めた日　st＝30日の間隔で言えた日（定着）　sg＝この版が最後に書いた復習日 */
  const GAPS = [1, 3, 7, 14, 30, 60, 180], STABLE = 4;
  const isArr = Array.isArray, uniq = a => Array.from(new Set(a));
  const slotKey = (lv, q) => lv === 1 ? 'c' : (lv === 2 ? 'b' : 'a') + q.slot;
  const pools = card => ({ 1: ['c'], 2: card.sentences.map(q => 'b' + q.slot), 3: (card.applied || card.sentences).map(q => 'a' + q.slot) });
  // 進級：1/1・4/5・8/10（文の数がちがうカードも、8割以上）
  const need = n => Math.ceil(n * .8 - 1e-9);
  const okOf = r => r && isArr(r.ok) ? r.ok : [];
  const got = (card, r, lv) => { const o = okOf(r); return pools(card)[lv].filter(k => o.includes(k)).length; };
  // 前の版の記録：すでに進んでいる段階は、そのまま認める
  const passed = (card, r, lv) => !!r && (r.lv > lv || got(card, r, lv) >= need(pools(card)[lv].length));
  const complete = (card, r) => !!r && r.lv >= 3 && passed(card, r, 3);
  // いまの間隔。前の版（本番を含む）が書いた記録なら、段階と回数から求める
  function gapOf(r) {
    if (Number.isInteger(r.iv) && r.sg === r.due) return r.iv;
    return r.lv >= 3 ? Math.min((r.step || 0) + 1, GAPS.length - 1) : r.lv === 2 ? 0 : -1;
  }
  // 1回の始めに出すカード：期限の来たもの → 進めている途中のもの → 新しいもの（newLeft 枚まで） → 次に近いもの
  // 新しいものが無いときは、習ったものだけでそろえる
  function pickRound(list, state, today, weakOnly, newLeft) {
    const rec = c => state.cards[c.id];
    if (weakOnly) return list.filter(c => isWeak(rec(c))).sort((a, b) => rec(a).due - rec(b).due || a.order - b.order).slice(0, SIZE);
    const byDue = (a, b) => rec(a).due - rec(b).due || a.order - b.order, max = newLeft === undefined ? SIZE : Math.max(0, newLeft);
    const due = list.filter(c => rec(c) && rec(c).due <= today).sort(byDue);
    const fresh = list.filter(c => !rec(c)).sort((a, b) => a.order - b.order).slice(0, max);
    const later = list.filter(c => rec(c) && rec(c).due > today), going = later.filter(c => !complete(c, rec(c))).sort((a, b) => (rec(a).at || 0) - (rec(b).at || 0) || byDue(a, b));
    const rest = later.filter(c => complete(c, rec(c))).sort(byDue);
    // 復習がたくさんあっても、新しいものを1〜2枚は混ぜる（その日に出してよい数のうち）
    const keep = Math.min(fresh.length, 2), head = due.slice(0, SIZE - keep);
    return uniq(head.concat(fresh.slice(0, SIZE - head.length), due.slice(SIZE - keep), going, rest)).slice(0, SIZE);
  }
  // 今日はじめたカードの数
  const startedOn = (state, day) => Object.values(state.cards).filter(r => r && r.first === day).length;
  // その回の1回目の答えだけで記録する。key＝どの文か
  function answer(state, id, ok, today, key, card) {
    const old = state.cards[id], r = old ? Object.assign({}, old) : { lv: 1, step: 0, due: today, n: 0, weak: false, first: today };
    const due = !old || old.due <= today, iv = old ? gapOf(old) : -1;
    r.n = (r.n || 0) + 1; r.at = today; r.ok = okOf(r).slice();
    if (!ok) {
      // 翌日にもう一度。言えたら、失敗する前の間隔に戻す。進んだ段階は下げない（進級と定着は別）
      if (r.back === undefined) r.back = Math.max(iv, 0);
      r.iv = iv; r.due = today + 1; r.weak = true; r.wk = []; if (r.st) { r.was = r.was || r.st; delete r.st; }
    } else {
      if (key && !r.ok.includes(key)) r.ok.push(key);
      if (r.weak) {   // 苦手の解除：ちがう回に2回、うち1回は別の日
        const wk = (isArr(r.wk) ? r.wk : []).concat([[today, key || '']]);
        if (wk.length >= 2 && wk.some(x => x[0] !== wk[0][0])) { r.weak = false; delete r.wk; } else r.wk = wk.slice(-3);
      }
      if (due) {
        let k; if (r.back !== undefined) { k = r.back; delete r.back; } else { if (iv === STABLE && !r.st) r.st = today; k = Math.min(iv + 1, GAPS.length - 1); }
        r.iv = k; r.due = today + GAPS[k];
      } else r.iv = iv;   // 期限の前にできても、復習日は動かさない
      if (card) while (r.lv < 3 && got(card, r, r.lv) >= need(pools(card)[r.lv].length)) r.lv++;
    }
    r.step = r.lv >= 3 ? Math.max(0, r.iv - 1) : 0;   // 前の版でも読めるように
    r.sg = r.due; state.cards[id] = r; return r;
  }
  function summary(list, state, today) {
    const rows = list.map(c => state.cards[c.id]).filter(Boolean), at = lv => list.filter(c => passed(c, state.cards[c.id], lv)).length;
    return { total: list.length, started: rows.length, sentence: at(1), own: at(2), done: list.filter(c => complete(c, state.cards[c.id])).length, stable: rows.filter(r => r.st).length, due: rows.filter(r => r.due <= today).length, weak: rows.filter(isWeak).length };
  }
  const find = (card, key) => key === 'c' ? null : (key[0] === 'b' ? card.sentences : card.applied || card.sentences).find(q => 'b' + q.slot === key || 'a' + q.slot === key);
  function byKey(card, key) {
    if (key === 'c') return { lv: 1, key, ja: card.chunk[1], en: card.chunk[0], scene: '' };
    const q = find(card, key); return q ? { lv: key[0] === 'b' ? 2 : 3, key, ja: q.ja, en: q.en, scene: q.scene || '', id: q.id } : null;
  }
  // 出す文を選ぶ：いまの段階の、まだ言えていない文から順番に。4回に1回は前の段階（言えていない文が先）
  function nextKey(card, r) {
    if (!r) return 'c';
    const P = pools(card), n = r.n || 0, o = okOf(r), turn = a => a[n % a.length], open = lv => P[lv].filter(k => !o.includes(k));
    if (r.lv === 1) return 'c';
    if (n % 4 === 3) { const low = r.lv === 2 ? ['c'] : open(2).length ? open(2) : P[2].concat('c'); return turn(low); }
    const left = open(r.lv); if (left.length) return turn(left);
    const all = open(2).concat(open(3)); return turn(all.length ? all : P[3]);
  }
  // 今日ほかの練習で出た文（did＝教材の番号の集まり）は、同じ段階のほかの文があれば、そちらを出す。段階や記録は変えない
  function freshKey(card, r, did) {
    const k = nextKey(card, r), q = byKey(card, k); if (!did || !q || !did.has(q.id)) return k;
    const o = okOf(r), rest = pools(card)[q.lv].filter(x => { const y = byKey(card, x); return y && !did.has(y.id); });
    return rest.find(x => !o.includes(x)) || rest[0] || k;
  }
  const question = (card, r) => byKey(card, nextKey(card, r));
  /* ---- やりかけの回 ---- { d: 日, w: 「まだ」だけ, q: [[カード, 文, 出し直しの回数]], p: いまの場所, f: { カード: 1回目の結果 }, t: 枚数 } */
  function saveRound(state, round) {
    if (!round) { delete state.round; return; }
    state.round = { d: round.day, w: round.weakOnly ? 1 : 0, q: round.queue.map(x => [x.id, x.key, x.again]), p: round.pos, f: round.first, t: round.total };
  }
  function openRound(list, state) {
    const x = state.round, card = id => list.find(c => c.id === id);
    if (!x || typeof x !== 'object' || !isArr(x.q) || !Number.isInteger(x.p) || x.p < 0 || x.p >= x.q.length || !x.f || typeof x.f !== 'object') return null;
    if (!x.q.every(r => isArr(r) && card(r[0]) && typeof r[1] === 'string' && byKey(card(r[0]), r[1]))) return null;
    return { day: x.d, weakOnly: !!x.w, queue: x.q.map(r => ({ id: r[0], key: r[1], again: r[2] || 0 })), pos: x.p, first: Object.assign({}, x.f), total: x.t || x.q.length };
  }
  w.LEARNING_FLASH = { KEY, SIZE, SECONDS, CHUNKS, TAGS, tagsOf, GAPS, cards, empty, load, save, pickRound, startedOn, answer, summary, question, byKey, nextKey, freshKey, pools, need, passed, complete, saveRound, openRound };
})(typeof window !== 'undefined' ? window : globalThis);
