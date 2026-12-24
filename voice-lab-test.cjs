'use strict';
// 答えを出す時の決まり（voice-lab.html の makeGate）。瞬発カードには、まだ組み込んでいない
const assert = require('assert'), src = require('fs').readFileSync(__dirname + '/voice-lab.html', 'utf8'), a = src.indexOf('function makeGate'), makeGate = new Function(src.slice(a, src.indexOf("const $ = i =>", a)) + ';return makeGate')();
const run = (ev, o) => { const g = makeGate({ limit: 3000, extra: 5000, goal: 3000, ...o }); let w = null, t = 0; for (; t < 20000 && !w; t += 50) { ev.filter(e => e[1] === t).forEach(e => g.event(e[0], t)); w = g.tick(t); } return [w, t - 50, g.result]; };
assert.deepStrictEqual(run([]).slice(0, 2), ['time', 3000], '検知できなくても、制限時間で必ず出る');
assert.deepStrictEqual(run([['start', 1000], ['end', 2500]]).slice(0, 2), ['time', 3000], '言い終わっていれば待たない');
assert.deepStrictEqual(run([['start', 2500], ['end', 4600]]).slice(0, 2), ['said', 4600], '話している途中なら待つ');
assert.deepStrictEqual(run([['start', 2500]]).slice(0, 2), ['max', 8000], '止まらなくても、上限で出る');
assert.deepStrictEqual(run([['start', 500], ['end', 1500], ['start', 2800], ['end', 5000]]).slice(0, 2), ['said', 5000], '考えて止まっても、また話せば待つ');
const r = run([['start', 2500], ['end', 4600]])[2]; assert.deepStrictEqual([r.start, r.late], [2500, false]); assert.strictEqual(run([['start', 3500]])[2].start, null, '時間のあとの声では待たない');
assert(/connect-src 'none'/.test(src) && !/localStorage|fetch\(|XMLHttpRequest|MediaRecorder/.test(src), '送らない・残さない'); assert(!require('fs').readFileSync(__dirname + '/learning-flash.html', 'utf8').includes('getUserMedia'));
console.log('voice-lab OK');
