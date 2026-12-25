/* 共通の学習記録に切り替えたあとの機能（設計 C-25 段階3・4 の準備）。**まだ切り替えていない**（ON が false）。
   聞き取れなかった理由の記録（SAVE_CAUSE）は、2026-12-24 に承認され、使っている。いまの復習の順番は変えない。見本は learning-progress.html。 */
(function (w) {
  'use strict';
  const ON = false;          // true にすると「今日の復習」を記録帳から作る（承認のあと）
  const SAVE_CAUSE = true;   // 聞き取れなかった理由を記録帳に残す（C-35 で承認）
  const NAMES = { mean: '意味', nuance: 'ニュアンス', form: '文型・語順', listen: '聞き取り', speed: '瞬発力', apply: '応用', talk: '自由会話' };
  const split = k => { const i = k.lastIndexOf('|'); return [k.slice(0, i), k.slice(i + 1)]; };
  // 記録帳の対象のユニット（教材の ledger。いまはユニット01だけ。広げるのは承認のあと）
  const units = () => { const d = w.LEARNING_COURSE_DATA; return d.ledgerUnits ? d.ledgerUnits() : d.units.slice(0, 1); }, targets = () => units().flatMap(u => u.targets);
  const pre = target => (units().find(u => u.targets.some(t => t.id === target)) || { id: 'u01' }).id + '.', bare = it => it.slice(it.indexOf('.') + 1), inUnits = g => targets().some(t => t.id === g.target);
  const D = () => w.LEARNING_COURSE_DATA, L = () => w.LEARNING_COURSE, G = () => w.LEARNING_LEDGER;
  /* 力ごとの対象（記録帳の対象のユニット）。自由会話は、AIとの会話ができるまで対象外 */
  function goals() {
    const t = targets().map(x => pre(x.id) + x.id), g = D().coreGroups.filter(inUnits).map(x => pre(x.target) + x.id), s = Array.from(new Set((D().sounds || []).filter(inUnits).map(x => pre(x.target) + 'sound-' + x.feature)));
    return { mean: t, nuance: t, form: t.concat(g), listen: t.concat(s), speed: g, apply: t, talk: [] };
  }
  // 習得率＝対象のうち、習得を確認したもの。まだ評価していないものは分けて出す（苦手とは数えない）
  function rates(s) {
    const out = {}, all = goals();
    Object.keys(all).forEach(ab => {
      const o = { ability: ab, name: NAMES[ab], total: all[ab].length, seen: 0, done: 0, stable: 0, weak: 0 };
      all[ab].forEach(it => { const k = it + '|' + ab, r = s.skills[k]; if (!r) return; if (r.n || r.wins.length) o.seen++; if (G().mastered(k, r)) o.done++; if (r.stable) o.stable++; if (Object.keys(r.weak).length) o.weak++; });
      o.rate = o.total ? o.done / o.total : null; out[ab] = o;
    });
    return out;
  }
  // 30日あけても言えたフレーズの数（コロケーションの組み合わせだけ）
  const stablePhrases = s => D().coreGroups.filter(g => inUnits(g) && g.basic && ['speed', 'form'].some(ab => (s.skills[pre(g.target) + g.id + '|' + ab] || {}).stable)).length;

  /* 今日の復習：失敗した翌日の分 → 期限を過ぎた分 → 今日の分 → 苦手。
     1つの力ばかりにならないように、7日以上待っている力は1問は入れ、同じ順位の中では、まだ出していない力を先にする（M-07） */
  function queue(s, day, limit) {
    const known = goals(), ok = k => { const [it, ab] = split(k); return (known[ab] || []).includes(it) || ab === 'speed' && known.mean.includes(it); };
    const due = G().due(s, day).filter(x => ok(x.k)), have = new Set(due.map(x => x.k));
    const weak = Object.keys(s.skills).filter(k => ok(k) && !have.has(k) && Object.keys(s.skills[k].weak).length && s.skills[k].at < day).map(k => ({ k, r: s.skills[k], rank: 3 })).sort((a, b) => a.r.at - b.r.at || (a.k < b.k ? -1 : 1));
    const rows = due.concat(weak).map((x, i) => ({ ...x, i, ab: split(x.k)[1] })), n = Math.min(limit || 12, rows.length), pick = [], cnt = {};
    const take = x => { pick.push(x); cnt[x.ab] = (cnt[x.ab] || 0) + 1; rows.splice(rows.indexOf(x), 1); };
    Array.from(new Set(rows.filter(x => x.rank < 3 && day - x.r.due >= 7).map(x => x.ab))).forEach(ab => { if (pick.length < n) take(rows.filter(x => x.ab === ab).sort((a, b) => a.r.due - b.r.due)[0]); });
    while (pick.length < n) { const top = Math.min(...rows.map(x => x.rank)); take(rows.filter(x => x.rank === top).sort((a, b) => (cnt[a.ab] || 0) - (cnt[b.ab] || 0) || a.i - b.i)[0]); }
    return pick.sort((a, b) => a.rank - b.rank || a.i - b.i).map(x => ({ k: x.k, rank: x.rank, due: x.r.due, ab: x.ab }));
  }
  // 記録帳の1件 → コースの問題。最近言えた文は避ける。新しい対象は足さない
  function toItem(s, k, state, day, rng) {
    const [it, ab] = split(k), id = bare(it), un = it.slice(0, it.indexOf('.')), r = s.skills[k], g = D().coreById(id), rnd = rng || Math.random, used = new Set((r ? r.wins : []).map(x => String(x[1]).replace(/^\w+:/, '')));
    let target = g ? g.target : id, opts = g ? { group: id } : {}, kinds = { mean: ['mean'], nuance: ['contrast', 'nuance'], form: g ? ['recall', 'build'] : ['build'], listen: ['listen'], speed: g ? ['related'] : ['fast'], apply: ['transfer', 'react', 'combine', 'extend'] }[ab] || [];
    if (id.startsWith('sound-')) { const f = id.slice(6), q = D().sounds.find(x => x.feature === f && pre(x.target) === un + '.'); if (!q) return null; target = q.target; opts = { feature: f }; kinds = ['sound']; }
    const t = D().byId(target); if (!t) return null;
    kinds = kinds.slice(day % kinds.length).concat(kinds.slice(0, day % kinds.length));
    for (const kind of kinds) {
      const pool = L().poolFor(state, t, kind, opts); if (!pool.length) continue;
      const fresh = pool.filter(q => !used.has(target + '-' + q.slot)), list = fresh.length ? fresh : pool, q = list[Math.floor(rnd() * list.length)];
      return { target, kind, slot: q.slot, ...opts, source: 'review', ...(kind === 'recall' && g ? { round: r && r.back !== undefined ? 2 : 3 } : {}) };
    }
    return null;
  }
  // コースの「今日の復習」に渡す（ON のときだけ使われる）
  function source(state, day, limit, rng) { if (!NEXT.ON) return null; const s = G().load(); return s ? queue(s, day, limit).map(x => toItem(s, x.k, state, day, rng)).filter(Boolean) : null; }

  /* スキップの提案：その力の習得が確認でき、苦手がなく、14日以内に失敗していないものだけ。強制しない。
     意味が分かっていても、話す・聞く練習は飛ばさない。応用は、応用の習得が確認できたときだけ */
  const STAGE = { learn: 'mean', mean: 'mean', contrast: 'nuance', build: 'form', listen: 'listen', fast: 'speed', transfer: 'apply' };
  function skips(s, day) {
    const T = targets(), recent = new Set(s.log.filter(x => x.r === 0 && day - x.d < 14).map(x => x.k + '|' + x.a));
    const sure = (id, ab) => { const ks = ab === 'speed' ? D().coreGroups.filter(g => g.target === id).map(g => pre(g.target) + g.id + '|speed') : [pre(id) + id + '|' + ab]; return ks.length > 0 && ks.every(k => { const r = s.skills[k]; return r && G().mastered(k, r) && r.due > day && r.back === undefined && !recent.has(k); }); };
    return Object.keys(STAGE).map(st => { const ab = STAGE[st], ok = T.filter(t => sure(t.id, ab)).map(t => t.id); return { stage: st, ab, ok, left: T.length - ok.length, all: ok.length === T.length }; }).filter(x => x.ok.length);
  }

  /* 今週のまとめ（AIを使わない通常の集計）：同じ力・同じ形の問題どうしだけを比べる。数が少ないときは、良い・悪いと言わない */
  function weekly(s, day) {
    const wk = G().weekOf(day), now = G().growth(s, wk, wk, true), old = G().growth(s, wk - 7, wk - 7, true), by = G().growth(s, wk, wk), label = { mean: '意味', nuance: '選ぶ', speech: '話す', basic: '基本文', order: '並び替え', listen: '聞き取り', react: '返事', scene: '場面', combine: '組み合わせ', chunk: 'かたまり' };
    const p = x => Math.round(x * 100) + '%', ch = [];
    Object.keys(now).forEach(k => { const a = old[k], b = now[k]; if (!a || a.n < 10 || b.n < 10) return; const d = b.rate - a.rate; if (Math.abs(d) >= .15) { const [ab, f] = k.split(':'); ch.push({ d, text: NAMES[ab] + '（' + (label[f] || f) + '）：' + p(a.rate) + ' → ' + p(b.rate) + (d > 0 ? ' よくなりました' : ' 少し下がりました') }); } });
    ch.sort((a, b) => Math.abs(b.d) - Math.abs(a.d));
    const weak = {}; Object.keys(s.skills).forEach(k => { if (Object.keys(s.skills[k].weak).length) { const ab = split(k)[1]; weak[ab] = (weak[ab] || 0) + 1; } });
    const cand = Object.keys(by).filter(ab => by[ab].n >= 5).map(ab => ({ ab, rate: by[ab].rate, weak: weak[ab] || 0 })).filter(x => x.rate < .8 || x.weak).sort((a, b) => a.rate - b.rate || b.weak - a.weak);
    const idle = Object.keys(goals()).filter(ab => goals()[ab].length && !(by[ab] && by[ab].n));
    return { changes: ch.slice(0, 3).map(x => x.text), focus: cand.length ? { ab: cand[0].ab, name: NAMES[cand[0].ab], rate: cand[0].rate, weak: cand[0].weak } : null, idle: idle.map(x => NAMES[x]), n: Object.values(by).reduce((t, x) => t + x.n, 0), weak };
  }

  /* 聞き取れなかった原因：目安を出し、本人が直せる。決めつけない（設計 8） */
  const CAUSES = { link: '音のつながり', weak: '弱い音・消える音', fast: '速さ', word: '知らない語・言い方', form: '文の形', mean: '聞こえたが、意味を取りちがえた', nuance: '意味は分かったが、気持ち・意図が分からない', voice: '話す人の声・発音に慣れていない' };
  const FEATURE = { for: 'weak', to: 'weak', him: 'weak', her: 'weak', can: 'weak', cant: 'weak', a: 'weak', and: 'weak', of: 'weak', letme: 'link', didyou: 'link', told: 'link', itup: 'link', aboutit: 'link', lotof: 'link' };
  function guessCause(item, o) {
    if (item.kind === 'sound') return FEATURE[item.feature] || (((D().sounds || []).find(x => x.feature === item.feature) || {}).group === 'link' ? 'link' : 'weak');
    if (o.correct && o.slow > 0) return 'fast'; if (o.correct && o.plays > 1) return 'fast';
    return null;                                 // 答えだけでは分からないときは、選ばない
  }
  // 理由ごとの回数（30日分）。本人が直したものを優先。3回以上のものだけ「多い理由」とする
  function causes(s) { const n = {}; (s ? s.log : []).forEach(x => { const c = Array.isArray(x.y) && (x.y[1] || x.y[0]); if (CAUSES[c]) n[c] = (n[c] || 0) + 1; }); return Object.keys(n).map(c => ({ c, name: CAUSES[c], n: n[c], often: n[c] >= 3 })).sort((a, b) => b.n - a.n || (a.c < b.c ? -1 : 1)); }
  const ADVICE = { link: ['sound-link', 'つながる音だけ'], weak: ['sound-weak', '弱い音だけ'], fast: ['listen-speed', 'すばやく意味をつかむ'], word: ['learn', '表現を知る'], form: ['build', '語順を組み立てる'], mean: ['mean', '意味を確かめる'], nuance: ['contrast', '似た表現を比べる'], voice: ['listen', '聞き取り（答えのあとに、別の声でも聞く）'] };
  const NEXT = w.LEARNING_NEXT = { ON, SAVE_CAUSE, NAMES, goals, rates, stablePhrases, queue, toItem, source, skips, weekly, CAUSES, causes, guessCause, ADVICE, bare };
  if (L() && L().setReviewSource) L().setReviewSource(source);
})(typeof window !== 'undefined' ? window : globalThis);
