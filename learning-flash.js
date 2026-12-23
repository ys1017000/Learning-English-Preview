/* 瞬発トレーニング（お試し）：8つの練習を、短く何度も口に出す。画面は learning-flash.html、問題は learning-flash-data.js。
   ・「新しく覚える」と「復習する」は分ける。平日は新規＋短い間隔の復習、土日は復習が中心（7日以上あけた復習は土日に出す）。
   ・段階 lv：1＝かたまり / 2＝短い文（ヒントあり） / 3＝場面だけ。コロケーションの例文と場面は学習コースの教材を使う。
   ・その日に何度言えても、段階と間隔は進めない。別の日の1回目の答えだけで決める。 */
(function (w) {
  'use strict';
  const KEY = 'english_app_flash_v1';
  const STEPS = [1, 3, 7, 14, 30, 60, 90, 120, 180]; // 復習の間隔（日）
  const WEEKEND_FROM = 2; // STEPS のこの番号（7日）からは、平日に出さず土日にまとめる
  // 練習の種類。size＝1回の新しい数、min＝新しい分の目安（分）、sec＝復習1問の目安（秒）
  const KINDS = [
    { id: 'colloc', name: 'コロケーション', desc: '決まった組み合わせを、すぐ言う', size: 6, min: 3, sec: 12 },
    { id: 'pattern', name: '動詞の文型・前置詞', desc: '型の中身を入れ替えて言う', size: 2, min: 2, sec: 12 },
    { id: 'nuance', name: '似た表現のニュアンス', desc: '場面に合うほうを選んで、言う', size: 2, min: 2, sec: 14 },
    { id: 'form', name: '副詞・比較・語順', desc: '並び替えてから、言葉を足して言う', size: 2, min: 2, sec: 12 },
    { id: 'long', name: '長い文', desc: '短い文に、1つずつ足していく', size: 2, min: 2, sec: 18 },
    { id: 'talk', name: '会話', desc: '返す → もう1文 → 聞き返す', size: 2, min: 3, sec: 30 },
    { id: 'listen', name: '聞き取り', desc: '音だけ聞いて、返事をする', size: 3, min: 3, sec: 25 },
    { id: 'deep', name: '深い話題', desc: '短い言い方3つ → 考える → 1分話す', size: 1, min: 6, sec: 12, weekly: true }
  ];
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
    'say-clause': ['she said she would be late', '彼女は遅れると言った'],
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

  const kindOf = id => KINDS.find(k => k.id === id);

  // すべてのカード。複数の練習で同じ形（id・kind・label）にそろえる
  function cards(D, X) {
    const perTarget = {}, out = [];
    (D.coreGroups || []).filter(g => CHUNKS[g.id]).forEach((g, i) => {
      const t = D.byId(g.target);
      perTarget[g.target] = (perTarget[g.target] || 0) + 1;
      const qs = g.slots.map(s => t.examples[s]).filter(Boolean);
      out.push({
        id: g.id, kind: 'colloc', target: g.target, label: g.en, order: perTarget[g.target] * 100 + i, chunk: CHUNKS[g.id],
        rev: qs.map(q => [q.ja, q.en, q.scene || '']), scene: qs.map(q => [q.scene || q.ja, q.en])
      });
    });
    out.sort((a, b) => a.order - b.order);
    if (!X) return out;
    const add = (kind, rows) => rows.forEach(r => out.push(Object.assign({ kind }, r)));
    add('pattern', X.PATTERNS);
    add('nuance', X.NUANCES.map(n => Object.assign({ label: n.a[0] + ' / ' + n.b[0] }, n)));
    add('form', X.FORMS); add('long', X.LONGS); add('talk', X.TALKS); add('listen', X.LISTENS);
    X.DEEPS.forEach(d => d.phrases.forEach(p => out.push(Object.assign({ kind: 'deep', theme: d.id, label: p.chunk[0] }, p))));
    return out;
  }

  /* ---------- 記録 ---------- */
  function empty() { return { v: 1, sv: 2, cards: {}, day: null, feel: {}, deep: {}, slow: false }; }
  function normalize(s) {
    if (!s || s.v !== 1 || !s.cards || typeof s.cards !== 'object') return empty();
    if (s.sv !== 2) {
      // v195-p5 の記録：lv と「段階3のあとの回数 step」→ 間隔の番号 s
      Object.keys(s.cards).forEach(id => { const r = s.cards[id]; r.s = r.lv >= 3 ? Math.min(STEPS.length - 1, 1 + (r.step || 0)) : 0; delete r.step; });
      s.sv = 2;
    }
    return Object.assign(empty(), s, { feel: s.feel || {}, deep: s.deep || {} });
  }
  function load() { try { return normalize(JSON.parse(localStorage.getItem(KEY))); } catch (e) { return empty(); } }
  function save(s) { try { localStorage.setItem(KEY, JSON.stringify(s)); return true; } catch (e) { return false; } }
  const isWeekend = day => [0, 6].includes(new Date(day * 86400000).getUTCDay());

  // 初めて覚えた日：翌日に最初の復習
  function learn(state, id, weak, today) {
    if (state.cards[id]) return state.cards[id];
    return (state.cards[id] = { lv: 2, s: 0, due: today + STEPS[0], n: 0, weak: !!weak });
  }
  // 復習の1回目の答え。assisted＝ヒントを見て言えた（間隔はのばさず、翌日もう一度）
  function answer(state, id, ok, today, assisted, minLv) {
    const r = state.cards[id];
    if (!r) return null;
    r.n = (r.n || 0) + 1;
    if (!ok) { r.lv = Math.max(minLv || 1, r.lv - 1); r.s = Math.max(0, r.s - 1); r.due = today + 1; r.weak = true; }
    else if (assisted) { r.due = today + 1; }
    else { r.lv = Math.min(3, r.lv + 1); r.s = Math.min(STEPS.length - 1, r.s + 1); r.due = today + STEPS[r.s]; r.weak = false; }
    return r;
  }

  /* ---------- 復習：今日出すもの ---------- */
  function dueSplit(list, state, today) {
    const weekend = isWeekend(today), now = [], later = [];
    list.forEach(c => {
      const r = state.cards[c.id];
      if (!r || r.due > today) return;
      // 7日以上あけた復習は土日に。1週間たっても残っていたら平日でも出す（置き去りにしない）
      (weekend || r.s < WEEKEND_FROM || today - r.due >= 7 ? now : later).push(c);
    });
    const by = (a, b) => Number(state.cards[b.id].weak) - Number(state.cards[a.id].weak) || state.cards[a.id].due - state.cards[b.id].due;
    return { now: now.sort(by), later: later.sort(by) };
  }
  const reviewSize = today => isWeekend(today) ? 24 : 12;
  // 種類が続かないように、順番に1つずつ取る
  function interleave(rows) {
    const groups = {}, out = [];
    rows.forEach(c => (groups[c.kind] = groups[c.kind] || []).push(c));
    const keys = Object.keys(groups);
    while (out.length < rows.length) keys.forEach(k => { if (groups[k].length) out.push(groups[k].shift()); });
    return out;
  }
  function minutes(rows) { return Math.max(1, Math.round(rows.reduce((n, c) => n + kindOf(c.kind).sec, 0) / 60)); }

  const pick = (rows, n) => rows[(n || 0) % rows.length];
  // 復習の問題（別の日は、初めての日とちがう英文）
  function reviewStep(c, r) {
    const lv = r ? r.lv : 2, n = r ? r.n : 0, st = { id: c.id, kind: c.kind, view: 'ask', lv, score: true, last: true };
    if (c.kind === 'listen') return Object.assign(st, { view: 'listen', item: c.items[1 + (n % (c.items.length - 1))] });
    if (c.kind === 'talk') { const t = pick(c.rev, n); return Object.assign(st, { partner: t.partner, setup: t.setup || '', todo: '返す → もう1文 → 聞き返す', en: t.en, ja: t.ja, sec: 15, hint: c.steps.map(s => s[1]).join(' → ') }); }
    if (c.kind === 'nuance') { const q = pick(c.rev, n); return Object.assign(st, { scene: q[0], en: q[1], sec: 8, chip: lv < 3 ? c.a[0] + ' / ' + c.b[0] + ' のどちらかで' : '', hint: lv < 3 ? '' : c.a[0] + ' / ' + c.b[0] }); }
    if (lv === 1 && c.chunk) return Object.assign(st, { ja: c.chunk[1], en: c.chunk[0], sec: 3 });
    const cue = c.kind === 'pattern' ? '使う動詞：' + c.verb : c.kind === 'form' || c.kind === 'long' ? '使う形：' + c.label : '';
    if (lv < 3) { const q = pick(c.rev, n); return Object.assign(st, { ja: q[0], en: q[1], scene: q[2] || '', sec: c.kind === 'long' ? 10 : 5, chip: cue }); }
    const q = pick(c.scene, n);
    return Object.assign(st, { scene: q[0], en: q[1], sec: c.kind === 'long' ? 12 : 8, hint: cue || '使う意味：' + c.chunk[1] });
  }
  function planReview(list, state, today, all) {
    const d = dueSplit(list, state, today);
    // 先に種類を混ぜてから区切る（同じ期限が多い日に、1種類だけで埋まらないように）
    return interleave(all ? d.now.concat(d.later) : d.now).slice(0, reviewSize(today)).map(c => reviewStep(c, state.cards[c.id]));
  }

  /* ---------- 新しく覚える ---------- */
  function shuffle(a, rng) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor((rng || Math.random)() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  const fresh = (list, state, kind) => list.filter(c => c.kind === kind && !state.cards[c.id]);
  function planNew(kind, list, state, rng) {
    let rows = fresh(list, state, kind), again = false;
    if (!rows.length) { rows = shuffle(list.filter(c => c.kind === kind), rng); again = true; } // 全部覚えたあとは、記録しないおためし
    rows = rows.slice(0, kindOf(kind).size);
    const steps = [], base = c => ({ id: c.id, kind });
    const see = c => steps.push(Object.assign(base(c), { view: 'see' }));
    const ask = (c, o) => steps.push(Object.assign(base(c), { view: 'ask', score: true }, o));
    if (kind === 'colloc') {
      rows.forEach(see);
      rows.forEach(c => ask(c, { lap: 2, ja: c.chunk[1], en: c.chunk[0], sec: 5 }));
      shuffle(rows, rng).forEach(c => ask(c, { lap: 3, ja: c.chunk[1], en: c.chunk[0], sec: 3 }));
      steps.slice(0, rows.length).forEach(s => { s.lap = 1; });
    } else rows.forEach(c => {
      see(c);
      if (kind === 'pattern') c.qs.forEach(q => ask(c, { ja: q[0], en: q[1], sec: 5, chip: '型：' + c.label }));
      if (kind === 'form') c.qs.forEach((q, i) => i ? ask(c, { base: q[0], add: q[1], ja: q[2], en: q[3], sec: 6 }) : steps.push(Object.assign(base(c), { view: 'order', score: true, base: q[0], add: q[1], ja: q[2], en: q[3] })));
      if (kind === 'long') c.steps.forEach((q, i) => ask(c, { ja: q[0], en: q[1], sec: [5, 8, 11][i], part: i + 1, chip: i ? '使う形：' + c.label : '' }));
      if (kind === 'nuance') c.qs.forEach(q => steps.push(Object.assign(base(c), { view: 'choice', score: true, q })));
      if (kind === 'talk') c.steps.forEach((s, i) => ask(c, { partner: c.partner, setup: c.setup || '', todo: s[0], chip: '出だし：' + s[1], en: s[2], ja: s[3], jaAfter: true, sec: 7, part: i + 1 }));
      if (kind === 'listen') steps.push(Object.assign(base(c), { view: 'listen', score: true, item: c.items[0] }));
    });
    return { steps, again, ids: rows.map(c => c.id) };
  }
  // 深い話題：まだのもの → いちばん前にやったもの
  function pickDeep(X, state) { return X.DEEPS.slice().sort((a, b) => (state.deep[a.id] || 0) - (state.deep[b.id] || 0))[0]; }
  function planDeep(X, list, state) {
    const d = pickDeep(X, state), rows = list.filter(c => c.theme === d.id), base = c => ({ id: c.id, kind: 'deep' });
    return {
      steps: rows.map(c => Object.assign(base(c), { view: 'see' }))
        .concat(rows.map(c => Object.assign(base(c), { view: 'ask', score: true, ja: c.chunk[1], en: c.chunk[0], sec: 5 })))
        .concat([{ kind: 'deep', view: 'think', deep: d.id }, { kind: 'deep', view: 'speak', deep: d.id }, { kind: 'deep', view: 'check', deep: d.id }]),
      again: rows.every(c => state.cards[c.id]), ids: rows.map(c => c.id), deep: d
    };
  }
  function summary(list, state, today) {
    const d = dueSplit(list, state, today), rows = list.filter(c => state.cards[c.id]);
    const next = rows.map(c => state.cards[c.id].due).filter(x => x > today).sort((a, b) => a - b)[0];
    return {
      started: rows.length, now: d.now, later: d.later, next,
      tomorrow: rows.filter(c => state.cards[c.id].due === today + 1).length,
      // 場面だけで、30日あけても言えたもの
      mastered: rows.filter(c => state.cards[c.id].lv === 3 && state.cards[c.id].s >= 5).length
    };
  }
  w.LEARNING_FLASH = { KEY, STEPS, KINDS, CHUNKS, kindOf, cards, empty, normalize, load, save, isWeekend, learn, answer, dueSplit, reviewSize, reviewStep, planReview, planNew, planDeep, pickDeep, fresh, minutes, shuffle, summary };
})(typeof window !== 'undefined' ? window : globalThis);
