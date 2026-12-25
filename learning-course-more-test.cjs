'use strict';
// ユニット01の追加教材（learning-course-more.js）の決まり
const assert = require('assert');
global.window = globalThis; const mem = {}; global.localStorage = { getItem: k => k in mem ? mem[k] : null, setItem: (k, v) => { mem[k] = v; } };
for (const f of ['data', 'expansion']) require('./learning-course-' + f + '.js');
const D = window.LEARNING_COURSE_DATA, before = JSON.stringify(D.targets.map(t => t.examples.map(q => [q.id, q.en, q.ja]))), beforeSlots = D.coreGroups.map(g => g.slots.join());
require('./learning-course-more.js'); require('./learning-course-scenes.js'); require('./learning-course-engine.js'); require('./learning-flash.js');
const L = window.LEARNING_COURSE, F = window.LEARNING_FLASH, u1 = D.units[0].targets, old = JSON.parse(before), day = 21000;
let x = 7; const rng = () => (x = (x * 1664525 + 1013904223) >>> 0) / 4294967296;
// もとの教材の番号・英文・並びは変わらない
D.targets.forEach((t, i) => assert.deepStrictEqual(t.examples.slice(0, old[i].length).map(q => [q.id, q.en, q.ja]), old[i]));
D.coreGroups.forEach((g, i) => assert(g.slots.join().startsWith(beforeSlots[i])));
const added = u1.flatMap(t => t.examples.filter(q => q.added)), en = new Set(u1.flatMap(t => t.examples.map(q => D.normalise(q.en))));
assert.strictEqual(added.length, 242); assert.strictEqual(en.size, u1.flatMap(t => t.examples).length, '同じ英文は無い');
added.forEach(q => { assert(q.en && q.ja && q.scene, q.id); assert.strictEqual(u1.find(t => t.id === q.target).examples[q.slot], q); assert(q.en.split(' ').length <= 16 || q.points, q.en); });
// コロケーション21個：基本文5・応用文10。チェック用に取っておく文は入れない
const G = D.coreGroups.filter(g => g.applied); assert.strictEqual(G.length, 21);
G.forEach(g => {
  const t = D.byId(g.target), all = [...g.basic, ...g.applied]; assert.strictEqual(g.basic.length, 5, g.id); assert.strictEqual(g.applied.length, 10, g.id); assert.strictEqual(new Set(all).size, 15, g.id);
  all.forEach(s => { const q = t.examples[s]; assert(q && q.role !== 'check' && !(s === 4), g.id + s); });
  g.slots.forEach(s => { const q = t.examples[s]; assert(q.coreGap && q.en.includes(q.coreGap), q.en); });
});
// 意味・音：選択肢は全部ちがう。同じ問題だけにならないよう2問ずつ
for (const [k, n] of [['means', 36], ['sounds', 45]]) { assert.strictEqual(D[k].length, n); D[k].forEach(q => { assert(q.scene && q.note); assert.strictEqual(new Set([q.word || q.ja, ...q.distractors]).size, 3, q.en); }); }
u1.forEach(t => assert.strictEqual(D.means.filter(q => q.target === t.id).length, 3));
// 習得の確認には「ちがう問題で3回」が要る（設計 13）。どの力も、表現ごとに3問以上ある
u1.forEach(t => { const n = k => L.poolFor(L.empty(), t, k).length; assert(n('mean') >= 3 && n('listen') >= 3 && n('contrast') + n('nuance') >= 3 && n('build') >= 3 && n('fast') >= 3 && n('transfer') + n('react') >= 3, t.id); });
assert(D.sounds.filter(q => q.cloze).every(q => q.cloze.includes('＿＿＿') && q.en.includes(q.word) && !q.en.includes('[')));
const feats = [...new Set(D.sounds.map(q => q.feature))]; assert.strictEqual(feats.length, 15); assert.deepStrictEqual(Object.values(L.soundGroups).flat().sort(), feats.slice().sort());
{ const st = L.empty(), P = s => L.plan('speaking', s, st, rng, day); assert.strictEqual(P('sound').length, 12);
  for (const [s, n] of [['sound-weak', 12], ['sound-link', 8], ['sound-drop', 10], ['listen-speed', 10]]) { assert(L.validStage('speaking', s)); const a = P(s); assert.strictEqual(a.length, n); assert.strictEqual(new Set(a.map(i => i.target + i.kind + i.slot)).size, n); assert(a.every((i, k) => !k || !i.feature || i.feature !== a[k - 1].feature)); assert.strictEqual(L.plan('speaking', s, st, rng, day, 'u02').length, 0); }
  assert(!L.stagesFor('speaking', 'u01').some(x => /^sound-|speed/.test(x[0]))); } feats.forEach(f => assert.strictEqual(D.sounds.filter(q => q.feature === f).length, 3));
assert(D.sounds.filter(q => ['can', 'cant'].includes(q.feature)).every(q => q.note.includes('いつも聞き分けられるわけではない')));
assert(D.means.find(q => q.target === 'bring' && q.en.includes('bring')).note.includes('これから会う場所'));
// 前置詞・似た表現：表現ごとに3問。正解も不正解もあり、理由がある
u1.forEach(t => { const c = D.contrasts.filter(q => q.target === t.id); assert.strictEqual(c.length, ['send', 'tell', 'ask', 'care'].includes(t.id) ? 4 : 3); c.forEach((q, i) => { assert.strictEqual(q.slot, i); assert(q.scene && q.goal && q.options.length === 3 && q.options.every(o => o.en && o.ja && o.note)); const n = q.options.filter(o => o.correct).length; assert(n >= 1 && n <= 3); }); });
assert.deepStrictEqual(D.preps.map(x => x.word), ['to', 'for', 'from', 'with', 'about', 'of']); D.preps.forEach(x => assert(x.image && x.ex && x.care));
// 出題・記録・復習
assert.deepStrictEqual(L.stagesFor('expression', 'u01').map(s => s[0]), ['learn', 'mean', 'contrast', 'recall', 'build', 'test']);
assert.deepStrictEqual(L.stagesFor('speaking', 'u01').map(s => s[0]), ['fast', 'combine', 'extend', 'core-speak', 'nuance', 'react', 'transfer', 'listen', 'sound', 'check']);
assert.strictEqual(L.stagesFor('expression', 'u02').length, 4); assert.deepStrictEqual(L.plan('speaking', 'sound', L.empty(), rng, day, 'u02'), []);
for (const [m, s] of [['expression', 'mean'], ['speaking', 'sound']]) {
  const st = L.empty(), a = L.plan(m, s, st, rng, day); assert.strictEqual(a.length, 12); a.forEach(i => L.record(st, i, true, day));
  assert.strictEqual(Object.keys(st.records).length, 12); const b = L.plan(m, s, st, rng, day); b.forEach(i => assert(!a.some(j => L.example(j) === L.example(i)), '2回目は別の問題'));
  const r = L.plan('review', 'due', st, rng, day + 1, 'u01', 24); assert.strictEqual(r.length, 12); r.forEach(i => { assert(!a.some(j => L.example(j) === L.example(i)), '復習も別の問題'); L.record(st, i, true, day + 1); });
  Object.values(st.records).forEach(v => assert.deepStrictEqual([v.level, v.due], [1, day + 4]));
}
const send = D.coreById('send-photo'), s0 = L.empty(); let seen = new Set();
for (let i = 0; i < 2; i++) { const p = L.plan('related', 'send-photo-10', s0, rng, day + i); assert.strictEqual(p.length, 10); p.forEach(q => { assert(send.all.includes(q.slot)); seen.add(q.slot); L.record(s0, q, true, day + i); }); }
assert.strictEqual(seen.size, send.all.length, '2回で全部の文が出る'); assert(L.dueRows(s0, day + 9).length === 1);
for (let i = 0; i < 40; i++) { L.plan('expression', 'recall', s0, rng, day).forEach(q => { assert(L.example(q).gap); L.record(s0, q, true, day); }); L.plan('expression', 'build', s0, rng, day).forEach(q => { const e = L.example(q); assert((e.chunks || e.level !== 'applied') && !e.points, e.en); assert(q.group || e.chunks, '通常の並び替えはフレーズ単位'); L.record(s0, q, true, day); }); }
const multi = new Set(), t0 = L.empty(); for (let i = 0; i < 6; i++) L.plan('speaking', 'transfer', t0, rng, day).forEach(q => { const e = L.example(q); if (e.points) multi.add(e.id); L.record(t0, q, true, day); }); assert.strictEqual(multi.size, 10, '複数の文の問題も全部出る');
// フレーズ単位の並び替え：表現ごとに3つ以上。別の自然な順番も正解
const ch = u1.flatMap(t => t.examples.filter(q => q.chunks)); assert.strictEqual(ch.length, 36); u1.forEach(t => assert(t.examples.filter(q => q.chunks).length === 3, t.id));
ch.forEach(q => {
  const T = L.orderTiles(q), n = T.length; assert(n >= 3 && n <= 5 && new Set(T.map(t => t.word)).size === n, q.en); T.forEach(t => assert(!/[,.?!]$/.test(t.word) && !/^[A-Z](?!['’ ]|$)/.test(t.word.replace(/^(Japanese|English)/, 'x')), t.word));
  const id = [...Array(n).keys()]; assert.strictEqual(L.orderResult(q, T, id), 'best'); q.alts.forEach(a => { assert.deepStrictEqual(a.slice().sort(), id); assert.strictEqual(L.orderResult(q, T, a), 'alt', q.en); }); assert.strictEqual(L.orderResult(q, T, id.slice().reverse()), '', q.en); assert.strictEqual(L.orderResult(q, T, id.slice(1)), '');
});
{ const q = { en: 'I made breakfast this morning.' }, T = L.orderTiles(q); assert.strictEqual(L.orderResult(q, T, [3, 4, 0, 1, 2]), 'alt'); assert.strictEqual(L.orderResult(q, T, [1, 0, 2, 3, 4]), ''); assert.strictEqual(L.altOrders({ en: 'Can you make dinner tonight?' }).length, 0); }
// 単語の並び替え：教材で決めた別の自然な順番も正解。まちがった順番は不正解のまま（T-08）
{ const alt = u1.flatMap(t => t.examples.filter(q => q.altEn)); assert.strictEqual(alt.length, 21);
  alt.forEach(q => { const T = L.orderTiles(q); q.altEn.forEach(a => { const left = T.slice(), ids = L.orderTiles({ en: a, keepCase: q.keepCase }).map(w => { const k = left.findIndex(t => t.word === w.word); assert(k >= 0, a + ' / ' + w.word); return left.splice(k, 1)[0].i; }); assert.strictEqual(L.orderResult(q, T, ids), 'alt', a); }); assert.strictEqual(L.orderResult(q, T, T.map(t => t.i)), 'best'); assert.strictEqual(L.orderResult(q, T, T.map(t => t.i).reverse()), '', q.en); });
  const kids = D.byId('pick-up').examples[25], K = L.orderTiles(kids); assert.strictEqual(L.orderResult(kids, K, [0, 1, 2, 3, 5, 4, 6]), ''); }
// ヒントの型は、文に合う名前（if のない文に「know if」と出さない）
u1.forEach(t => t.examples.forEach(q => { if (/\bif\b/.test(q.focus || '') && !/（if/.test(q.focus)) assert(/\bif\b/i.test(q.en), q.id + ' ' + q.focus); assert(!/wh節|S V/.test(q.focus || ''), q.id); }));
// ユニットテスト：6つの力を5問ずつ・同じ問題は出ない・ヒントなし・力ごとの結果
{ const st = L.empty(), a = L.plan('expression', 'test', st, rng, day); assert.strictEqual(a.length, 30); assert.strictEqual(new Set(a.map(i => i.kind + i.target + i.slot + (i.feature || ''))).size, 30);
  const se = L.session('expression', 'test', st, true, rng, day); se.items.forEach(i => assert.strictEqual(L.speechHint('expression', 'test', se, i, st).level, 'none'));
  se.items.slice().forEach((i, k) => assert(L.commit(st, 'expression', 'test', se, k % 5 !== 0 || i.ab === 'mean', day, 'u01', ['fast', 'transfer'].includes(i.kind) ? { method: 'self', outcome: 'quick' } : { method: 'objective', outcome: 'correct', audioPlays: i.ab === 'listen' && k % 5 === 1 ? 2 : 1, assisted: i.ab === 'listen' && k % 5 === 1 })));
  assert.deepStrictEqual(L.testScore(se.results).map(x => [x.ab, x.n, x.ok, x.pass]), [['mean', 5, 5, true], ['nuance', 5, 4, true], ['form', 5, 4, true], ['listen', 5, 3, false], ['speed', 5, 4, true], ['apply', 5, 4, true]]); assert(se.complete); }
// 聞き直して正解：不正解にしない・段階は進めない・翌日にもう一度
{ const st = L.empty(), i = { target: 'send', kind: 'listen', slot: D.byId('send').examples.filter(q => q.role === 'listen')[0].slot }, j = { ...i, slot: D.byId('send').examples.filter(q => q.role === 'listen')[1].slot }, again = { method: 'objective', outcome: 'correct', assisted: true, audioPlays: 3 }, once = { method: 'objective', outcome: 'correct', assisted: false, audioPlays: 1 }, r = () => st.records['send:listen'];
  L.record(st, i, true, day, once); L.record(st, j, true, day + 1, again); assert.deepStrictEqual([r().ok, r().level, r().due], [true, 0, day + 2]); L.record(st, j, true, day + 2, once); assert.deepStrictEqual([r().level, r().due], [1, day + 5]); }
// 復習の3つの入口：苦手は期限前でも出せる。その場でできても、苦手は消えず、復習日も変わらない
{ const st = L.empty(), it = (t, k) => ({ target: t, kind: k, slot: L.poolFor(st, D.byId(t), k)[0].slot }); L.record(st, it('send', 'fast'), false, day); L.record(st, it('tell', 'contrast'), false, day); L.record(st, it('ask', 'fast'), true, day);
  assert.strictEqual(L.plan('review', 'due', st, rng, day).length, 0); assert.strictEqual(L.plan('review', 'weak', st, rng, day).length, 2); const n = L.plan('review', 'weak-nuance', st, rng, day); assert.deepStrictEqual(n.map(x => x.target), ['tell']); assert.strictEqual(L.plan('review', 'random', st, rng, day).length, 3);
  L.record(st, n[0], true, day, { method: 'objective', outcome: 'correct' }); assert.deepStrictEqual([st.records['tell:contrast'].ok, st.records['tell:contrast'].due], [false, day + 1]); assert.strictEqual(L.reviewStage('weak-x'), 'due'); assert.strictEqual(L.reviewStage('weak-form'), 'weak-form'); }
// 瞬発カード
const cs = F.cards(D); assert.strictEqual(cs.length, 29); assert.strictEqual(cs.filter(c => c.sentences.length === 5 && c.applied.length === 10).length, 21);
const c = cs.find(k => k.id === 'send-photo'); assert.strictEqual(new Set(F.pools(c)[3].map(k => F.byKey(c, k).en)).size, 10); cs.forEach(k => k.applied.forEach(q => assert(q.scene && q.en, k.id)));
console.log('learning-course-more OK：文 ' + added.length + '・意味 ' + D.means.length + '・音 ' + D.sounds.length);
