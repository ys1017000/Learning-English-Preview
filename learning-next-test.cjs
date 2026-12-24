'use strict';
const assert = require('assert'), mem = {}; global.window = globalThis; global.localStorage = { getItem: k => k in mem ? mem[k] : null, setItem: (k, v) => { mem[k] = v; } };
for (const f of ['data', 'expansion', 'more', 'engine']) require('./learning-course-' + f + '.js'); require('./learning-ledger.js'); require('./learning-next.js');
const N = window.LEARNING_NEXT, G = window.LEARNING_LEDGER, L = window.LEARNING_COURSE, D = window.LEARNING_COURSE_DATA, day = 21000; let n = 0; const eq = (a, b, m) => { assert.deepStrictEqual(a, b, m); n++; };
let x = 5; const rng = () => (x = (x * 1664525 + 1013904223) >>> 0) / 4294967296;
eq([N.ON, N.SAVE_CAUSE], [false, false], '切り替えは承認のあと'); eq(N.source(L.empty(), day, 12, rng), null);
const s = G.empty(), put = (item, ab, d, r, q, o) => G.add(s, { day: d, item: 'u01.' + item, ab, form: { mean: 'mean', nuance: 'nuance', form: 'order', listen: 'listen', speed: 'basic', apply: 'scene' }[ab], q: q || item + '-' + d, r, first: true, src: 'x', ...(o || {}) });
let g = N.rates(s); eq([g.mean.total, g.nuance.total, g.form.total, g.listen.total, g.speed.total, g.apply.total, g.talk.total, g.talk.rate], [12, 12, 42, 24, 30, 12, 0, null]); eq([g.mean.seen, g.mean.rate], [0, 0]);
[0, 1, 4].forEach(i => put('send', 'mean', day - 20 + i, 1)); put('tell', 'mean', day - 3, 0); g = N.rates(s); eq([g.mean.seen, g.mean.done, g.mean.weak], [2, 1, 1]);
// 瞬発力：時間を計っていない「言えた」は、習得に数えない
[0, 1, 4].forEach(i => put('send-photo', 'speed', day - 20 + i, 1, 'p' + i, { self: true })); eq(N.rates(s).speed.done, 0); [5, 6, 7].forEach(i => put('send-photo', 'speed', day - 20 + i, 1, 'p' + i, { ms: 2000 })); eq(N.rates(s).speed.done, 1);
// 順番：失敗の翌日 → 期限切れ → 今日 → 苦手。長く待っている力は、必ず1問入る
const t = G.empty(), P2 = (item, ab, d, r) => G.add(t, { day: d, item: 'u01.' + item, ab, form: 'basic', q: 'q', r, first: true, src: 'x' });
D.coreGroups.slice(0, 20).forEach(c => P2(c.id, 'form', day - 1, 0)); P2('send', 'mean', day - 30, 1); P2('ask', 'listen', day - 12, 1); P2('tell', 'apply', day - 1, 1); P2('sound-for', 'listen', day - 2, 1);
let q = N.queue(t, day, 12); eq(q.length, 12); assert(q.some(v => v.ab === 'mean') && q.some(v => v.ab === 'listen')); n++; eq(q.map(v => v.rank).join('') === q.map(v => v.rank).sort().join(''), true); eq(N.queue(t, day, 99).length, 24); eq(N.queue(t, day - 1, 12).length > 0, true); eq(N.queue(G.empty(), day, 12), []);
// 問題への変換：全部の対象が、有効な問題になる。新しい対象は増えない
const all = N.goals(); let bad = []; Object.keys(all).forEach(ab => all[ab].forEach(it => { for (let i = 0; i < 4; i++) { const v = N.toItem(t, it + '|' + ab, L.empty(), day + i, rng); if (!v || !L.valid(v)) bad.push(it + ab); } })); eq(bad, []); eq(N.toItem(t, 'u01.nai|mean', L.empty(), day, rng), null);
// 最近言えた文は避ける
{ const v = G.empty(), pool = D.means.filter(m => m.target === 'send'); [0, 1].forEach(i => G.add(v, { day: day - 9 + i, item: 'u01.send', ab: 'mean', form: 'mean', q: 'mean:send-' + i, r: 1, first: true })); for (let i = 0; i < 10; i++) assert.strictEqual(N.toItem(v, 'u01.send|mean', L.empty(), day, rng).slot, 2); n++; assert(pool.length === 3); }
// 切り替えたつもりの試験：コースの復習が、記録帳から作られる（いまの記録は変わらない）
mem[G.KEY] = JSON.stringify(t); const before = JSON.stringify(mem), cur = L.plan('review', 'due', L.empty(), rng, day); eq(cur, [], '切り替え前は、いまの復習のまま'); N.ON = true; const nx = L.plan('review', 'due', L.empty(), rng, day, 'u01', 12); eq(nx.length, 12); assert(nx.every(i => L.valid(i) && i.source === 'review')); N.ON = false; eq(JSON.stringify(mem), before, '読むだけ');
// スキップ：習得を確認したものだけ。最近の失敗・期限切れ・苦手があれば提案しない
{ const v = G.empty(), a = (id, d, r) => G.add(v, { day: d, item: 'u01.' + id, ab: 'mean', form: 'mean', q: 'q' + d, r, first: true }); [40, 39, 36].forEach(k => a('send', day - k, 1)); eq(N.skips(v, day), [], '期限が過ぎたものは提案しない'); a('send', day - 5, 1); let k = N.skips(v, day); eq(k.map(z => [z.stage, z.ok, z.left, z.all]), [['learn', ['send'], 11, false], ['mean', ['send'], 11, false]], '意味だけ。聞く・話すは飛ばさない'); a('send', day - 1, 0); eq(N.skips(v, day), []); }
// 今週のまとめ：同じ形どうし・10問以上だけ比べる
{ const v = G.empty(), mon = G.weekOf(day) + 0, ad = (ab, f, d, k, tot) => { for (let i = 0; i < tot; i++) G.add(v, { day: d, item: 'u01.send', ab, form: f, q: 'q' + i, r: i < k ? 1 : 0, first: true }); }; ad('form', 'order', mon - 7, 4, 10); ad('form', 'order', mon, 8, 10); ad('listen', 'listen', mon - 7, 9, 9); ad('listen', 'listen', mon, 2, 9); ad('form', 'basic', mon, 1, 10); const r = N.weekly(v, mon + 2); eq(r.changes, ['文型・語順（並び替え）：40% → 80% よくなりました']); eq(r.focus.ab, 'listen'); assert(r.idle.includes('意味') && !r.idle.includes('自由会話')); n++; eq(N.weekly(G.empty(), day).focus, null); }
// 原因：目安。分からないときは選ばない。切り替えるまで残さない
eq([N.guessCause({ kind: 'sound', feature: 'for' }, {}), N.guessCause({ kind: 'sound', feature: 'letme' }, {}), N.guessCause({ kind: 'listen' }, { correct: true, slow: 1, plays: 2 }), N.guessCause({ kind: 'listen' }, { correct: false, plays: 1 })], ['weak', 'link', 'fast', null]); Array.from(new Set(D.sounds.map(z => z.feature))).forEach(f => assert(N.CAUSES[N.guessCause({ kind: 'sound', feature: f }, {})]));
eq(Object.keys(N.ADVICE).sort(), Object.keys(N.CAUSES).sort()); const id = t.log[0].id; eq(G.setCause(id, 'fast', 'word'), false); eq(JSON.stringify(mem), before); N.SAVE_CAUSE = true; eq(G.setCause(id, 'fast', 'word'), true); eq(G.load().log.find(z => z.id === id).y, ['fast', 'word']); eq(G.valid(G.load()), true); N.SAVE_CAUSE = false;
console.log('learning-next ' + n + ' OK（切り替え前の準備）');
