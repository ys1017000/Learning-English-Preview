/* 共通の学習記録（記録帳）。v197-p2：ユニット01だけ、裏で記録する段階（設計 C-25）。
   - いまの記録（コース・瞬発カードなど）は読むだけ。書きかえない・消さない。ここの保存に失敗しても、いまの記録と練習には影響しない。
   - くわしい記録（log）は30日分。それより前は、週ごと・能力ごとの集計（agg）だけを残す。集計は消さない。
   - 自己申告の「言えた」は「思い出せた」の成功。時間を計っていないものは「未計測」で、時間内の成功には入れない。 */
(function (w) {
  'use strict';
  const KEY = 'english_app_ledger_v1', STEPS = [1, 3, 7, 14, 30, 60, 180], STABLE = 4, LOG_DAYS = 30, WINS = 8;
  const ABILITY = { mean: '意味', nuance: 'ニュアンス', form: '文型・語順', speed: '瞬発力', listen: '聞き取り', apply: '応用', talk: '自由会話' };
  // 話し始め・答えるまでの目標（ミリ秒）。設計13。無い形式は時間を評価しない
  const TARGET = { mean: 5000, chunk: 3000, basic: 5000, nuance: 10000, order: 15000, combine: 10000, listen: 10000 };
  const COURSE_KEY = 'learning-english-preview.learning-course.v1', FLASH_KEY = 'english_app_flash_v1';
  const KIND = { mean: ['mean', 'mean'], sound: ['listen', 'listen'], recall: ['form', 'basic'], build: ['form', 'order'], contrast: ['nuance', 'nuance'], nuance: ['nuance', 'speech'], listen: ['listen', 'listen'], fast: ['speed', 'basic'], related: ['speed', 'basic'], react: ['apply', 'react'], transfer: ['apply', 'scene'], combine: ['apply', 'combine'], extend: ['apply', 'combine'] };
  // 飛ばした理由（M-06）。飛ばした所は、できなかったこと・まだやっていないことと区別する
  const SKIP_WHY = { done: '習得した', time: '今日は時間がない', later: 'あとでやる' }, SKIP_DAYS = 180;
  const isObj = v => !!v && typeof v === 'object' && !Array.isArray(v);
  const int = v => Number.isInteger(v);
  const newId = () => Date.now().toString(36) + Math.floor(Math.random() * 46656).toString(36);
  const empty = () => ({ v: 1, dev: newId(), seq: 0, since: null, skills: {}, log: [], agg: {}, seed: null, base: null });
  const sid = (item, ab) => item + '|' + ab;
  const weekOf = d => d - ((d + 3) % 7);   // 月曜はじまり
  const fresh = day => ({ i: 0, due: day + 1, at: day, wins: [], weak: {}, n: 0, ok: 0 });

  /* ---------- 1回の答えを入れる ----------
     e = { day, item, ab, form, q, r: 1（できた）/0（できなかった）/null（評価できない）, first（この回で初めて）, hint, guess, alt（別の言い方）, self（自己申告）, slow（「少し考えた」と自己申告）, ms（計った時間。無ければ未計測）, src, id } */
  function add(s, e) {
    if (!ABILITY[e.ab] || !int(e.day) || !e.item) return { bad: true };
    const id = e.id || s.dev + '.' + (++s.seq);
    if (s.log.some(x => x.id === id)) return { dup: true };
    if (s.since === null) s.since = e.day;
    const ms = Number.isFinite(e.ms) && e.ms >= 0 ? Math.round(e.ms) : null;
    const row = { id, d: e.day, k: e.item, a: e.ab, f: e.form, q: e.q, r: e.r, m: e.src };
    if (e.first) row.c = 1; if (e.hint) row.h = 1; if (e.guess) row.g = 1; if (e.alt) row.x = 1; if (e.self) row.s = 1; if (e.slow) row.w = 1; if (ms !== null) row.t = ms; if (e.cause) row.y = e.cause;   // y＝聞き取れなかった原因 [目安, 本人が直したもの]
    
    s.log.push(row);
    const own = !!e.first && !e.hint && !e.guess && !e.alt, win = e.r === 1 && own;
    const target = TARGET[e.form], inTime = ms === null || !target ? null : ms <= target ? 1 : 0;
    count(s, e, win, ms, inTime);
    if (e.r === null) return { unrated: true };

    const k = sid(e.item, e.ab), old = s.skills[k], r = Object.assign(fresh(e.day), old || {});
    r.wins = r.wins.slice(); r.weak = Object.assign({}, r.weak); r.at = e.day;
    if (e.first) { r.n++; if (win) r.ok++; }
    s.skills[k] = r;
    if (e.r === 0) {
      if (!e.first) return { retry: true };          // 同じ回のやり直しでは、二重に下げない
      if (r.back === undefined) r.back = r.i;        // 失敗した元の間隔を覚える
      r.due = e.day + 1; delete r.fresh;
      if (r.stable) { r.was = r.was || r.stable; delete r.stable; }
      r.weak[e.ab === 'speed' ? 'recall' : e.ab] = { d: e.day, ok: [] };
      return { failed: true, due: r.due };
    }
    if (!win) {                                       // ヒントあり・推測・別の言い方・やり直しの成功は、自力の成功にしない
      if (e.first) { r.weak[e.alt ? 'alt' : e.guess ? 'mean' : 'hint'] = { d: e.day, ok: [] }; if (!old) r.fresh = 1; }
      return { kept: true };
    }
    if (!r.wins.some(x => x[0] === e.day && x[1] === e.q)) r.wins = r.wins.concat([[e.day, e.q, inTime]]).slice(-WINS);
    ease(r, e.day, e.q, inTime);
    if (e.slow) r.weak.slow = { d: e.day, ok: [] };                                 // 「少し考えた」という自己申告。計った時間とは分ける
    if (e.ab === 'speed' && inTime === 0) r.weak.speed = { d: e.day, ok: [] };     // 言えたが、計った時間が目標より遅い
    if (!old || old.fresh) { r.i = 0; r.due = e.day + STEPS[0]; delete r.fresh; }
    else if (old.due <= e.day) {
      if (r.back !== undefined) { r.i = r.back; delete r.back; }                   // 翌日に言えたら、失敗した元の間隔へ
      else { if (r.i >= STABLE && !r.stable) r.stable = e.day; r.i = Math.min(r.i + 1, STEPS.length - 1); }
      r.due = e.day + STEPS[r.i];
    }                                                                              // 期限の前の成功は、成果だけ残す
    return { step: r.i, due: r.due };
  }
  // 苦手の解除：理由ごとに成功2回、うち1回は別の日。速さは「計って、目標の時間内だった」成功だけ
  function ease(r, day, q, inTime) {
    Object.keys(r.weak).forEach(why => {
      if (why === 'speed' && inTime !== 1) return;
      const x = r.weak[why], ok = x.ok.concat(x.ok.some(a => a[0] === day && a[1] === q) ? [] : [[day, q]]);
      if (ok.length >= 2 && ok.some(a => a[0] !== ok[0][0])) delete r.weak[why];
      else r.weak[why] = { d: x.d, ok: ok.slice(-3) };
    });
  }
  // 週ごと・能力ごとの集計。端末ごとに分けて持つので、2台を統合しても二重に数えない
  function count(s, e, win, ms, inTime) {
    const a = s.agg[s.dev] = s.agg[s.dev] || {}, wk = a[weekOf(e.day)] = a[weekOf(e.day)] || {}, k = e.ab + ':' + e.form;
    const c = wk[k] = wk[k] || { n: 0, ok: 0 }, up = x => { c[x] = (c[x] || 0) + 1; };
    if (e.r === null) { up('un'); return; }           // 評価できない：成功率の分母に入れない
    if (!e.first) { up('re'); return; }               // 同じ回のやり直し
    c.n++; if (win) c.ok++;
    if (e.r === 1 && e.self && win) up('sf');         // 自己申告の成功（ok の内訳）
    if (e.r === 1 && e.hint) up('hi'); if (e.r === 1 && e.alt) up('al');
    if (!win) return;
    if (ms === null) { up('nt'); return; }            // できたが、時間は未計測
    up('tn'); if (inTime === 1) up('ti');
    const b = Math.min(40, Math.floor(ms / 500)); c.b = c.b || {}; c.b[b] = (c.b[b] || 0) + 1;   // 0.5秒ごとの分布（中央値を出すため）
  }
  function trim(s, day) { s.log = s.log.filter(x => x.d > day - LOG_DAYS); return s; }

  /* ---------- 読み取り ---------- */
  // 習得の確認：ちがう問題3つ・2日以上・残っている苦手なし。瞬発力は「計って時間内」の成功だけで数える
  function mastered(k, r) {
    if (!r || Object.keys(r.weak).length) return false;
    const w2 = k.endsWith('|speed') ? r.wins.filter(x => x[2] === 1) : r.wins;
    return new Set(w2.map(x => x[1])).size >= 3 && new Set(w2.map(x => x[0])).size >= 2;
  }
  function status(r) {
    if (!r) return '未評価'; if (r.stable) return '定着';
    if (r.back !== undefined || !r.wins.length) return r.n || Object.keys(r.weak).length ? '学習中' : '前の記録';
    return new Set(r.wins.map(x => x[0])).size >= 2 ? '定着中' : '想起できる';
  }
  function due(s, day) {
    return Object.keys(s.skills).map(k => { const r = s.skills[k]; return { k, r, rank: r.back !== undefined && r.due <= day ? 0 : r.due < day ? 1 : r.due === day ? 2 : 9 }; })
      .filter(x => x.rank < 9).sort((a, b) => a.rank - b.rank || a.r.due - b.r.due || (a.k < b.k ? -1 : 1));
  }
  function sum(rows) {
    const o = { n: 0, ok: 0, b: {} };
    rows.forEach(c => Object.keys(c).forEach(x => { if (x === 'b') Object.keys(c.b).forEach(i => { o.b[i] = (o.b[i] || 0) + c.b[i]; }); else o[x] = (o[x] || 0) + c[x]; }));
    return o;
  }
  function median(b) {   // 0.5秒きざみの分布から。秒で返す（無ければ null）
    const ks = Object.keys(b || {}).map(Number).sort((x, y) => x - y), n = ks.reduce((t, k) => t + b[k], 0); if (!n) return null;
    let t = 0; for (const k of ks) { t += b[k]; if (t * 2 >= n) return (k + .5) / 2; }
  }
  // 成長の集計：能力（と問題の形）ごとに、週をまたいで合計する
  function growth(s, from, to, byForm) {
    const out = {};
    Object.values(s.agg).forEach(a => Object.keys(a).forEach(wk => { if (+wk < from || +wk > to) return; Object.keys(a[wk]).forEach(k => { const g = byForm ? k : k.split(':')[0]; (out[g] = out[g] || []).push(a[wk][k]); }); }));
    Object.keys(out).forEach(k => {
      const c = sum(out[k]);
      out[k] = Object.assign(c, { rate: c.n ? c.ok / c.n : null, inTime: c.tn ? (c.ti || 0) / c.tn : null, sec: median(c.b) });
    });
    return out;
  }

  /* ---------- 保存 ---------- */
  let last = { ok: true, why: '' };
  const readJson = k => { const raw = w.localStorage.getItem(k); return raw === null ? null : JSON.parse(raw); };
  function valid(s) {
    return isObj(s) && s.v === 1 && typeof s.dev === 'string' && int(s.seq) && isObj(s.skills) && Array.isArray(s.log) && isObj(s.agg) && Object.values(s.agg).every(isObj) &&
      s.log.every(x => isObj(x) && typeof x.id === 'string' && int(x.d)) && (s.skip === undefined || Array.isArray(s.skip) && s.skip.every(x => isObj(x) && typeof x.id === 'string' && int(x.d) && typeof x.p === 'string' && SKIP_WHY[x.y])) &&
      Object.values(s.skills).every(r => isObj(r) && int(r.i) && r.i >= 0 && r.i < STEPS.length && int(r.due) && int(r.at) && Array.isArray(r.wins) && isObj(r.weak));
  }
  // 読めない記録は、消さず・上書きせずに止まる
  function load() {
    try { const s = readJson(KEY); if (s === null) return null; if (!valid(s)) throw Error('形がちがう'); return s; }
    catch (e) { last = { ok: false, why: '記録帳を読めません（' + e.message + '）' }; return false; }
  }
  function save(s) {
    try { w.localStorage.setItem(KEY, JSON.stringify(s)); last = { ok: true, why: '' }; return true; }
    catch (e) { last = { ok: false, why: '記録帳を保存できませんでした。端末の空きを確認してください' }; return false; }
  }
  // 番号の頭＝その表現のあるユニット（u01.…）。どのユニットを記録するかは、呼ぶ側が渡す targets で決まる（教材の ledger。learning-course-kit.js）
  const DATA = () => w.LEARNING_COURSE_DATA;
  const pre = target => { const d = DATA(), u = d && d.units.find(x => !x.trial && x.targets.some(t => t.id === target)); return (u ? u.id : 'u01') + '.'; };
  const cardTarget = id => { const d = DATA(), g = d && d.coreById && d.coreById(id); return g ? g.target : null; };
  const cardIn = (id, targets) => { if (id.startsWith('d.')) return false;   // 新しい会話の記録（deep-engine.js）は、照合に入れない
    const t = cardTarget(id); return !targets || t === null || targets.includes(t); };
  const oldCounts = targets => {
    let c = 0, f = 0;
    try { const x = readJson(COURSE_KEY); Object.values((x && x.records) || {}).forEach(r => { if (!targets || targets.includes(r.target)) c += r.attempts || 0; }); } catch (e) {}
    try { const x = readJson(FLASH_KEY); Object.entries((x && x.cards) || {}).forEach(([id, r]) => { if (cardIn(id, targets)) f += r.n || 0; }); } catch (e) {}
    return { c, f };
  };
  // 最初の1回だけ：コースと瞬発カードの「段階」と「次の復習日」を写す。成功の回数・時間・ヒントは作らない
  function seed(s, targets, day) {
    if (s.seed) return s.seed;
    const n = { c: 0, f: 0 };
    const put = (item, ab, i, dueDay, ok) => {
      const k = sid(item, ab), o = s.skills[k];
      const r = o || { i, due: dueDay, at: day, wins: [], weak: {}, n: 0, ok: 0, old: 1 };
      if (o) { r.i = Math.min(o.i, i); r.due = Math.min(o.due, dueDay); }          // 2か所にあるときは、低い段階・早い日
      if (!ok) r.weak[ab === 'speed' ? 'recall' : ab] = { d: day - 1, ok: [] };
      s.skills[k] = r;
    };
    let x = null; try { x = readJson(COURSE_KEY); } catch (e) {}
    Object.values((x && x.records) || {}).forEach(r => {
      const m = isObj(r) && KIND[r.kind]; if (!m || !targets.includes(r.target) || !int(r.due) || !int(r.level)) return;
      put(pre(r.target) + (r.feature ? 'sound-' + r.feature : r.group || r.target), m[0], Math.min(Math.max(r.level, 0), STEPS.length - 1), r.due, !!r.ok); n.c++;
    });
    x = null; try { x = readJson(FLASH_KEY); } catch (e) {}
    Object.keys((x && x.cards) || {}).forEach(id => {
      const r = x.cards[id]; if (!isObj(r) || !int(r.due) || r.s !== undefined || !cardIn(id, targets)) return;
      put(pre(cardTarget(id)) + id, 'speed', r.lv < 3 ? 0 : Math.min((r.step || 0) + 1, STEPS.length - 1), r.due, !r.weak); n.f++;
    });
    s.seed = { day, c: n.c, f: n.f }; s.targets = targets.slice();
    const b = oldCounts(targets); s.base = { c: b.c, f: b.f };
    return s.seed;
  }
  function open(targets, day) {
    let s = load(); if (s === false) return null;
    if (s === null) s = empty();
    if (!s.seed) { seed(s, targets, day); if (!save(s)) return null; }
    return s;
  }
  // コースの1問。earlier ＝ この回の、これより前の答え
  function fromCourse(item, ok, a, o) {
    const m = KIND[item.kind]; if (!m || !a) return null;
    const hint = a.hintLevel === 'pattern' || a.hintLevel === 'word', alt = a.outcome === 'alternative';
    const same = x => x.target === item.target && (x.group || '') === (item.group || '') && (x.feature || '') === (item.feature || '') && (KIND[x.kind] || [])[0] === m[0];
    const failed = x => ['unable', 'incorrect', 'skipped'].includes(x.assessment && x.assessment.outcome);
    const objective = a.method === 'objective', done = a.outcome === 'correct' || (a.method === 'self' && a.outcome !== 'unable' && a.outcome !== 'skipped');
    // 聞き直し・低速・文字で確認は、正解でも「助けあり」。前と同じく失敗とは別に残す
    const helped = !hint && ['listen', 'sound', 'react'].includes(item.kind) && !!a.assisted && done;
    const stuck = a.method === 'self' && a.outcome === 'assisted' && !hint;
    return { day: o.day, item: pre(item.target) + (item.feature ? 'sound-' + item.feature : item.group || item.target), ab: m[0], form: o.applied && item.kind === 'related' ? 'scene' : m[1], q: (['contrast', 'nuance', 'mean', 'sound'].includes(item.kind) ? item.kind + ':' : '') + item.target + '-' + item.slot, r: done && !stuck || helped ? 1 : 0,
      first: !o.retry && !(o.earlier || []).some(x => same(x) && failed(x)), hint: hint || helped, alt, self: !objective, slow: a.outcome === 'considered', src: item.kind,
      ms: Number.isFinite(a.speechStartMs) ? a.speechStartMs : objective && Number.isFinite(o.ms) ? o.ms : undefined };
  }
  function fromFlash(id, lv, q, ok, first, day) {
    return { day, item: pre(cardTarget(id)) + id, ab: 'speed', form: { 1: 'chunk', 2: 'basic', 3: 'scene' }[lv] || 'basic', q: lv === 1 ? id + ':chunk' : q, r: ok ? 1 : 0, first, self: true, src: 'flash' };
  }
  // 並行して記録している間の照合：いまの記録で増えた回数と、記録帳に入った回数
  function compare(day) {
    const s = load(); if (!s) return { none: s === null, broken: s === false, why: last.why };
    const now = oldCounts(s.targets), rows = s.log, cnt = k => (s.cnt && s.cnt[k]) || 0;
    let oldDue = 0; try { const x = readJson(COURSE_KEY); Object.values((x && x.records) || {}).forEach(r => { if ((s.targets || []).includes(r.target) && r.due <= day) oldDue++; }); } catch (e) {}
    try { const x = readJson(FLASH_KEY); Object.entries((x && x.cards) || {}).forEach(([id, r]) => { if (r.due <= day && cardIn(id, s.targets)) oldDue++; }); } catch (e) {}
    return { since: s.seed && s.seed.day, course: { old: now.c - s.base.c, now: cnt('c') }, flash: { old: now.f - s.base.f, now: cnt('f') }, due: { old: oldDue, now: due(s, day).length }, skills: Object.keys(s.skills).length, log: rows.length, size: JSON.stringify(s).length, growth: growth(s, weekOf(day) - 21, day) };
  }

  /* ---------- バックアップ（形式13） ---------- */
  const mergeSkill = (x, y) => {
    const xn = x.n || 0, yn = y.n || 0, newer = x.at > y.at || (x.at === y.at && (xn > yn || xn === yn && (x.due < y.due || (x.due === y.due && JSON.stringify(x) <= JSON.stringify(y))))), n = newer ? x : y, o = newer ? y : x;
    if (JSON.stringify(x) === JSON.stringify(y)) return x;
    // 同じ端末の、前に書き出した控え（回数も成功の記録も、もう片方に全部入っている）なら、進んでいるほうをそのまま使う
    const has = (p, q) => q.wins.every(z => p.wins.some(v => v[0] === z[0] && v[1] === z[1]) || (p.wins.length === WINS && z[0] <= p.wins[0][0]));
    if (newer ? xn >= yn && has(x, y) : yn >= xn && has(y, x)) return n;
    const wins = []; n.wins.concat(o.wins).sort((p, q) => p[0] - q[0] || (String(p[1]) < String(q[1]) ? -1 : 1)).forEach(z => { if (!wins.some(v => v[0] === z[0] && v[1] === z[1])) wins.push(z); });
    const r = Object.assign({}, n, { wins: wins.slice(-WINS), weak: Object.assign({}, x.at === y.at && xn === yn ? o.weak : {}, n.weak), n: Math.max(x.n || 0, y.n || 0), ok: Math.max(x.ok || 0, y.ok || 0) });
    const was = n.was || o.was || (!n.stable && o.stable); if (was) r.was = was;
    return r;
  };
  const byId = (a, b) => { const p = a.split('.'), q = b.split('.'); return p[0] < q[0] ? -1 : p[0] > q[0] ? 1 : p[1] - q[1]; };   // 端末 → 記録した順
  function merge(a, b, day) {
    const s = JSON.parse(JSON.stringify(a)), ids = new Set();
    // 同じ答えは1つにまとめる。聞き取れなかった理由は、片方だけにあっても残し、両方にあれば、あとで直したほうを使う
    const why = new Map(), newer = (x, y) => (y[2] || 0) - (x[2] || 0) || (String(x) < String(y) ? 1 : -1);
    a.log.concat(b.log).forEach(x => { if (Array.isArray(x.y) && (!why.has(x.id) || newer(why.get(x.id), x.y) > 0)) why.set(x.id, x.y); });
    s.log = a.log.concat(b.log).filter(x => !ids.has(x.id) && ids.add(x.id)).map(x => why.has(x.id) ? Object.assign({}, x, { y: why.get(x.id) }) : x).sort((x, y) => x.d - y.d || byId(x.id, y.id));
    const sk = new Map(); (a.skip || []).concat(b.skip || []).forEach(x => { const o = sk.get(x.id); if (!o || (x.off || 0) > (o.off || 0)) sk.set(x.id, x); });
    if (sk.size) s.skip = Array.from(sk.values()).sort((x, y) => x.d - y.d || byId(x.id, y.id));
    Object.keys(b.skills).forEach(k => { s.skills[k] = s.skills[k] ? mergeSkill(a.skills[k], b.skills[k]) : b.skills[k]; });
    Object.keys(b.agg).forEach(dev => {
      const m = s.agg[dev] = s.agg[dev] || {};
      Object.keys(b.agg[dev]).forEach(wk => { const t = m[wk] = m[wk] || {}; Object.keys(b.agg[dev][wk]).forEach(k => { const y = b.agg[dev][wk][k], x = t[k], tot = c => (c.n || 0) + (c.re || 0) + (c.un || 0); if (!x || tot(y) > tot(x)) t[k] = y; }); });
    });
    s.since = a.since === null ? b.since : b.since === null ? a.since : Math.min(a.since, b.since);
    return int(day) ? trim(s, day) : s;
  }
  // 読み込みのあと、照合の起点を合わせ直す（いまの記録の回数も読み込みで変わるため）
  function rebase(s) { const c = oldCounts(s.targets), x = s.cnt || {}; s.base = { c: c.c - (x.c || 0), f: c.f - (x.f || 0) }; return s; }
  // 返り値：true＝入れた・変えなくてよい / false＝保存できなかった
  function restore(inc, mode, day) {
    const cur = load();
    if (inc === undefined || inc === null) { if (cur) return save(rebase(cur)); return true; }   // 形式12まで：端末の記録帳はそのまま
    if (!valid(inc)) throw Error('バックアップの中の学習記録（記録帳）を読めませんでした。');
    if (mode !== 'replace' && cur === false) throw Error('この端末の記録帳を読めないため、統合できません。');
    let s;
    if (mode !== 'replace' && cur) s = merge(cur, inc, day);
    else { s = JSON.parse(JSON.stringify(inc)); s.dev = newId(); s.seq = 0; }                     // 別の端末として数え始める（集計は残る）
    return save(rebase(s));
  }
  // 本人が原因を直したとき：目安は残し、直したものを別に入れる。learning-next.js の SAVE_CAUSE が false なら何もしない
  function setCause(id, guess, fixed) {
    if (!w.LEARNING_NEXT || w.LEARNING_NEXT.SAVE_CAUSE !== true) return false;
    const s = load(); if (!s) return false; const x = s.log.find(v => v.id === id); if (!x) return false; x.y = [guess || '', fixed || '', ((x.y && x.y[2]) || 0) + 1]; return save(s);   // 3つ目は直した回数（統合のとき、新しいほうを選ぶ）
  }
  /* 飛ばした所と理由。place は「speaking:listen」のような練習の名前。取り消しても行は残し、印だけ付ける（統合で戻らないように） */
  function skip(place, why, day) {
    if (!w.LEARNING_NEXT || w.LEARNING_NEXT.ON !== true || !SKIP_WHY[why] || !int(day)) return false;
    const s = load(); if (!s) return false; s.skip = (s.skip || []).map(x => x.p === place && x.d === day && !x.off ? Object.assign({}, x, { off: 1 }) : x).concat([{ id: s.dev + '.' + (++s.seq), d: day, p: place, y: why }]).filter(x => day - x.d < SKIP_DAYS); return save(s);
  }
  function unskip(place, day) { if (!w.LEARNING_NEXT || w.LEARNING_NEXT.ON !== true) return false; const s = load(); if (!s || !s.skip) return false; s.skip = s.skip.map(x => x.p === place && x.d === day ? Object.assign({}, x, { off: 1 }) : x); return save(s); }
  const skipped = (s, place, day) => ((s && s.skip) || []).filter(x => x.p === place && !x.off && x.d <= day).slice(-1)[0] || null;
  function tally(s, src) { s.cnt = s.cnt || {}; s.cnt[src] = (s.cnt[src] || 0) + 1; }
  // 画面用：記録して、照合の回数も進める
  function log(targets, e, src) {
    try { const s = open(targets, e.day); if (!s) return false; add(s, e); if (src === 'c' || e.first) tally(s, src); trim(s, e.day); return save(s); }
    catch (err) { last = { ok: false, why: '記録帳に書けませんでした（' + (err && err.message) + '）' }; return false; }
  }
  w.LEARNING_LEDGER = { KEY, STEPS, ABILITY, TARGET, empty, add, trim, mastered, status, due, growth, median, valid, load, save, seed, open, log, fromCourse, fromFlash, compare, merge, restore, setCause, skip, unskip, skipped, SKIP_WHY, weekOf, last: () => last };
})(typeof window !== 'undefined' ? window : globalThis);
