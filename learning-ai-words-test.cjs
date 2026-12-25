/* 新しく覚える表現（C-38）の試験 */
const assert = require('assert'); let n = 0; const eq = (a, b, m) => { assert.deepStrictEqual(a, b, m); n++; };
global.window = global; let db = [['マイ単語・フレーズ', 'hang out', '遊ぶ', '前から']], ok = true;
global.EA = { CUSTOM_CAT: 'マイ単語・フレーズ', BASE_PHRASES: [['x', "I'm looking forward to seeing you.", '楽しみ', ''], ['x', 'Maybe later.', 'またあとで', '']], getCustomPhrases: () => db.map(x => x.slice()), saveCustomPhrases: l => { if (!ok) return false; db = l; return true; }, splitJa: ja => { const m = String(ja).match(/^(.*?)\s*（([^）]*)）\s*$/); return m ? { main: m[1], note: m[2] } : { main: ja, note: '' }; } };
require('./learning-course-data.js'); require('./learning-course-expansion.js'); require('./learning-course-more.js'); require('./learning-flash-data.js'); require('./learning-ai-words.js');
const W = LEARNING_AI_WORDS, weak = { weak: { a: { st: 'on', better: "I don't know why I like it" }, b: { st: 'off', better: 'call it a day' } } }, st = (en, kind = 'idiom') => W.look({ en, kind }, weak).state;
eq(st('hang out'), 'mine'); eq(st('hanging out with someone'), 'new'); eq(st('look forward to doing something'), 'have', '形がちがっても、教材にあると分かる'); eq(st('keep a promise', 'collocation') !== undefined, true);
eq(st("don't know why"), 'weak'); eq(st('call it a day'), 'new', '外した苦手は数えない'); eq(st('maybe', 'word'), 'new', '1語は、文に入っているだけでは重複としない'); eq(st('Maybe later', 'nuance'), 'have'); eq(st('looking forward', 'nuance'), 'new', 'ニュアンスは、丸ごと同じときだけ');
eq(st('give someone a hand'), 'have'); eq(st('it depends on something', 'pattern') !== undefined, true);
const x = { kind: 'collocation', en: 'catch up with someone', ja: '（久しぶりに）近況を話す', why: '久しぶりに会う人と話すとき（電話でもよい）。', example: "Let's catch up soon.", exampleJa: '近いうちに話そう。' };
eq(W.add(x), true); eq(db[0].length, 4); eq(db[1][3], '前から', '前からの単語は変わらない'); eq(W.add(x), false, '2回入れない'); eq(W.list(), [{ en: x.en, ja: '「久しぶりに」近況を話す', why: '久しぶりに会う人と話すとき「電話でもよい」。', example: "Let's catch up soon. 近いうちに話そう。", kind: 'collocation' }]);
eq(st('catch up with someone'), 'mine'); eq(W.remove('hang out'), false, '前からの単語は、ここからは消せない'); eq(W.remove(x.en), true); eq(db.length, 1); eq(W.add({ en: 'abc', ja: '' }), false); eq(W.add({ en: '日本語', ja: 'a' }), false); ok = false; eq(W.add(x), false, '保存できなければ、入れたことにしない');
console.log('新しく覚える表現 ' + n + ' OK');
