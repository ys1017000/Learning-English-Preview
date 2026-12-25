// 今日の学習の進み方：範囲・順番・能力を混ぜないこと（T-14、A-10）
const assert = require('assert'), fs = require('fs'); global.window = globalThis; const mem = {}, ses = {}; const box = m => ({ getItem: k => m[k] ?? null, setItem: (k, v) => { m[k] = v; } }); global.localStorage = box(mem); global.sessionStorage = box(ses);
const load = f => (0, eval)(fs.readFileSync(__dirname + '/' + f + '.js', 'utf8'));
['learning-course-data', 'learning-course-expansion', 'learning-course-more', 'learning-course-scenes', 'learning-course-explain', 'learning-course-kit', 'learning-course-u02', 'learning-course-engine', 'learning-flash', 'learning-ledger', 'learning-ai-record', 'learning-plan', 'learning-daily'].forEach(load);
const L = window.LEARNING_COURSE, P = window.LEARNING_PLAN, F = window.LEARNING_FLASH, T = window.LEARNING_DAILY, D = window.LEARNING_COURSE_DATA, mon = 20808 + ((7 - (20808 + 3) % 7) % 7), sat = mon + 5;
const reset = (fin = []) => { Object.keys(mem).forEach(k => delete mem[k]); Object.keys(ses).forEach(k => delete ses[k]); const s = L.empty(); fin.forEach(k => { s.finished[k] = { day: mon - 3, total: 1, ok: 1 }; }); L.save(s); };
const spend = (day, cat, sec) => { const p = P.load(); P.addTime(p, day, cat, sec); P.save(p); }, nx = d => { const n = T.next(T.state(d)); return n && [n.row.id, n.name]; };
// 復習の範囲：時間と種類で決まる。1問は必ず出す
assert(T.scope(Array(99).fill('mean'), 1200).n > 2 * T.scope(Array(99).fill('transfer'), 1200).n); assert.strictEqual(T.scope(['transfer'], 5).n, 1); assert.strictEqual(T.scope([], 1200).n, 0); assert(T.size(Array(99).fill('mean'), 1200) === 24 && T.size(Array(99).fill('transfer'), 1200) === 8 && T.size(['mean'], 0) === 4);
for (const k of Object.values(L.abilityKinds).flat()) assert(T.SEC[k], k);
// 平日の順番
reset(); assert.deepStrictEqual(nx(mon)[0], 'expr'); spend(mon, 'expr', 900); assert.deepStrictEqual(nx(mon), ['speak', '瞬発カード']); T.skip('flash', mon); assert.strictEqual(nx(mon)[0], 'speak'); assert.notStrictEqual(nx(mon)[1], '瞬発カード'); spend(mon, 'speak', 900); assert.strictEqual(nx(mon), null, '復習がなければ終わり');
// 「ここまで」は、その日だけ
T.skip('expr', mon); assert.deepStrictEqual(T.skips(mon + 1), []);
// 瞬発カード：目安を過ぎたら、コースの練習へ
reset(); spend(mon, 'expr', 900); for (let i = 0; i < 3; i++) P.flashSet(mon); assert.notStrictEqual(nx(mon)[1], '瞬発カード');
// 能力を混ぜない：発話を終えても、聞き取り・理解の段階は終わらない
const E = ['learn', 'mean', 'contrast', 'recall', 'build'].map(x => 'expression:' + x), at = () => T.where('expression', L.load(), L.currentUnit(L.load())).n + 1;
reset(['speaking:fast']); assert.strictEqual(at(), 1); reset(E.concat('speaking:fast', 'speaking:transfer')); assert.strictEqual(at(), 4); reset(E.concat('speaking:listen', 'speaking:sound')); assert.strictEqual(at(), 5); reset(E.concat('speaking:listen')); assert.strictEqual(at(), 4);
// 見るだけでは、学習の記録を変えない
{ const a = JSON.stringify(mem); T.state(mon); T.next(T.state(mon)); T.html(); const b = JSON.parse(JSON.stringify(mem)); assert.strictEqual(JSON.stringify(mem[L.key]), JSON.stringify(JSON.parse(a)[L.key])); assert(!mem[F.KEY]); }
// 今日出た英文は、瞬発カードと関連表現でくり返さない（ほかの文があるとき）
{ const c = F.cards(D)[4], r = { lv: 2, n: 0, ok: ['c'], due: mon, step: 0 }, k = F.nextKey(c, r), id = F.byKey(c, k).id, z = F.freshKey(c, r, new Set([id])); assert.notStrictEqual(z, k); assert.strictEqual(z[0], k[0]); assert.strictEqual(F.freshKey(c, r, new Set(c.sentences.map(q => q.id))), k); assert.strictEqual(F.freshKey(c, r, new Set()), k); }
{ const s = L.empty(), items = L.plan('related', 'all-5', s, () => .3, mon, 'u01'); s.sessions['related:all-5'] = { revision: L.revision, items, pos: 5, results: [], complete: true }; s.finished['related:all-5'] = { day: mon }; const did = L.practised(s, mon); assert.strictEqual(did.size, 5); assert(!L.plan('related', 'all-20', s, () => .3, mon, 'u01').some(i => did.has(i.target + '-' + i.slot))); assert.strictEqual(L.practised(s, mon + 1).size, 0); }
// 土日：習ったものがなくても、行き止まりにならない
reset(); assert.strictEqual(nx(sat)[0], 'flash'); T.skip('flash', sat); assert.strictEqual(nx(sat)[0], 'apply');
console.log('learning-daily OK');
