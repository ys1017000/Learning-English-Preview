// 聞いて返す：教材の形と、前からある教材を変えていないか
const assert = require('assert'), fs = require('fs'); global.window = globalThis;
(0, eval)(fs.readFileSync(__dirname + '/reading-data.js', 'utf8')); const before = JSON.stringify(LISTEN_LONG), n0 = LISTEN_LONG.length;
(0, eval)(fs.readFileSync(__dirname + '/hear-data.js', 'utf8')); const pl = s => s.replace(/\{\{(.+?)\}\}/g, (m, a) => a.split('|')[0]), lines = new Set();
assert.strictEqual(JSON.stringify(LISTEN_LONG.slice(0, n0)), before, '前からある長文は同じ'); assert.strictEqual(LISTEN_LONG.length, n0 + HEAR_DATA.length);
LISTEN_LONG.slice(n0).forEach(p => { assert(p.who.A && p.who.B && p.q.every(q => q[1].length === 3 && q[1].every(Boolean)) && p.s.every(x => x.length === 3)); p.s.forEach(x => (x[0].match(/\{\{(.+?)\}\}/g) || []).forEach(m => { const k = m.slice(2, -2).split('|').pop().toLowerCase(); assert(LISTEN_WORDS[k], '辞書にない語：' + k); })); assert(p.s.some(x => /\{\{/.test(x[0]))); });
HEAR_DATA.forEach(h => { const all = h.s.map(x => pl(x[0]));
  h.s.forEach(x => { assert(/^[A-Z].*[.?!]$/.test(pl(x[0])) && /[。？！]$/.test(x[1]) && /^[AB]$/.test(x[2]), x[0]); assert(!lines.has(x[0]), x[0]); lines.add(x[0]); if (x[3]) assert(pl(x[0]).includes(x[3][0]) && /^[ァ-ヴー ]+$/.test(x[3][1]), x[3]); });
  assert(h.ask.length === 2 && h.ask.every(a => a.length === 4 && all.some(l => l.includes(a[2]))), h.id); assert(h.key.length === 3 && h.key.every(i => h.s[i]));
  assert(h.r1.length === 3 && h.r2.length === 3 && h.r1.every(r => h.s[r[0]])); [...h.r1.map(r => r[1]), ...h.r2.map(r => r[2])].forEach(a => { assert(a.length === 3 && new Set(a.map(x => x[0])).size === 3); a.forEach(x => assert(x.length === 3 && /[.?!]$/.test(x[1]) && /[。？！]$/.test(x[2]), x[1])); }); h.r2.forEach(r => assert(/[.?!]$/.test(r[0]) && !all.includes(r[0]))); });
console.log('hear OK 会話', HEAR_DATA.length, '返し方', HEAR_DATA.length * 18);
