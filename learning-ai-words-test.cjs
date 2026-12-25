/* 新しく覚える表現（C-38）の試験 */
const assert = require('assert'); let n = 0; const eq = (a, b, m) => { assert.deepStrictEqual(a, b, m); n++; };
global.window = global; let db = [['マイ単語・フレーズ', 'hang out', '遊ぶ', '前から']], ok = true;
global.EA = { CUSTOM_CAT: 'マイ単語・フレーズ', BASE_PHRASES: [['x', "I'm looking forward to seeing you.", '楽しみ', ''], ['x', 'Maybe later.', 'またあとで', '']], getCustomPhrases: () => db.map(x => x.slice()), saveCustomPhrases: l => { if (!ok) return false; db = l; return true; }, splitJa: ja => { const m = String(ja).match(/^(.*?)\s*（([^）]*)）\s*$/); return m ? { main: m[1], note: m[2] } : { main: ja, note: '' }; } };
require('./learning-course-data.js'); require('./learning-course-expansion.js'); require('./learning-course-more.js'); require('./learning-flash-data.js'); require('./learning-ai-words.js');
const W = LEARNING_AI_WORDS, weak = { weak: { a: { st: 'on', better: "I don't know why I like it" }, b: { st: 'off', better: 'call it a day' } } }, st = (en, kind = 'idiom') => W.look({ en, kind }, weak).state;
// 確かな重複：形（s・ed・ing）や someone のちがいだけ
eq(st('hang out'), 'mine'); eq(st('hanging out'), 'mine'); eq(st("I don't know why I like it"), 'weak'); eq(st('Maybe later', 'nuance'), 'have'); eq(st('keep my promise', 'collocation'), 'have'); eq(st('keep your promise', 'collocation'), 'have'); eq(st('pick someone up'), 'near', '教材の名前は「pick 人 up」。文に出ているので知らせる');
// 似ているだけ：出して、どこにあるかを知らせる
eq(st('hanging out with someone'), 'near'); eq(st('look forward to doing something'), 'near'); eq(st("don't know why"), 'near'); eq(st('give someone a hand'), 'near'); eq(st('looking forward', 'nuance'), 'near');
// 同じ動詞でも、別の表現は新しい（R-01）
eq(st('send a reminder', 'collocation'), 'new'); eq(st('bring up a topic', 'collocation'), 'new'); eq(st('show up'), 'new'); eq(st('ask for a favor'), 'new'); eq(st('work out'), 'near', '教材の文に出ているが、意味が同じとは限らない');
eq(st('call it a day'), 'new', '外した苦手は数えない'); eq(st('maybe', 'word'), 'new', '1語は、文に入っているだけでは知らせない'); eq(st('it depends on something', 'pattern'), 'new');
// 意味のちがいを残す（R-02）
eq([W.same('be interested in something', 'be interesting'), W.same('be bored', 'be boring'), W.same('excited', 'exciting')], [false, false, false]); eq([W.same('be used to doing something', 'used to do something'), W.has("I'm used to it.", 'used to do something'), W.has('I used to live there.', 'used to do something')], [false, false, true]); eq([W.same('make a plan', 'making plans'), W.same('stop by', 'stopped by'), W.same('news', 'new'), W.same('evening', 'even')], [false, true, false, false]); eq([W.has('He picked me up at the station.', 'pick someone up'), W.has('He picked it.', 'pick someone up')], [true, false]); eq(st('send someone something', 'pattern'), 'have', '教材の「send 人 物」と同じ');
const x = { kind: 'collocation', en: 'catch up with someone', ja: '（久しぶりに）近況を話す', why: '久しぶりに会う人と話すとき（電話でもよい）。', example: "Let's catch up soon.", exampleJa: '近いうちに話そう。' };
eq(W.add(x), true); eq(db[0].length, 4); eq(db[1][3], '前から', '前からの単語は変わらない'); eq(W.add(x), false, '2回入れない'); eq(W.add({ ...x, en: 'catching up with somebody' }), false, '出すときと同じ判定で断る'); eq(W.known().length > 30 && W.known().length <= 80 && !W.known().includes('hang out'), true, 'AIに伝えるのは公開の教材だけ'); eq(W.list(), [{ en: x.en, ja: '「久しぶりに」近況を話す', why: '久しぶりに会う人と話すとき「電話でもよい」。', example: "Let's catch up soon. 近いうちに話そう。", kind: 'collocation' }]);
eq(st('catch up with someone'), 'mine'); eq(W.remove('hang out'), false, '前からの単語は、ここからは消せない'); eq(W.remove(x.en), true); eq(db.length, 1); eq(W.add({ en: 'abc', ja: '' }), false); eq(W.add({ en: '日本語', ja: 'a' }), false); ok = false; eq(W.add(x), false, '保存できなければ、入れたことにしない');
console.log('新しく覚える表現 ' + n + ' OK');
