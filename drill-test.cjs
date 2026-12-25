// 入れかえ練習：教材の形・くり返し・復習
const assert = require('assert'), fs = require('fs'); global.window = globalThis; const mem = {}; global.localStorage = { getItem: k => mem[k] ?? null, setItem: (k, v) => { mem[k] = v; } };
['learning-flash', 'drill-func', 'drill-verbs', 'drill-engine'].forEach(f => (0, eval)(fs.readFileSync(__dirname + '/' + f + '.js', 'utf8')));
const E = window.DRILL, day = 21000; let x = 3; const r = () => (x = (x * 1664525 + 1013904223) >>> 0) / 4294967296, all = new Set();
E.S.forEach(s => { assert(s.frames.length === 3 && s.pieces.length === 6 && s.diff && /^[a-z]+$/.test(s.id)); [0, 1, 2].forEach(k => [0, 1, 2, 3, 4, 5].forEach(n => { const q = E.make(s, k, n); assert(!/[{}]|undefined/.test(q.en + q.ja), q.en + q.ja); assert(/^[A-Z].*[.?]$/.test(q.en), q.en); assert(q.piece && q.en.toLowerCase().includes(q.piece.toLowerCase()), q.en); assert(!all.has(q.en), q.en); all.add(q.en); }));
  [0, 1, 2, 3, 4, 5].forEach(n => assert(new Set([0, 1, 2].map(k => E.make(s, k, n).ja)).size === 3, '和訳が同じ ' + s.id + n)); });
const s = E.S[0], play = (q, bad = () => false) => { const seen = [], first = {}; let g = 0; while (q.length && g++ < 60) { const c = q[0], ok = !(bad(c) && !c.again && !c.last); E.ids(c).forEach(id => { if (!(id in first)) { first[id] = ok; E.record(id, ok, day); } }); seen.push(c); q = E.after(q, ok); } assert(!q.length); return seen; };
assert.strictEqual(E.next(E.load()).time.id, 1); let a = play(E.queue(E.load(), s, 1, r)); assert.strictEqual(a.length, 12); assert([0, 1, 2, 3].every(n => a.filter(q => q.n === n && !q.read).length === 2 && a.filter(q => q.n === n && q.read).length === 1), '言う2回・読む1回'); assert(a.every(q => !('hint' in q)) && a.slice(8).every(q => !q.show && !q.kana), '部品は見せない。最後は型もカタカナも見せない'); assert.strictEqual(E.next(E.load()).time.id, 2);
a = play(E.queue(E.load(), s, 2, r), q => q.k === 2); assert(a.filter(q => q.k === 2).length > 4, 'まだ は、くり返す'); assert.strictEqual(E.next(E.load()).time.id, 3); a = play(E.queue(E.load(), s, 3, r)); assert(a.length === 8 && E.progress(E.load(), s).all); assert.strictEqual(E.next(E.load()).set.id, E.S[1].id);
play(E.queue(E.load(), E.S[1], 1, r)); play(E.queue(E.load(), E.S[1], 2, r)); assert(E.queue(E.load(), E.S[1], 3, r).some(q => q.old && q.set === s.id), '前の組もまざる');
// 復習：次の日に出る。苦手が先。同じ文を2回出さない。ちがう部品で
let v = E.review(E.load(), day + 1, r); assert(v.list.length === 12 && new Set(v.list.map(q => q.en)).size === 12); assert(v.list.some(q => q.set === s.id && q.k === 2)); assert.strictEqual(E.review(E.load(), day, r).list.length, 0);
{ const st = E.load(), id = E.fid(s, 0); E.record(id, true, day + 1); assert.strictEqual(E.load().cards[id].due, day + 4); E.record(id, true, day + 4); assert.strictEqual(E.load().cards[id].due, day + 11); assert(Object.keys(st.cards).every(k => k.startsWith('d.'))); }
// 2割・1割の表現
assert(new Set(E.X.map(x => x.id)).size === E.X.length && new Set(E.S.map(x => x.id)).size === E.S.length);
E.X.forEach(x => { assert(x.pieces.length === 3); [0, 1, 2].forEach(n => { const q = E.make(x, 0, n); assert(!/[{}]|undefined/.test(q.en + q.ja) && /^[A-Z].*[.?]$/.test(q.en) && q.en.includes(q.piece) && !all.has(q.en), q.en); all.add(q.en); }); });
{ const c = [0, 0, 0]; for (const sx of E.S) for (const tt of [1, 2, 3]) E.lesson({ cards: {} }, sx, tt, r).filter(q => !q.read).forEach(q => c[q.tier === 2 ? 1 : q.tier === 1 ? 2 : 0]++); const n = c[0] + c[1] + c[2], p = c.map(v => v / n); console.log('割合', p.map(v => Math.round(v * 100)).join(':')); assert(p[0] > .66 && p[0] < .76 && p[1] > .15 && p[1] < .23 && p[2] > .07 && p[2] < .13, p); }
{ const st = E.load(), a1 = E.extras(st, r); assert(a1.length === 3 && a1[0].x === a1[1].x && a1[0].en !== a1[1].en); play(a1); assert(E.extras(E.load(), r)[0].x !== a1[0].x, '次は新しい表現'); const v2 = E.review(E.load(), day + 1, r).list; assert(v2.length === 12 && v2.filter(q => q.tier === 2).length === 1 && v2.filter(q => q.tier === 1).length === 1); }
// 前からある「言いかえ・反対」の教材（swap-data.js）と、名前をぶつけない
assert(/window\.SWAP = \{/.test(fs.readFileSync(__dirname + '/swap-data.js', 'utf8')) && !window.SWAP);
console.log('drill OK：組 ' + E.S.length + '・型 ' + E.S.length * 3 + '・文 ' + all.size);
