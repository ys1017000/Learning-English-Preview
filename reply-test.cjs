// 型で返す：教材の形
const assert = require('assert'), fs = require('fs'); global.window = globalThis;
(0, eval)(fs.readFileSync(__dirname + '/reply-data.js', 'utf8')); const seen = new Set(); let n = 0;
REPLY_DATA.forEach(r => { const w = r.words.map(x => x[0]), has = x => assert(w.includes(x), x), once = t => { assert(/^[A-Z].*[.?!]$/.test(t) && !seen.has(t), t); seen.add(t); n++; }, ja = t => assert(/[。？！]$/.test(t), t);
  assert(r.frame.split('〜').length === 2 && r.sets.length >= 2 && r.words.every(x => x.length === 3 && x.every(Boolean)));
  r.sets.forEach(s => { assert(s.pick.length === 4 && s.free.length === 3 && s.add.length === 2 && s.talk.s.length % 2 === 0);
    s.pick.forEach(p => { once(p[0]); ja(p[1]); assert(p[2].length === 3 && p[2][0][1] === '◎' && p[2].slice(1).every(x => '○△'.includes(x[1])) && new Set(p[2].map(x => x[0])).size === 3); p[2].forEach(x => { has(x[0]); assert(x[2]); }); }); assert(new Set(s.pick.map(p => p[2][0][0])).size === 4, 'ぴったりの言葉は、4問で全部ちがう');
    s.free.forEach(p => { once(p[0]); ja(p[1]); assert(p[2].length === 2); p[2].forEach(has); }); s.add.forEach(p => { once(p[0]); ja(p[1]); has(p[2]); assert(p[3].length === 2 && p[3].every(x => /[.?]$/.test(x[1]))); });
    s.talk.s.forEach((x, i) => { once(x[0]); ja(x[1]); assert(x[2] === 'AB'[i % 2]); if (i % 2) assert(w.some(a => x[0].startsWith(r.frame.replace('〜', a) + ' ')), x[0]); }); }); });
console.log('reply OK 型', REPLY_DATA.length, '相手の一言と会話の文', n);
