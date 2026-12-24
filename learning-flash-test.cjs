'use strict';
const assert = require('assert');
global.window = globalThis;
for (const f of ['data', 'expansion', 'scenes', 'explain']) require('./learning-course-' + f + '.js');
require('./learning-flash.js');
const F = window.LEARNING_FLASH, D = window.LEARNING_COURSE_DATA;
const list = F.cards(D);
assert.strictEqual(list.length, 29);
assert(list.every(c => c.sentences.length === 3 && c.chunk.length === 2));
const s = F.empty(), day = 100;
const first = F.pickRound(list, s, day);
assert.strictEqual(first.length, 6);
assert.strictEqual(new Set(first.map(c => c.target)).size, 6, '最初の回は、ちがう表現を混ぜる');
const id = first[0].id;
assert.strictEqual(F.answer(s, id, true, day).lv, 2);
assert.strictEqual(F.answer(s, id, true, day).lv, 2, '期限前は段階を進めない');
assert.strictEqual(F.answer(s, id, true, day + 1).lv, 3);
assert.strictEqual(s.cards[id].due, day + 4);
F.answer(s, id, true, day + 4); assert.strictEqual(s.cards[id].due, day + 11);
const bad = F.answer(s, id, false, day + 11);
assert.deepStrictEqual([bad.lv, bad.due, bad.weak], [2, day + 11, true]);
assert.strictEqual(F.pickRound(list, s, day + 11)[0].id, id);
assert.strictEqual(F.pickRound(list, s, day + 11, true).length, 1);
assert.strictEqual(F.question(list[0], 1, 0).en, list[0].chunk[0]);
assert(F.question(list[0], 3, 0).scene);
// p6〜p8 の記録を読んでも、日付や段階がこわれない
const mem = {}; global.localStorage = { getItem: k => mem[k] || null, setItem: (k, v) => { mem[k] = v; } };
mem[F.KEY] = JSON.stringify({ v: 1, sv: 2, cards: { [id]: { lv: 3, s: 2, due: 50, n: 3, weak: false }, 'pt-tell-about': { lv: 2, s: 0, due: 50, n: 0 } } });
const got = F.load(); assert.strictEqual(got.cards[id].step, 1); assert(got.cards['pt-tell-about'], 'ほかの練習の記録も残る');
assert.strictEqual(F.answer(got, id, true, 50).due, 64); F.save(got); assert.strictEqual(F.load().cards[id].step, 2);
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
