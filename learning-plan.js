/* 学習時間と今日のプラン（設計 12・13、C-30）。
   - 学習時間：画面を見ていて、2分以内に操作があったとき。読み上げ・音声・マイクが動いている間は、操作がなくても数える。
     ホーム・設定・記録の画面、別のアプリを見ている間は数えない。端末ごとに分けて持つので、バックアップを統合しても二重に数えない。
   - 今日のプラン：平日＝表現力・発話力・復習、土日＝復習・瞬発・苦手・応用。
   - 新しいフレーズの数：設計 H-06 の表。復習がたまっていれば、記録が7日分なくても減らす。 */
(function (w) {
  'use strict';
  if (w.LEARNING_PLAN) return;
  const KEY = 'english_app_study_v1', GOALS = [20, 30, 40, 50, 60], IDLE = 120000, SOUND_MAX = 600000, TICK = 5000;
  // 平日：表現力 / 発話力 / 復習（分）
  const WEEKDAY = { 20: [5, 5, 10], 30: [8, 7, 15], 40: [12, 13, 15], 50: [15, 15, 20], 60: [20, 20, 20] };
  const CATS = ['expr', 'speak', 'review', 'flash', 'weak', 'random', 'other'];
  const isObj = v => !!v && typeof v === 'object' && !Array.isArray(v), int = Number.isInteger, num = v => Number.isFinite(v) && v > 0 ? v : 0;
  const newId = () => Date.now().toString(36) + Math.floor(Math.random() * 46656).toString(36);
  const today = (d = new Date()) => Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000;
  const weekend = day => [0, 6].includes(new Date(day * 86400000).getUTCDay());
  const weekOf = d => d - ((d + 3) % 7);
  const empty = () => ({ v: 1, dev: newId(), goal: 50, fresh: null, days: {}, raw: {} });
  const valid = s => isObj(s) && s.v === 1 && typeof s.dev === 'string' && isObj(s.days) && Object.values(s.days).every(d => isObj(d) && Object.values(d).every(isObj)) && (s.raw === undefined || isObj(s.raw));
  let broken = false;
  function load() {   // 読めない記録は、上書きしない
    let raw; try { raw = w.localStorage.getItem(KEY); } catch (e) { broken = true; return empty(); }
    if (raw === null) { broken = false; return empty(); }
    try { const s = JSON.parse(raw); if (!valid(s)) throw 0; broken = false; s.raw = s.raw || {}; if (!GOALS.includes(s.goal)) s.goal = 50; return s; } catch (e) { broken = true; return empty(); }
  }
  function save(s) { if (broken) return false; try { w.localStorage.setItem(KEY, JSON.stringify(s)); return true; } catch (e) { return false; } }
  /* ---- 時間 ---- 1日・1端末 = { t: 合計秒, 種類ごとの秒, a: { 力: 秒 }, fs: 瞬発カードのセット数 } */
  function cell(s, day) { const d = s.days[day] = s.days[day] || {}; return d[s.dev] = d[s.dev] || { t: 0 }; }
  function addTime(s, day, cat, sec, ab) {
    if (!(sec > 0)) return s; const c = cell(s, day), k = CATS.includes(cat) ? cat : 'other';
    c.t = (c.t || 0) + sec; c[k] = (c[k] || 0) + sec; if (ab) { c.a = c.a || {}; c.a[ab] = (c.a[ab] || 0) + sec; }
    return s;
  }
  function total(s, day) {
    const o = { t: 0, fs: 0, a: {} }; CATS.forEach(k => { o[k] = 0; });
    Object.values(s.days[day] || {}).forEach(c => { ['t', 'fs'].concat(CATS).forEach(k => { o[k] += num(c[k]); }); if (isObj(c.a)) Object.keys(c.a).forEach(k => { o.a[k] = (o.a[k] || 0) + num(c.a[k]); }); });
    return o;
  }
  function week(s, day) { const from = weekOf(day), r = { sec: 0, goal: s.goal * 7, days: [] }; for (let d = from; d < from + 7; d++) { const t = total(s, d).t; r.days.push(t); r.sec += t; } return r; }
  /* ---- 新しいフレーズの数（H-06・C-09） ----
     info = { est: 復習の残りの見込み秒, planned: 予定の復習秒, n: 7日間の初回の数, rate: 初回自力成功率, sn: 発話時間を計った数, srate: 目標時間内の割合, learned: 習ったカードの数 } */
  function rawNew(info) {
    const ratio = info.planned > 0 ? info.est / info.planned : info.est > 0 ? 2 : null, known = (info.n || 0) >= 20;
    if (ratio !== null && ratio >= 2) return { n: 0, why: '復習がたまっているので、今日は復習を先に' };
    if (ratio !== null && ratio >= 1) return { n: 1, why: '復習が多めなので、新しいものは少なく' };
    if (known && info.rate < .6) return { n: 1, why: '最近むずかしかったので、新しいものは少なく' };
    if (ratio !== null && ratio >= .75) return { n: 2, why: '復習が少し多いので、少なめに' };
    if (known && info.rate < .75) return { n: 2, why: '復習で固めながら、少なめに' };
    const timed = (info.sn || 0) >= 5;      // 話し始めの時間は、計ったものだけで見る。計っていないことを失敗にしない
    if (ratio !== null && ratio < .5 && known && timed) {
      if (info.rate >= .9 && info.srate >= .9) return { n: 5, why: 'とても順調なので、多めに' };
      if (info.rate >= .85 && info.srate >= .8) return { n: 4, why: '順調なので、少し多めに' };
    }
    return { n: 3, why: 'いつもの数' };
  }
  function newCount(s, day, info) {
    if (weekend(day)) return info.learned ? { n: 0, why: '土日は、習ったものの復習が中心' } : { n: 3, why: 'はじめてなので、土日でも出します' };
    if (int(s.fresh)) return { n: s.fresh, why: '自分で決めた数' };
    const r = rawNew(info);
    if (r.n <= 3) return r;
    // 増やすのは、3日続けて順調なときだけ（土日は数えない）
    const last = []; for (let d = day - 1; last.length < 2 && d > day - 6; d--) if (!weekend(d)) last.push(s.raw[d]);
    const low = Math.min(r.n, ...last.map(x => int(x) ? x : 3));
    return low > 3 ? { n: low, why: r.why } : { n: 3, why: '順調。あと少し続いたら増やします' };
  }
  // その日の判定を残す（3日続いたかを見るため）。10日より前は消す
  function keepRaw(s, day, n) { if (weekend(day) || s.raw[day] === n) return false; s.raw[day] = n; Object.keys(s.raw).forEach(d => { if (+d < day - 10) delete s.raw[d]; }); return true; }
  // いまの記録から判定の材料を集める。復習の見込み：コース1問20秒・瞬発カード1枚12秒
  function gather(day, s) {
    const L = w.LEARNING_COURSE, F = w.LEARNING_FLASH, G = w.LEARNING_LEDGER, D = w.LEARNING_COURSE_DATA;
    const R = w.LEARNING_AI_RECORD, cs = L && L.load() || null, rows0 = cs ? L.dueRows(cs, day) : [], own = R ? R.dueOwn(R.load(), day).length : 0, course = rows0.length + (L && L.extras ? L.extras(day, rows0).length : 0) + own, fs = F && F.load(), list = F && D ? F.cards(D) : [];
    const flash = fs ? list.filter(c => fs.cards[c.id] && fs.cards[c.id].due <= day).length : 0;
    const g = G && G.load(), rows = g ? g.log.filter(x => x.d > day - 7 && x.d <= day && x.c === 1 && x.r !== null) : [], solo = x => x.r === 1 && !x.h && !x.g && !x.x;
    const sp = rows.filter(x => x.a === 'speed' && x.t !== undefined && solo(x) && G.TARGET[x.f]);
    return { course, own, flash, est: course * 20 + flash * 12, planned: (weekend(day) ? s.goal : WEEKDAY[s.goal][2]) * 60, n: rows.length, rate: rows.length ? rows.filter(solo).length / rows.length : 0, sn: sp.length, srate: sp.length ? sp.filter(x => x.t <= G.TARGET[x.f]).length / sp.length : 0,
      learned: fs ? list.filter(c => fs.cards[c.id]).length : 0, weak: cs && L.reviewRows ? L.reviewRows(cs, 'weak', day).length : 0 };
  }
  function quota(day = today()) { const s = load(), i = gather(day, s), r = newCount(s, day, i); if (!weekend(day) && Object.keys(s.days).length && keepRaw(s, day, rawNew(i).n)) save(s); return r; }
  /* ---- 今日のプラン ---- 行 = { id, icon, name, min, sec, done, note } */
  function plan(s, day, info) {
    const t = total(s, day), G0 = s.goal, row = (id, icon, name, min, sec, left, note) => ({ id, icon, name, min, sec, done: sec >= min * 60 || left === 0, none: left === 0 && sec < 60, note });
    const due = info.course + info.flash;
    if (!weekend(day)) {
      const m = WEEKDAY[G0];
      return [row('expr', '📚', '表現力コース', m[0], t.expr), row('speak', '🗣️', '発話力コース・瞬発カード', m[1], t.speak + t.flash, undefined, '瞬発カード ' + t.fs + ' / 3セット'), row('review', '🔁', '今日の復習', m[2], t.review + t.weak + t.random, due, due ? due + '件' : '')];
    }
    const p = Math.round(G0 * .4), q = Math.round(G0 * .2);
    return [row('review', '🔁', '今日の復習', p, t.review, info.course, info.course ? info.course + '件' : ''), row('flash', '⚡', '瞬発カード', q, t.flash, undefined, t.fs + ' / 5セット'), row('weak', '🎯', '苦手集中', q, t.weak + t.expr, info.weak, info.weak ? info.weak + '件' : ''), row('apply', '🎲', '応用・ランダム', G0 - p - q * 2, t.random + t.speak)];
  }
  /* ---- バックアップ（形式14） ---- 端末ごと・日ごとに大きいほう。足さない */
  function merge(a, b) {
    const s = JSON.parse(JSON.stringify(a)), big = (x, y) => { const r = Object.assign({}, x); Object.keys(y).forEach(k => { if (k === 'a') r.a = big(isObj(x.a) ? x.a : {}, isObj(y.a) ? y.a : {}); else if (num(y[k]) > num(r[k])) r[k] = y[k]; }); return r; };
    Object.keys(b.days).forEach(d => { if (!/^\d+$/.test(d)) return; const m = s.days[d] = s.days[d] || {}; Object.keys(b.days[d]).forEach(dev => { m[dev] = big(m[dev] || {}, b.days[d][dev]); }); });
    Object.keys(b.raw || {}).forEach(d => { if (int(b.raw[d])) s.raw[d] = int(s.raw[d]) ? Math.min(s.raw[d], b.raw[d]) : b.raw[d]; });
    return s;
  }
  function restore(inc, mode) {   // true＝入れた・変えなくてよい / false＝保存できなかった
    if (inc === undefined || inc === null) return true;               // 形式13まで：端末の記録はそのまま
    if (!valid(inc)) throw Error('バックアップの中の学習時間を読めませんでした。');
    let has; try { has = w.localStorage.getItem(KEY) !== null; } catch (e) { return false; }
    const cur = load(); if (mode !== 'replace' && broken) throw Error('この端末の学習時間の記録を読めないため、統合できません。');
    broken = false; let s;
    if (mode !== 'replace' && has) s = merge(cur, inc);
    else { s = JSON.parse(JSON.stringify(inc)); s.raw = s.raw || {}; s.dev = newId(); }   // 別の端末として数え始める
    return save(s);
  }
  function setGoal(n) { const s = load(); if (!GOALS.includes(n)) return false; s.goal = n; return save(s); }
  function setFresh(n) { const s = load(); s.fresh = int(n) && n >= 0 && n <= 5 ? n : null; return save(s); }
  function flashSet(day = today()) { const s = load(), c = cell(s, day); c.fs = (c.fs || 0) + 1; return save(s); }

  /* ---- 時間を数える ---- */
  const PAGE = (w.location && w.location.pathname.split('/').pop() || 'index.html').replace(/\.html$/, '');
  const OFF = ['index', 'home-classic', 'menu', 'settings', 'report', 'voice-lab', 'ai-talk', 'ai-check', 'learning-progress', 'plan', 'roadmap', 'course', ''];   // 学習の画面ではないもの
  const LONG = ['listen', 'longlisten'];                                                              // 聞き流しは、音が続く限り数える
  const pageContext = () => { const q = new URLSearchParams(w.location.search), m = q.get('mode');
    if (PAGE === 'quiz' && (m === 'due' || m === 'weak')) return { cat: m === 'due' ? 'review' : 'weak' };
    if (PAGE === 'ai-review') return { cat: 'review' };
    return { cat: 'other', ab: LONG.concat('rephrase').includes(PAGE) ? 'listen' : undefined }; };
  let last = null, touched = 0, soundFrom = null, context = null, pend = [];
  function sounding() {
    try { if (w.speechSynthesis && w.speechSynthesis.speaking) return true; } catch (e) {}
    if (w.EA && w.EA.micOn && w.EA.micOn()) return true;
    return Array.from(w.document.querySelectorAll('audio,video')).some(m => !m.paused && !m.ended);
  }
  function tick(now = Date.now()) {
    const from = last, seen = w.document.visibilityState !== 'hidden'; last = now;
    if (from === null || !seen) { soundFrom = null; return 0; }
    const snd = sounding(); if (snd) { if (soundFrom === null) soundFrom = now; if (LONG.includes(PAGE) || now - Math.max(soundFrom, touched) < SOUND_MAX) touched = Math.max(touched, now); } else soundFrom = null;
    const c = context ? context() : pageContext(); if (!c) return 0;
    // 最後の操作（または音）から2分まで。タイマーが止まっていた時間（スリープなど）は数えない
    const ms = Math.min(now, touched + IDLE) - from; if (!(ms > 0) || now - from > 60000) return 0;
    pend.push([today(new Date(now)), c.cat, ms / 1000, c.ab, from, now]); return flush() ? ms : 0;
  }
  function flush() {
    if (!pend.length) return true; const s = load(); if (broken) { pend = []; return false; }
    pend.forEach(([d, cat, sec, ab, a, b]) => { const over = num(s.lt) > a ? (Math.min(s.lt, b) - a) / 1000 : 0; addTime(s, d, cat, Math.round(Math.max(0, sec - over) * 10) / 10, ab); s.lt = Math.max(num(s.lt), b); });   // 2つの画面で同時に数えない
    Object.values(s.days).forEach(d => { const c = d[s.dev]; if (c) Object.keys(c).forEach(k => { if (typeof c[k] === 'number') c[k] = Math.round(c[k] * 10) / 10; }); });
    if (num(s.lt) > Date.now() + 60000) s.lt = Date.now();
    if (!save(s)) return pend.length < 200 ? false : (pend = [], false);
    const day = pend[pend.length - 1][0], cat = pend[pend.length - 1][1]; pend = [];
    // 新しい練習を合計3分したら「学習した日」（設計 13。前からの成立条件は変えない）
    if (cat !== 'other' && !flush.day) { const t = total(s, day); if (t.t - t.other >= 180 && w.EA && w.EA.courseStudy) { w.EA.courseStudy(true); flush.day = true; } }
    return true;
  }
  function watch() {
    if (watch.on || OFF.includes(PAGE)) return; watch.on = true; last = touched = Date.now();
    ['pointerdown', 'pointermove', 'keydown', 'input', 'scroll', 'touchstart'].forEach(t => w.addEventListener(t, () => { touched = Date.now(); }, { passive: true, capture: true }));
    w.setInterval(() => tick(), TICK);
    w.document.addEventListener('visibilitychange', () => { if (w.document.visibilityState === 'hidden') { const n = Date.now(); if (last !== null) { const v = last; last = v; hiddenTick(n); } last = null; } else { last = touched = Date.now(); } });
    w.addEventListener('pagehide', () => { hiddenTick(Date.now()); last = null; });
    w.addEventListener('pageshow', () => { if (last === null) last = touched = Date.now(); });
  }
  // 画面を離れるとき：最後の数秒も入れる
  function hiddenTick(now) { if (last === null) return; const c = context ? context() : pageContext(), ms = Math.min(now, touched + IDLE) - last; if (c && ms > 0 && now - last <= 60000) { pend.push([today(new Date(now)), c.cat, ms / 1000, c.ab, last, now]); flush(); } }
  // AIとの会話の時間：始めと終わりから1回だけ足す。ほかの画面で数えた分とは重ねない（呼ぶ側が、会話の番号で1回にする）
  function span(from, to, cat, ab) { if (!(to > from)) return false; pend.push([today(new Date(to)), cat, (to - from) / 1000, ab, from, to]); return flush(); }
  w.LEARNING_PLAN = { span, KEY, GOALS, WEEKDAY, today, weekend, weekOf, empty, valid, load, save, addTime, total, week, rawNew, newCount, keepRaw, gather, quota, plan, merge, restore, setGoal, setFresh, flashSet, tick, watch, sounding, isBroken: () => broken, setContext: f => { context = f; } };
  if (w.document && w.document.addEventListener) { if (w.document.readyState === 'loading') w.document.addEventListener('DOMContentLoaded', watch); else watch(); }
})(typeof window !== 'undefined' ? window : globalThis);
