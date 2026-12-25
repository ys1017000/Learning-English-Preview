// 会話から学ぶ：教材の形・進み方・記録の互換
const assert = require('assert'), fs = require('fs'); global.window = globalThis; const mem = {}; global.localStorage = { getItem: k => mem[k] ?? null, setItem: (k, v) => { mem[k] = v; } };
const load = f => (0, eval)(fs.readFileSync(__dirname + '/' + f + '.js', 'utf8'));
['learning-course-data', 'learning-course-expansion', 'learning-course-more', 'learning-course-kit', 'learning-course-u02', 'learning-course-engine', 'learning-flash', 'learning-ledger', 'deep-data', 'deep-engine'].forEach(load);
const D = window.DEEP_DATA, E = window.DEEP, F = window.LEARNING_FLASH, day = 21000;
// 教材
const ids = new Set();
D.LESSONS.forEach(l => {
  assert(['core', 'need'].includes(l.freq) && l.title && l.can && l.theme); assert(l.talk.filter(t => t[0] === 'me').length >= 3); l.talk.forEach(t => assert(t[1] && t[2])); l.talk.filter(t => t[0] === 'me').forEach(t => assert(t[3], '別の言い方 ' + t[1])); assert(l.ask.opts[l.ask.ok]);
  l.compare.forEach(c => { assert(new Set(c.rows.map(r => r[1])).size === c.rows.length, '和訳が同じ'); c.pick.forEach(p => { assert(p[1].length && p[1].every(i => c.rows[i]) && p[2]); }); });
  const own = new Set(l.parts); l.parts.forEach(p => { assert(D.PARTS[p], p); assert(l.joins.some(j => j[4].includes(p)), '使わない部品 ' + p); });
  l.joins.forEach(j => { assert(j[4].length); j[4].forEach(p => { assert(own.has(p), l.id + j[0] + p); assert(j[2].toLowerCase().includes(D.PARTS[p][0].toLowerCase()), j[2] + ' に ' + p); }); });
  // 長いつなぎの部品は、短い・中くらいのつなぎか、部品の段階で先に出ている
  l.other.forEach(o => assert(!l.joins.some(j => j[2] === o[1]), '初めてではない ' + o[1])); l.hear.forEach(h => { assert(new Set([h[2], h[3], h[4]]).size === 3); assert(!l.joins.some(j => j[2] === h[1])); });
  const S = E.steps(l), jo = S.filter(s => s.kind === 'build'); S.forEach(s => { const a = E.items(l, s.id); assert(a.length && a.length <= 8, l.id + s.id + a.length); a.filter(x => x.kind !== 'part').forEach(i => { assert(!ids.has(i.id), i.id); ids.add(i.id); }); assert(E.minutes({ cards: {} }, l, s.id) <= 3, '長すぎる ' + l.id + s.id + E.minutes({ cards: {} }, l, s.id)); });
  jo.forEach(s => assert(s.joins.length, l.id + s.id + ' につなぎがない')); assert.strictEqual(jo.flatMap(s => s.joins).length, l.joins.filter(j => j[1] < 3).length, '出ないつなぎ'); assert.strictEqual(S.flatMap(s => s.swap || []).length, l.other.length, '出ない入れかえ'); l.other.forEach(o => assert(o[4], '新しい部品の説明 ' + o[1]));
});
assert.strictEqual(D.LESSONS.filter(l => l.freq === 'need').length / D.LESSONS.length, .2);
// 場面と、使う語
D.LESSONS.forEach(l => { const ids2 = l.joins.map(j => j[0]).concat(l.other.map(o => o[0])); assert.deepStrictEqual(Object.keys(D.SCENES[l.id]).sort(), ids2.slice().sort()); ids2.forEach(i => assert(D.SCENES[l.id][i].length > 5)); });
Object.entries(D.NEAR).forEach(([p, [n, cue]]) => { assert(D.PARTS[p] && n, p); assert(E.near(E.partItem(p)).length === 1); assert(new RegExp('\\b' + cue + '\\b', 'i').test(D.PARTS[p][0]), p + ' の使う語 ' + cue); });
// 進み方：順番、部品は言えるまで、つなぎの前に部品へ戻る
const L = D.LESSONS[0], S = E.steps(L).map(s => s.id), all = (s, ok = true) => E.items(L, s).forEach(i => E.record(i.id, ok, day)), step = () => E.progress(E.load(), L).step.id;
assert.deepStrictEqual(S, ['cmp0', 'cmp1', 'b0', 'b1', 'b2', 'long', 'hear', 'use']); assert.strictEqual(E.nextLesson(E.load()).id, 'words'); assert.strictEqual(step(), 'cmp0'); all('cmp0', false); all('cmp1'); assert.strictEqual(step(), 'b0');
E.items(L, 'b0').forEach((i, n) => E.record(i.id, n > 0, day)); assert.strictEqual(step(), 'b0', '言えない部品が残る'); assert.deepStrictEqual(E.queue(E.load(), L, 'b0').map(x => x.item.part), ['i-dont-know']);
{ const q = E.queue(E.load(), L, 'b1'); assert.strictEqual(q.filter(x => x.item.part === 'i-dont-know' && x.back).length, 1); assert(q.findIndex(x => x.item.part === 'i-dont-know') < q.findIndex(x => (x.item.parts || []).includes('i-dont-know'))); }
{ const h = {}; let q = ['a', 'b', 'c'].map(id => ({ item: { id, kind: 'part' } })).concat({ item: { id: 'J', kind: 'join', lv: 1 } }); q = E.after(q, true, h); assert.deepStrictEqual(q.map(x => x.item.id), ['b', 'c', 'a', 'J']); q = E.after(q, false, h); assert.deepStrictEqual(q.map(x => x.item.id), ['c', 'a', 'b', 'J']); let n = 0; while (q.length && n++ < 50) q = E.after(q, true, h); assert(!q.length && n < 12); }
{ const j = E.items(L, 'long')[0], q = E.after([{ item: j }], false, {}, ['how-i-feel']); assert.deepStrictEqual(q.map(x => x.item.id), ['d.part.how-i-feel', j.id]); assert(q[0].back && q[1].again); }
// 「まだ」の部品も、くり返して言えたら次へ進める。苦手の印と、次の日の復習は残る
E.record('d.part.i-dont-know', true, day); { const c = E.load().cards['d.part.i-dont-know']; assert(E.ready(E.load(), 'd.part.i-dont-know') && c.weak === true && c.due === day + 1); } assert.strictEqual(step(), 'b1');
// 部品は会話をまたいで使い回す
S.slice(3).forEach(s => all(s)); assert(E.progress(E.load(), L).all); assert.strictEqual(E.nextLesson(E.load()).id, 'get'); assert(E.ready(E.load(), 'd.part.how-you-feel') && D.LESSONS[3].parts.includes('how-you-feel'));
// 能力を混ぜない：比べる・聞く・言うは、別の記録
{ const c = E.load().cards; assert(c['d.cmp.words.0-0'].weak && !c['d.part.how-i-feel'].weak); }
// 復習：いまと同じ間隔。時間で区切り、苦手が先
{ const c = E.load().cards['d.join.words.b1']; assert.strictEqual(c.due, day + 1); E.record('d.join.words.b1', true, day + 1); assert.strictEqual(E.load().cards['d.join.words.b1'].due, day + 4); const r = E.review(E.load(), day + 1); assert(r.list.length < r.total && r.sec <= 120); assert(r.list[0].item.kind === 'cmp'); assert(!r.list.some(x => ['seen', 'free'].includes(x.item.kind))); }
// 前の仕組みとの互換：瞬発カードの一覧・出題・やりかけの回は変わらない
{ const list = F.cards(window.LEARNING_COURSE_DATA), s0 = F.load(), a = F.summary(list, s0, day); assert.strictEqual(a.started, 0); assert(F.pickRound(list, s0, day, false, 3).every(c => !c.id.startsWith('d.'))); assert.strictEqual(s0.v, 1); Object.values(s0.cards).forEach(r => assert(Number.isInteger(r.lv) && Number.isInteger(r.due) && Array.isArray(r.ok)));
  const G = window.LEARNING_LEDGER, T = window.LEARNING_COURSE_DATA.ledgerUnits().flatMap(u => u.targets.map(t => t.id)); G.open(T, day); const x = G.compare(day); assert.strictEqual(x.flash.old, x.flash.now); E.record('d.part.how-i-feel', true, day + 3); const y = G.compare(day); assert.strictEqual(y.flash.old, x.flash.old, '記録帳の照合に混ざらない'); assert(!Object.keys(G.load().skills).some(k => k.includes('d.'))); }
assert(E.match("I dont know how to explain it", "I don't know how to explain it.") > .7 && E.match('hello', 'I want to tell you.') === 0 && E.match("I can not find the right words", "I can't find the right words.") === 1);
console.log('deep OK：会話 ' + D.LESSONS.length + '・部品 ' + Object.keys(D.PARTS).length + '・問題 ' + ids.size);
