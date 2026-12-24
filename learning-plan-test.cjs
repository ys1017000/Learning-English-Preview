'use strict';
const assert = require('assert'), mem = {}; global.window = globalThis; global.localStorage = { getItem: k => k in mem ? mem[k] : null, setItem: (k, v) => { mem[k] = v; } };
require('./learning-plan.js'); const P = window.LEARNING_PLAN; let n = 0; const eq = (a, b, m) => { assert.deepStrictEqual(a, b, m); n++; };
const mon = 20808 + ((7 - (20808 + 3) % 7) % 7); eq(P.weekend(mon), false); eq([5, 6].map(i => P.weekend(mon + i)), [true, true]); eq(P.weekOf(mon + 6), mon);
// H-06 の表
const base = { planned: 1200, est: 0, n: 40, rate: .8, sn: 0, srate: 0, learned: 5 }, raw = o => P.rawNew({ ...base, ...o }).n;
eq([raw({ est: 2400 }), raw({ est: 2399 }), raw({ est: 1200 }), raw({ est: 900 }), raw({ est: 899 })], [0, 1, 1, 2, 3]); eq([raw({ rate: .59 }), raw({ rate: .6 }), raw({ rate: .74 }), raw({ rate: .75 })], [1, 2, 2, 3]);
eq([raw({ rate: .95 }), raw({ rate: .95, sn: 9, srate: .95 }), raw({ rate: .95, sn: 9, srate: .85 }), raw({ rate: .86, sn: 9, srate: .95 }), raw({ rate: .95, sn: 9, srate: .5 }), raw({ rate: .95, sn: 9, srate: .95, est: 600 })], [3, 5, 4, 4, 3, 3], '計っていなければ標準');
// 記録が少なくても、復習がたまっていれば減らす。少ない記録の成功率では減らさない
eq([raw({ n: 3, rate: .1, est: 2400 }), raw({ n: 0, rate: 0, est: 1300 }), raw({ n: 3, rate: .1 })], [0, 1, 3]); eq([raw({ planned: 0, est: 10 }), raw({ planned: 0, est: 0 })], [0, 3]);
const s = P.empty(), good = { ...base, rate: .95, sn: 9, srate: .95 }; eq(P.newCount(s, mon + 5, base).n, 0); eq(P.newCount(s, mon + 5, { ...base, learned: 0 }).n, 3);
eq(P.newCount(s, mon + 3, good).n, 3, '1日目は増やさない'); P.keepRaw(s, mon + 1, 5); eq(P.newCount(s, mon + 3, good).n, 3); P.keepRaw(s, mon + 2, 4); eq(P.newCount(s, mon + 3, good).n, 4, '3日続いたら、低いほう');
{ const t = P.empty(); P.keepRaw(t, mon + 3, 5); P.keepRaw(t, mon + 4, 5); eq(P.newCount(t, mon + 7, good).n, 5, '土日をはさんでも続く'); t.fresh = 1; eq(P.newCount(t, mon + 7, good).n, 1); eq(P.newCount(t, mon + 5, good).n, 0); }
// 時間とプラン
P.addTime(s, mon, 'expr', 900, 'mean'); P.addTime(s, mon, 'flash', 100, 'speed'); P.addTime(s, mon, 'nazo', 50); let t = P.total(s, mon); eq([t.t, t.expr, t.flash, t.other, t.a.mean], [1050, 900, 100, 50, 900]);
let p = P.plan(s, mon, { course: 3, flash: 1, weak: 0 }); eq(p.map(x => [x.id, x.min, x.done]), [['expr', 15, true], ['speak', 15, false], ['review', 20, false]]); eq(P.plan(s, mon, { course: 0, flash: 0, weak: 0 })[2].done, true);
p = P.plan(s, mon + 5, { course: 3, flash: 0, weak: 0 }); eq(p.map(x => [x.id, x.min]), [['review', 20], ['flash', 10], ['weak', 10], ['apply', 10]]); eq(p[2].none, true);
P.GOALS.forEach(g => { s.goal = g; [mon, mon + 6].forEach(d => assert.strictEqual(P.plan(s, d, { course: 1, flash: 0, weak: 1 }).reduce((a, x) => a + x.min, 0), g)); }); s.goal = 50; eq(P.week(s, mon + 3).sec, 1050); eq(P.week(s, mon + 3).goal, 350);
// 統合：足さない・何度しても同じ・自分の古い控えで戻らない
P.save(s); const old = JSON.parse(mem[P.KEY]); const cur = P.load(); P.addTime(cur, mon, 'expr', 60, 'mean'); P.addTime(cur, mon + 1, 'review', 30); P.save(cur); let before = mem[P.KEY]; assert(P.restore(old, 'merge')); eq(JSON.parse(mem[P.KEY]), JSON.parse(before));
const o2 = P.empty(); o2.dev = 'zz'; P.addTime(o2, mon, 'expr', 200, 'mean'); P.addTime(o2, mon + 2, 'speak', 70); o2.goal = 30; P.restore(o2, 'merge'); let a = P.load(); eq([P.total(a, mon).t, P.total(a, mon + 2).t, a.goal], [1310, 70, 50]); before = mem[P.KEY]; P.restore(o2, 'merge'); P.restore(old, 'merge'); eq(mem[P.KEY], before);
P.restore(JSON.parse(before), 'replace'); a = P.load(); assert(a.dev !== JSON.parse(before).dev); eq(P.total(a, mon).t, 1310); P.addTime(a, mon, 'expr', 10); P.save(a); P.restore(JSON.parse(before), 'merge'); eq(P.total(P.load(), mon).t, 1320, '置き換えのあとも二重に数えない');
before = mem[P.KEY]; assert(P.restore(undefined, 'merge') && P.restore(null, 'replace')); eq(mem[P.KEY], before); assert.throws(() => P.restore({ v: 9 }, 'merge')); mem[P.KEY] = '{x'; P.load(); assert(P.isBroken() && !P.save(P.empty())); assert.throws(() => P.restore(o2, 'merge')); eq(mem[P.KEY], '{x');
console.log('learning-plan ' + n + ' OK');
