'use strict';
const assert = require('assert');
global.window = globalThis;
for (const f of ['data', 'expansion', 'more', 'scenes', 'explain']) require('./learning-course-' + f + '.js');
require('./learning-flash.js');
const F = window.LEARNING_FLASH, D = window.LEARNING_COURSE_DATA;
const list = F.cards(D);
assert.strictEqual(list.length, 29);
assert(list.every(c => [3, 5].includes(c.sentences.length) && c.chunk.length === 2));
const s = F.empty(), day = 100;
const first = F.pickRound(list, s, day);
assert.strictEqual(first.length, 6);
assert.strictEqual(new Set(first.map(c => c.target)).size, 6, '最初の回は、ちがう表現を混ぜる');
const card = first[0], id = card.id, r = () => s.cards[id];
assert.deepStrictEqual(F.SECONDS, { 1: 3, 2: 5, 3: 7 });
// 進級と定着は別：期限の前に言えても、復習日は動かない。段階は進む
assert.strictEqual(F.nextKey(card, undefined), 'c'); assert.strictEqual(F.answer(s, id, true, day, 'c', card).lv, 2); assert.strictEqual(r().due, day + 1);
const k2 = F.nextKey(card, r()); assert(k2[0] === 'b'); F.answer(s, id, true, day, k2, card); assert.deepStrictEqual([r().lv, r().due], [2, day + 1], '期限前は間隔を進めない');
// 失敗：翌日にもう一度。言えたら元の間隔。段階は下げない
F.answer(s, id, true, day + 1, k2, card); assert.strictEqual(r().due, day + 4); F.answer(s, id, true, day + 4, k2, card); assert.strictEqual(r().due, day + 11);
const bad = F.answer(s, id, false, day + 11, k2, card); assert.deepStrictEqual([bad.lv, bad.due, bad.weak], [2, day + 12, true]);
assert.strictEqual(F.pickRound(list, s, day + 12)[0].id, id); assert.strictEqual(F.pickRound(list, s, day + 11, true).length, 1);
F.answer(s, id, true, day + 12, k2, card); assert.deepStrictEqual([r().due, r().weak], [day + 19, true], '1回では苦手は消えない。間隔は元の7日');
F.answer(s, id, true, day + 12, k2, card); assert.strictEqual(r().weak, true, '同じ日に2回でも消えない'); F.answer(s, id, true, day + 13, k2, card); assert.strictEqual(r().weak, false, '別の日に言えたら消える');
// 間隔 1・3・7・14・30・60・180、以後180。30日で言えたら定着。あとで失敗しても、定着したことは残す
{ const t = F.empty(); let d = 0; const due = []; for (let i = 0; i < 9; i++) { F.answer(t, 'x', true, d); due.push(t.cards.x.due - d); if (i === 4) assert(!t.cards.x.st); if (i === 5) assert.strictEqual(t.cards.x.st, d); d = t.cards.x.due; } assert.deepStrictEqual(due, [1, 3, 7, 14, 30, 60, 180, 180, 180]); F.answer(t, 'x', false, d); assert(!t.cards.x.st && t.cards.x.was); F.answer(t, 'x', true, d + 1); assert.strictEqual(t.cards.x.due, d + 181); }
// 1/1・4/5・8/10。言えていない文は、進んだあとも出る。前の段階も出る
for (const c of list) {
  const t = F.empty(); let miss = null, low = 0, seen = new Set(), n = 0; const g = () => t.cards[c.id];
  while (!F.complete(c, g()) && n < 200) { const k = F.nextKey(c, g()), lv = g() ? g().lv : 1; if (lv === 2 && k[0] === 'b' && !miss && c.sentences.length === 5) miss = k; if (lv === 3 && k[0] !== 'a') low++; seen.add(k); assert(F.byKey(c, k).en); F.answer(t, c.id, k !== miss, 100 + n, k, c); n++; const P = F.pools(c); if (g().lv === 3) assert(g().ok.filter(x => x[0] === 'b').length >= F.need(P[2].length)); }
  assert(F.complete(c, g()), c.id); assert(g().ok.filter(x => x[0] === 'a').length >= F.need(F.pools(c)[3].length)); if (c.sentences.length === 5) { assert.strictEqual(F.need(5), 4); assert.strictEqual(F.need(10), 8); assert(low > 0, '下の段階の復習'); const after = new Set(); for (let i = 0; i < 12; i++) { const k = F.nextKey(c, { ...g(), n: g().n + i }); after.add(k); } assert(after.has(miss), '言えていない基本文が残る'); }
}
// 新しいカードの数の上限・習ったカード優先
{ const t = F.empty(); assert.strictEqual(F.pickRound(list, t, day, false, 0).length, 0); assert.strictEqual(F.pickRound(list, t, day, false, 3).length, 3); list.slice(0, 8).forEach(c => F.answer(t, c.id, true, day, 'c', c)); const p = F.pickRound(list, t, day + 1, false, 3); assert.strictEqual(p.length, 6); assert.strictEqual(p.filter(c => !t.cards[c.id]).length, 2); assert(F.pickRound(list, t, day + 1, false, 0).every(c => t.cards[c.id])); assert.strictEqual(F.pickRound(list, t, day, false, 0).length, 6, '期限前でも、途中のカードを進められる'); assert.strictEqual(F.startedOn(t, day), 8); }
// やりかけの回：保存して続きから
{ const t = F.empty(), R = { day, queue: first.map(c => ({ id: c.id, key: 'c', again: 0 })), pos: 2, first: { [first[0].id]: true, [first[1].id]: false }, total: 6 }; F.saveRound(t, R); const o = F.openRound(list, JSON.parse(JSON.stringify(t))); assert.deepStrictEqual([o.pos, o.queue.length, o.first, o.total], [2, 6, R.first, 6]); t.round.q[3][0] = 'nai'; assert.strictEqual(F.openRound(list, t), null); F.saveRound(t, null); assert.strictEqual(t.round, undefined); }
assert.strictEqual(F.byKey(card, 'c').en, card.chunk[0]); assert(F.byKey(card, F.pools(card)[3][0]).scene);
// p6〜p8 の記録を読んでも、日付や段階がこわれない
const mem = {}; global.localStorage = { getItem: k => mem[k] || null, setItem: (k, v) => { mem[k] = v; } };
mem[F.KEY] = JSON.stringify({ v: 1, sv: 2, cards: { [id]: { lv: 3, s: 2, due: 50, n: 3, weak: false }, 'pt-tell-about': { lv: 2, s: 0, due: 50, n: 0 } } });
const got = F.load(); assert.strictEqual(got.cards[id].step, 1); assert(got.cards['pt-tell-about'], 'ほかの練習の記録も残る');
assert.strictEqual(F.answer(got, id, true, 50).due, 64); F.save(got); assert.strictEqual(F.load().cards[id].step, 2);
// 前の版（本番）が間に書いても、間隔がずれない
{ const g2 = F.load(), c0 = g2.cards[id]; c0.step = 3; c0.due = 100; assert.strictEqual(F.answer(g2, id, true, 100).due, 160); }
// 分類：29枚すべてに1つ以上。複数つけてよい
const KINDS = ['collocation', 'pattern', 'preposition', 'nuance'];
assert(list.every(c => c.tags.length && new Set(c.tags).size === c.tags.length && c.tags.every(t => KINDS.includes(t))));
assert.deepStrictEqual(Object.keys(F.TAGS).sort(), Object.keys(F.CHUNKS).sort());
assert(list.some(c => c.tags.length > 1));
// v196-p2：コロケーションは21枚（基本の表現も21。カードはその練習例文で、基本の数には足さない）
assert.strictEqual(list.filter(c => c.tags.includes('collocation')).length, 21);
for (const k of ['buy-for-ticket', 'buy-for-drink', 'give-hand-help-with', 'bring-document', 'bring-umbrella']) assert(F.TAGS[k].includes('collocation'), k);
// 間隔 1/3/7/14/30/60/180、その後は180日ごと。前の間隔（90・120日）で決まった復習日は、そのまま
const seq = F.empty(); let dd = 0; const gaps = [];
for (let i = 0; i < 9; i++) { F.answer(seq, 'x', true, dd); gaps.push(seq.cards.x.due - dd); dd = seq.cards.x.due; }
assert.deepStrictEqual(gaps, [1, 3, 7, 14, 30, 60, 180, 180, 180]);
mem[F.KEY] = JSON.stringify({ v: 1, cards: { x: { lv: 3, step: 5, due: 500, n: 8, weak: false } } });
const keep = F.load(); assert.strictEqual(keep.cards.x.due, 500, '保存済みの復習日は変えない');
F.answer(keep, 'x', true, 490); assert.strictEqual(keep.cards.x.due, 500);
F.answer(keep, 'x', true, 500); assert.strictEqual(keep.cards.x.due, 680);
console.log('learning-flash OK');
