// 教材のファイルを書くだけで、新しいユニットが全部の段階に出ること（画面・出題の処理は足さない）
const assert = require('assert'), fs = require('fs'); global.window = globalThis; const mem = {}; global.localStorage = { getItem: k => mem[k] ?? null, setItem: (k, v) => { mem[k] = v; } };
const load = f => (0, eval)(fs.readFileSync(__dirname + '/' + f + '.js', 'utf8'));
['learning-course-data', 'learning-course-expansion', 'learning-course-more', 'learning-course-scenes', 'learning-course-explain', 'learning-course-kit', 'learning-course-u02'].forEach(load);
const D = window.LEARNING_COURSE_DATA, day = 21000; let x = 5; const rng = () => (x = (x * 1664525 + 1013904223) >>> 0) / 4294967296;
// 見本のユニット（試験の中だけ）：2表現
D.addUnit({ id: 'u99', title: '見本', goal: '試験用' });
const N = n => Array.from({ length: n }, (_, i) => i), word = i => 'zq' + String.fromCharCode(97 + Math.floor(i / 26) % 26) + String.fromCharCode(97 + i % 26);
[['kit-one', 'kit one', 0], ['kit-two', 'kit two', 300]].forEach(([id, en, o]) => {
  D.addTarget('u99', { id, en, ja: '見本' + id });
  const S = (n, k) => N(n).map(i => ['場面' + k + i, '訳' + k + i + id, 'I ' + en + ' ' + k + ' ' + word(i + o) + '.', en]), tri = (k, i) => ['正' + k + i, '誤' + k + i, '別' + k + i];
  D.install(id, {
    base: S(3, 'base'), recall: S(4, 'recall'), fast: S(4, 'fast').map(r => r.slice(0, 3)), check: S(2, 'check').map(r => r.slice(0, 3)),
    groups: ['ga', 'gb'].map(g => ({ id: g, en: en + ' ' + g, ja: '組' + g, card: [en + ' ' + g, '組' + g + id, ['collocation']], basic: S(5, g + 'b'), applied: S(10, g + 'a').map(r => r.slice(0, 3)) })),
    orders: S(4, 'recall').slice(0, 3).map(r => [r[2].split(' '), []]),
    means: N(3).map(i => ['場面', 'Mean ' + en + ' ' + word(i + o), ...tri('m', i), '説明']),
    sounds: [{ feature: id === 'kit-one' ? 'newlink' : 'newweak', group: id === 'kit-one' ? 'link' : 'weak', name: '新しい音', note: '説明', items: N(3).map(i => ['場面', 'Sound [' + word(i + o) + '] ' + en + '.', ...tri('s', i), 'サウンド']) }],
    contrasts: N(2).map(i => ['場面', '伝えること' + i, [['Good ' + en + ' ' + word(i + o) + '.', '訳', '○', true], ['Bad ' + word(i + o) + '.', '訳', '×']]]),
    nuances: N(3).map(i => ['場面', '伝えること' + i, 'Nuance ' + en + ' ' + word(i + o) + '.', '訳', 'Other ' + word(i + o) + '.', '訳2', '説明']),
    listens: N(3).map(i => ['場面', 'Listen ' + en + ' ' + word(i + o) + '.', ...tri('l', i), '助言']),
    reacts: N(3).map(i => ['場面', 'Audio ' + word(i + o) + '?', '相手の訳', 'React ' + en + ' ' + word(i + o) + '.', '訳r' + i]),
    transfers: N(3).map(i => ['場面', '伝えること' + i, 'Transfer ' + en + ' ' + word(i + o) + '.', '訳t' + i, '助言']),
    combine: N(3).map(i => ['場面', en, 'ヒント', '一', 'One ' + en + ' ' + word(i + o) + '.', '二', 'Two ' + word(i + o) + '.', '助言']), extend: N(3).map(i => ['場面', en, 'ヒント', '一', 'Ext ' + en + ' ' + word(i + o) + '.', '二', 'Then ' + word(i + o) + '.', '助言']),
    explain: { points: [['key', '要点']] }
  });
});
['learning-course-engine', 'learning-flash', 'learning-ledger', 'learning-next'].forEach(load);
const L = window.LEARNING_COURSE, F = window.LEARNING_FLASH, G = window.LEARNING_LEDGER, X = window.LEARNING_NEXT, U = 'u99';
// 表現力・発話力の全部の段階が、ユニット01と同じ並びで出る
for (const m of ['expression', 'speaking']) { const ids = u => L.stagesFor(m, u).map(s => s[0]); assert.deepStrictEqual(ids(U), ids('u01')); assert.deepStrictEqual(L.stepsFor(m, U), L.stepsFor(m, 'u01'));
  ids(U).forEach(s => { const p = L.plan(m, s, L.empty(), rng, day, U); assert(p.length, m + ' ' + s + ' が空'); assert(p.every(i => i.target.startsWith('kit-')), m + ' ' + s + ' にほかのユニットが混ざる'); }); }
['sound-link', 'sound-weak'].forEach(s => assert(L.plan('speaking', s, L.empty(), rng, day, U).length, s));
// 関連表現・種類・瞬発カード（ユニット01のあとに続く）
assert(L.plan('related', 'kit-one-5', L.empty(), rng, day, U).length === 5); assert.strictEqual(L.typeGroups('collocation', U).length, 4);
assert.deepStrictEqual(F.cards(D, U).map(c => [c.sentences.length, c.applied.length]), N(4).map(() => [5, 10])); const all = F.cards(D); assert.strictEqual(all.length, 33); assert(!all.some(c => c.target === 'be-late'));
{ const p = F.pickRound(all, F.empty(), day, false, 3).map(c => c.target); assert.strictEqual(p.length, 3); assert(!p.some(t => t.startsWith('kit-')), '新しいカードは前のユニットから：' + p); }
// いまのユニット：前から順。終わったら次へ。試作と、準備のできていないユニットは飛ばす
const s = L.empty(); assert.strictEqual(L.currentUnit(s).id, 'u01'); assert.deepStrictEqual(L.nextStage('expression', s), { unit: 'u01', id: 'learn', name: L.stagesFor('expression', 'u01')[0][1], open: false, again: false });
const finish = u => ['expression', 'speaking'].forEach(m => L.stagesFor(m, u).forEach(t => { s.finished[L.sk(m, t[0], u)] = 1; })); finish('u01'); assert.strictEqual(L.currentUnit(s).id, U); assert.strictEqual(L.nextStage('speaking', s).unit, U); finish(U); assert.strictEqual(L.currentUnit(s).id, U); assert(L.nextStage('expression', s).again);
// 記録帳：いまはユニット01だけ。対象にしたときは、番号の頭がそのユニットになる
assert.deepStrictEqual(D.ledgerUnits().map(u => u.id), ['u01']); assert(!JSON.stringify(X.goals()).includes('kit-')); const n1 = JSON.stringify(X.goals());
const last = D.units[D.units.length - 1]; last.ledger = true; const g = X.goals(); assert(g.mean.includes('u99.kit-one') && g.speed.includes('u99.kit-one-ga') && g.listen.includes('u99.sound-newlink')); assert.strictEqual(G.fromFlash('kit-one-ga', 1, null, true, true, day).item, 'u99.kit-one-ga'); assert.strictEqual(G.fromFlash('ask-for', 1, null, true, true, day).item, 'u01.ask-for'); last.ledger = false; assert.strictEqual(JSON.stringify(X.goals()), n1);
// まちがいは、読み込んだときに止まる
assert.throws(() => D.addTarget('u99', { id: 'kit-one', en: 'x', ja: 'x' }), /同じ表現/); assert.throws(() => D.install('kit-one', { base: [['場面', '訳', 'I kit one base zqaa.']] }), /同じ英文/); assert.throws(() => D.install('kit-one', { recall: [['場面', '訳', 'New sentence here.', 'zzz']] }), /空欄/); assert.throws(() => D.install('kit-one', { means: [['場面', 'E', 'あ', 'あ', 'い']] }), /選択肢/);
console.log('learning-course-kit OK：教材だけで新しいユニットの全段階');
