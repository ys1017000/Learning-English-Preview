/* 会話から学ぶ：進み方と記録（新設計 v0.28）。
   記録は、いまの瞬発カードの記録（english_app_flash_v1）と同じ形・同じ場所に、番号の頭「d.」で足す。新しい保存の形は作らない。
   そのため、復習の間隔（1・3・7・14・30・60・180日）、苦手の解除、バックアップと統合は、いまの仕組みがそのまま使われる。
   前の画面は、番号「d.」の記録を無視する（消さない）。 */
(function (w) {
  'use strict';
  const D = w.DEEP_DATA, F = w.LEARNING_FLASH;
  if (!D || !F) return;
  // 段階。1つずつ短く、どこでやめても続きから
  const STEPS = [
    { id: 'talk', name: '会話を聞く' }, { id: 'compare', name: '言い方を比べる' }, { id: 'parts', name: '部品を口に出す' },
    { id: 'short', name: '短くつなぐ' }, { id: 'long', name: '長くつなぐ' }, { id: 'other', name: '別の組み合わせ・聞き取り' }, { id: 'use', name: '会話で使う' }
  ];
  // 答えが自動で出るまでの秒数（設計 C-01：短い3・基本5・応用7・組み合わせ10）
  const SECONDS = { part: 3, 1: 5, 2: 7, 3: 10, other: 7, use: 10 };
  const SAY = ['part', 'join', 'other', 'use'], NEED = 2, REVIEW_SEC = 180, SEC = { part: 6, join: 12, other: 14, use: 16, cmp: 16, hear: 14 };
  const lesson = id => D.LESSONS.find(l => l.id === id);
  const partItem = p => ({ id: 'd.part.' + p, kind: 'part', part: p, en: D.PARTS[p][0], ja: D.PARTS[p][1], g: D.PARTS[p][2] || '', sec: SECONDS.part, parts: [] });
  const joinItem = (l, j) => ({ id: 'd.join.' + l.id + '.' + j[0], kind: 'join', lesson: l.id, lv: j[1], en: j[2], ja: j[3], parts: j[4], g: j[5] || '', sec: SECONDS[j[1]] });
  const otherItem = (l, o) => ({ id: 'd.other.' + l.id + '.' + o[0], kind: 'other', lesson: l.id, en: o[1], ja: o[2], parts: o[3], g: o[4] || '', sec: SECONDS.other });
  const hearItem = (l, h) => ({ id: 'd.hear.' + l.id + '.' + h[0], kind: 'hear', lesson: l.id, en: h[1], ja: h[2], wrong: [h[3], h[4]] });
  const cmpItem = (l, i, n) => ({ id: 'd.cmp.' + l.id + '.' + i + '-' + n, kind: 'cmp', lesson: l.id, set: i, n, rows: l.compare[i].rows, scene: l.compare[i].pick[n][0], ok: l.compare[i].pick[n][1], why: l.compare[i].pick[n][2] });
  const useItem = (l, n) => ({ id: 'd.use.' + l.id + '.' + n, kind: 'use', lesson: l.id, turn: n, en: l.talk[n][1], ja: l.talk[n][2], alt: l.talk[n][3] || '', parts: [], sec: SECONDS.use });
  const seenItem = l => ({ id: 'd.seen.' + l.id, kind: 'seen', lesson: l.id }), freeItem = l => ({ id: 'd.free.' + l.id, kind: 'free', lesson: l.id });
  function items(l, step) {
    if (step === 'talk') return [seenItem(l)];
    if (step === 'compare') return l.compare.flatMap((c, i) => c.pick.map((x, n) => cmpItem(l, i, n)));
    if (step === 'parts') return l.parts.map(partItem);
    if (step === 'short') return l.joins.filter(j => j[1] === 1).map(j => joinItem(l, j));
    if (step === 'long') return l.joins.filter(j => j[1] > 1).map(j => joinItem(l, j));
    if (step === 'other') return l.other.map(o => otherItem(l, o)).concat(l.hear.map(h => hearItem(l, h)));
    if (step === 'use') return l.talk.map((t, n) => t[0] === 'me' ? useItem(l, n) : null).filter(Boolean).concat(freeItem(l));
    return [];
  }
  const all = () => { const m = new Map(); D.LESSONS.forEach(l => STEPS.forEach(s => items(l, s.id).forEach(i => m.set(i.id, i)))); return m; };
  const INDEX = all(), byId = id => INDEX.get(id) || null;

  const load = () => F.load(), rec = (st, id) => st.cards[id];
  // 言えるもの＝苦手が残っていない。または、「まだ」のあとに、すぐ言えるようになった（苦手の印は残り、次の日にもう一度出る）
  const ready = (st, id) => { const r = rec(st, id); return !!r && (r.weak !== true || Array.isArray(r.wk) && r.wk.length > 0); };
  // 部品の段階だけは「すぐ言える」まで終わりにしない。ほかの段階は、1回やれば次へ進める（苦手は復習に出る）
  const stepDone = (st, l, step) => items(l, step).every(i => step === 'parts' ? ready(st, i.id) : !!rec(st, i.id));
  function progress(st, l) { const done = STEPS.map(s => stepDone(st, l, s.id)), i = done.indexOf(false); return { done, at: i < 0 ? STEPS.length : i, step: i < 0 ? null : STEPS[i], all: i < 0, started: STEPS.some(s => s.id !== 'parts' && items(l, s.id).some(x => rec(st, x.id))) }; }
  // 次の会話：並び順に、まだ終わっていないもの。並びは「よく使う4：必要1」（回数でなく、並びで目安の80：20にする。分類は仮）
  const nextLesson = st => D.LESSONS.find(l => !progress(st, l).all) || null;

  /* 答えを記録する。ok＝自力ですぐ言えた・選べた。1回の練習で、同じ問題は最初の答えだけ。
     最初が「まだ」だった部品が、くり返して言えるようになったら、もう1回だけ記録する（苦手は残る。復習日も変わらない） */
  function record(id, ok, day) { const st = load(); F.answer(st, id, !!ok, day, 'c', null); return F.save(st); }

  /* 練習の列。部品は「すぐ言えた」が2回たまるまで、間をあけて出す。つなぎは、部品が言えるようになってから */
  function queue(st, l, step) {
    let list = items(l, step);
    if (step === 'parts') { const left = list.filter(i => !ready(st, i.id)); return (left.length ? left : list).map(item => ({ item })); }
    const left = list.filter(i => !rec(st, i.id)); if (left.length) list = left;
    if (step !== 'short' && step !== 'long') return list.map(item => ({ item }));
    const out = [], put = new Set();
    list.forEach(item => { item.parts.forEach(p => { const x = partItem(p); if (!ready(st, x.id) && !put.has(p)) { put.add(p); out.push({ item: x, back: true }); } }); out.push({ item }); });
    return out;
  }
  /* 答えのあとの列の動き。hits＝この回で「すぐ言えた」回数。戻り値は新しい列（いまの問題は取りのぞく）
     ok：部品は、NEED 回たまるまで3つ後ろへ。つなぎも、短いものは2回
     まだ：stuck（詰まった部品）があれば、部品 → 同じつなぎ、の順にすぐ出す。なければ2つ後ろへ */
  function after(q, ok, hits, stuck) {
    const [cur, ...rest] = q, it = cur.item, put = (x, n) => rest.splice(Math.min(rest.length, n), 0, x);
    if (ok) {
      hits[it.id] = (hits[it.id] || 0) + 1;
      const need = cur.back ? 1 : it.kind === 'part' || it.kind === 'join' && it.lv === 1 ? NEED : 1;
      if (hits[it.id] < need) put({ item: it, again: true }, 3);
      return rest;
    }
    hits[it.id] = 0;
    if (stuck && stuck.length) { rest.unshift(...stuck.map(p => ({ item: partItem(p), back: true })), { item: it, again: true }); return rest; }
    put({ item: it, again: true }, 2); return rest;
  }

  /* 復習：期限の来たもの。苦手だったものが先。時間（約3分ぶん）で区切り、問題数は固定しない */
  function due(st, day) {
    return Object.keys(st.cards).filter(id => id.startsWith('d.') && byId(id) && !['seen', 'free'].includes(byId(id).kind) && st.cards[id].due <= day)
      .map(id => ({ item: byId(id), r: st.cards[id] })).sort((a, b) => Number(b.r.weak === true) - Number(a.r.weak === true) || a.r.due - b.r.due);
  }
  function review(st, day, sec = REVIEW_SEC) { const out = []; let t = 0; for (const x of due(st, day)) { const s = SEC[x.item.kind] || 12; if (out.length && t + s > sec) break; t += s; out.push({ item: x.item, review: true }); } return { list: out, sec: t, total: due(st, day).length }; }

  // 声で答えたとき：見本の語が、どれだけ入っているか（目安）。別の言い方かもしれないので、決めるのは本人
  const CONTR = { "i'm": 'i am', "you're": 'you are', "it's": 'it is', "that's": 'that is', "there's": 'there is', "can't": 'can not', cannot: 'can not', "don't": 'do not', "didn't": 'did not', "i'd": 'i would' };
  const words = x => String(x || '').toLowerCase().replace(/[’‘]/g, "'").replace(/[^a-z' ]+/g, ' ').split(/\s+/).filter(Boolean).flatMap(v => (CONTR[v] || v).split(' '));
  function match(said, target) { const a = words(said), b = words(target); if (!a.length || !b.length) return 0; let n = 0; b.forEach(v => { const i = a.indexOf(v); if (i >= 0) { n++; a.splice(i, 1); } }); return n / b.length; }
  w.DEEP = { STEPS, SECONDS, SAY, NEED, lesson, items, byId, load, ready, stepDone, progress, nextLesson, record, queue, after, due, review, match, partItem };
})(typeof window !== 'undefined' ? window : globalThis);
