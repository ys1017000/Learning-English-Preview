'use strict';
const assert = require('assert');
global.window = globalThis;
require('./learning-flash-data.js'); require('./learning-flash.js');
const F = window.LEARNING_FLASH, T = window.LEARNING_FLASH_DATA;
const list = F.cards(T), of = k => list.filter(c => c.kind === k);

// 教材：数・idの重複・形
assert.deepStrictEqual(F.KINDS.map(k => of(k.id).length), [26, 19, 6, 6, 6, 6, 6, 6]);
assert.strictEqual(new Set(list.map(c => c.id)).size, list.length);
of('pattern').concat(of('form'), of('long')).forEach(c => { assert(c.label && c.mean && c.model.length === 2 && c.rev.length >= 1 && c.scene.length >= 1, c.id); });
of('pattern').concat(of('form')).forEach(c => assert.strictEqual(c.qs.length, 3, c.id));
of('nuance').forEach(c => c.qs.forEach(q => { assert(q.opts.length === 2 && q.ok.length >= 1 && q.why, c.id); }));
of('listen').forEach(c => { assert(c.items.length === 3); c.items.forEach(x => x.sound.forEach(s => assert(x.en.toLowerCase().includes(s[0]), x.en + ' / ' + s[0]))); });
// コロケーション：文（主語から始まるもの）や、中身を入れ替える文型を入れない。どの例文にも、その組み合わせの語が入る
of('colloc').forEach(c => {
  assert(!/^(i|you|he|she|it|we|they)\b/i.test(c.chunk[0]), c.id + '：文になっている');
  assert(!/\b(what|how|where|that)\b (to|he|she|you|it|i)\b/i.test(c.chunk[0]), c.id + '：文型');
  assert(c.ex.length === 3 && c.ex.every(q => q.length === 3 && new RegExp('\\b' + c.word + '(s|es)?\\b', 'i').test(q[1])), c.id);
});
of('pattern').forEach(c => { const v = { tell: 'tell|told', say: 'said|say', buy: 'buy|bought', make: 'make|made' }[c.verb] || c.verb; c.qs.concat(c.rev, c.scene, [c.model]).forEach(q => assert(new RegExp('\\b(' + v + ')', 'i').test(q[1]), c.id + ': ' + q[1])); });
// 別の日の復習は、初めての日とちがう英文
for (const k of ['pattern', 'form', 'long']) of(k).forEach(c => {
  const first = (c.qs || c.steps).map(q => q[q.length - 1]).concat(c.model[1]);
  c.rev.concat(c.scene).forEach(q => assert(!first.includes(q[1]), c.id + ': ' + q[1]));
});

// 新しく覚える
const s = F.empty(), wed = 20811; // 2026-12-24 は木曜
assert.strictEqual(new Date(wed * 86400000).toISOString().slice(0, 10), '2026-12-24');
assert(!F.isWeekend(wed) && !F.isWeekend(wed + 1) && F.isWeekend(wed + 2) && F.isWeekend(wed + 3) && !F.isWeekend(wed + 4));
const col = F.planNew('colloc', list, s);
assert.deepStrictEqual(F.SHOW, ['colloc'], '画面に出すのはコロケーションだけ');
assert.strictEqual(col.steps.map(x => x.view[0]).join(''), 'sssaaasssaaa', '3枚見る→3枚言う、を2回');
assert.strictEqual(col.steps.filter(x => x.score).length, 6, '言うのは6問');
for (const id of col.ids) assert(col.steps.findIndex(x => x.id === id && x.view === 'see') < col.steps.findIndex(x => x.id === id && x.view === 'ask'), '先に答えを見る');
for (const k of ['pattern', 'nuance', 'form', 'long', 'talk', 'listen']) { const p = F.planNew(k, list, s); assert.strictEqual(p.steps[0].view, 'see', k + '：先に見る'); assert(!p.again); }
assert.strictEqual(F.planNew('form', list, s).steps[1].view, 'order');

// 記録と間隔：1・3・7・14・30・60・90・120・180日
const a = F.empty(), id = 'pt-tell-about'; F.learn(a, id, false, 100);
assert.deepStrictEqual(a.cards[id], { lv: 2, s: 0, due: 101, n: 0, weak: false });
let day = 101; const gaps = [];
for (let i = 0; i < 10; i++) { F.answer(a, id, true, day); gaps.push(a.cards[id].due - day); day = a.cards[id].due; }
assert.deepStrictEqual(gaps, [3, 7, 14, 30, 60, 90, 120, 180, 180, 180]);
assert.strictEqual(F.answer(a, id, false, day, false, 2).due, day + 1); assert.strictEqual(a.cards[id].lv, 2); assert(a.cards[id].weak);
const b = F.empty(); F.learn(b, id, true, 100); F.answer(b, id, true, 101, true); assert.deepStrictEqual([b.cards[id].s, b.cards[id].due, b.cards[id].weak], [0, 102, true], 'ヒントありは間隔をのばさない');

// 平日は短い間隔だけ、7日以上は土日に。1週間残ったら平日でも出す
const w = F.empty(), ids = list.slice(0, 4).map(c => c.id);
w.cards[ids[0]] = { lv: 2, s: 0, due: wed, n: 0 }; w.cards[ids[1]] = { lv: 3, s: 2, due: wed, n: 2 }; w.cards[ids[2]] = { lv: 3, s: 3, due: wed - 7, n: 3 }; w.cards[ids[3]] = { lv: 3, s: 1, due: wed + 1, n: 1 };
assert.deepStrictEqual(F.dueSplit(list, w, wed).now.map(c => c.id).sort(), [ids[0], ids[2]].sort());
assert.deepStrictEqual(F.dueSplit(list, w, wed).later.map(c => c.id), [ids[1]]);
assert.strictEqual(F.dueSplit(list, w, wed + 2).now.length, 4);
const full = F.empty(); list.forEach(c => F.learn(full, c.id, false, wed - 1));
assert.strictEqual(F.planReview(of('colloc'), full, wed).length, 6); assert.strictEqual(F.planReview(of('colloc'), full, wed + 2).length, 6);
assert.strictEqual(new Set(F.planReview(list, full, wed).map(x => x.kind)).size, 6, '種類が増えたら混ぜて出す');
// どの段階・回数でも問題が作れる
list.forEach(c => [1, 2, 3].forEach(lv => [0, 1, 2, 5].forEach(n => { const q = F.reviewStep(c, { lv, n }); assert(q.view === 'listen' ? q.item && q.item !== c.items[0] : q.en && (q.ja || q.scene) && q.sec, c.id + lv); })));

// 前の版（v195-p5）の記録を引き継ぐ
const old = F.normalize({ v: 1, cards: { x: { lv: 2, step: 0, due: 5, n: 1, weak: false }, y: { lv: 3, step: 2, due: 9, n: 4, weak: false } } });
assert.deepStrictEqual([old.cards.x.s, old.cards.y.s, old.cards.x.due, old.sv], [0, 3, 5, 2]);
assert.strictEqual(F.normalize(JSON.parse(JSON.stringify(old))).cards.y.s, 3, '2回読んでも変わらない');
// 深い話題：前にやっていないほうを出す
const dp = F.empty(); assert.strictEqual(F.pickDeep(T, dp).id, 'dp-honest'); dp.deep['dp-honest'] = wed; assert.strictEqual(F.pickDeep(T, dp).id, 'dp-values');
console.log('learning-flash OK');
