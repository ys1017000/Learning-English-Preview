// ユニット02の見直しと、試作（be late / run late）の決まり
const assert = require('assert'), fs = require('fs'); global.window = {}; let mem = {}; global.localStorage = { getItem: k => mem[k] ?? null, setItem: (k, v) => { mem[k] = v; } }; window.localStorage = localStorage;
const load = f => (0, eval)(fs.readFileSync(__dirname + '/' + f + '.js', 'utf8'));
['learning-course-data', 'learning-course-expansion', 'learning-course-more', 'learning-course-scenes', 'learning-course-explain'].forEach(load);
const D = window.LEARNING_COURSE_DATA, before = JSON.stringify(D.units[1].targets.map(t => t.examples.map(q => [q.id, q.en]))), u1 = JSON.stringify(D.units[0].targets), n1 = D.coreGroups.length;
['learning-course-kit', 'learning-course-u02', 'learning-course-engine', 'learning-flash', 'learning-ledger', 'learning-next'].forEach(load);
const L = window.LEARNING_COURSE, F = window.LEARNING_FLASH, day = 21000, U = 'u02t', T = D.byId('be-late'); let x = 7; const rng = () => (x = (x * 1664525 + 1013904223) >>> 0) / 4294967296;
assert.strictEqual(JSON.stringify(D.units[0].targets), u1);                                         // ユニット01は変わらない
JSON.parse(before).forEach((t, i) => t.forEach(([id, en], k) => assert.deepStrictEqual([D.units[1].targets[i].examples[k].id, D.units[1].targets[i].examples[k].en], [id, en])));   // 番号も英文も同じ
const G = D.coreGroups.slice(n1); assert.strictEqual(G.length, 3); G.forEach(g => { assert.deepStrictEqual([g.basic.length, g.applied.length], [5, 10]); g.basic.forEach(s => assert(T.examples[s].en.includes(T.examples[s].coreGap))); g.all.forEach(s => assert(T.examples[s].scene && /late/.test(T.examples[s].en), T.examples[s].en)); });
const all = T.examples.map(q => D.normalise(q.en)); assert.strictEqual(new Set(all).size, all.length); const u01 = new Set(D.units[0].targets.flatMap(t => t.examples.map(q => D.normalise(q.en)))); assert(!all.some(e => u01.has(e)));
[...D.means, ...T.examples.filter(q => q.distractors)].filter(q => q.target === 'be-late').forEach(q => assert.strictEqual(new Set([q.ja, ...q.distractors]).size, 3));
D.contrasts.filter(c => c.target === 'be-late').slice(2).forEach(c => assert.strictEqual(c.options.filter(o => o.correct).length, 2));
// 全部の段階で、同じ問題のくり返しなしに出る
const P = (m, s, st = L.empty()) => L.plan(m, s, st, rng, day, U), want = { expression: { learn: 1, mean: 5, contrast: 5, recall: 9, build: 6, test: 30 }, speaking: { fast: 6, 'core-speak': 3, nuance: 2, listen: 5, react: 2, transfer: 5, combine: 2, extend: 2, check: 4 } };
for (const m in want) { const ids = L.stagesFor(m, U).map(s => s[0]); for (const s in want[m]) { assert(ids.includes(s), m + s + ids); const a = P(m, s); assert.strictEqual(a.length, want[m][s], m + ' ' + s + ' ' + a.length); assert.strictEqual(new Set(a.map(i => (i.ab || '') + i.kind + i.slot)).size, a.length); assert(a.every(i => i.target === 'be-late' && L.valid(i))); } }
assert.strictEqual(L.plan('related', 'be-late-run-10', L.empty(), rng, day, U).length, 10);
{ const t = P('expression', 'test'); ['mean', 'nuance', 'form', 'listen', 'speed', 'apply'].forEach(ab => assert.strictEqual(t.filter(i => i.ab === ab).length, 5)); }
// 関連表現を種類で選ぶ
for (const [k, n] of Object.entries({ collocation: 1, pattern: 1, preposition: 1, nuance: 1 })) { const g = L.typeGroups(k, 'u01').map(x => x.id); assert(g.length >= n); for (const c of [5, 10]) { const s = 'type-' + k + '-' + c; assert(L.validStage('related', s)); const a = L.plan('related', s, L.empty(), rng, day, 'u01'); assert.strictEqual(a.length, c); assert(a.every(i => g.includes(i.group) && L.valid(i))); assert.strictEqual(new Set(a.map(i => i.target + i.slot)).size, c); } }
assert(!L.validStage('related', 'type-other-5'));
// 並び替えの正解と別の順番
T.examples.filter(q => q.chunks).forEach(q => { const o = L.orderTiles(q); assert.strictEqual(L.orderResult(q, o, o.map(i => i.i)), 'best'); q.alts.forEach(a => assert.strictEqual(L.orderResult(q, o, a), 'alt')); });
// いまのユニット02と、ユニット01の瞬発カード・記録帳は変わらない
assert.deepStrictEqual([L.stepsFor('expression', 'u02'), L.groupsFor('u02').length, L.plan('expression', 'mean', L.empty(), rng, day, 'u02').length], [null, 0, 0]);
assert.strictEqual(F.cards(D).length, 29); assert.deepStrictEqual(F.cards(D, U).map(c => [c.sentences.length, c.applied.length]), [[5, 10], [5, 10], [5, 10]]);
assert(!JSON.stringify(window.LEARNING_NEXT.goals()).includes('be-late'));
console.log('learning-course-u02 OK：be late の文 ' + T.examples.length + '・組み合わせ ' + G.length);
