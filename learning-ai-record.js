/* AIとの会話の結果の記録（設計 C-36、バックアップ形式16）。
   残すもの：苦手（表現・直した言い方・理由・日）、自分用の問題、会話ごとの評価の数、会話した秒数。
   残さないもの：会話の文、声、AIの答えの全部。前からの記録（コース・瞬発カード・記録帳）は、ここからは変えない。
   同じものを2回入れても、1回と数える（会話の番号・表現の鍵・その日の答え）。取り消しても行は残し、統合で戻らないようにする */
(function (w) {
  'use strict';
  const KEY = 'english_app_ai_v1', STEPS = [1, 3, 7, 14, 30, 60, 180], VIEWS = ['intent', 'accuracy', 'natural', 'choice', 'combine'], ST = ['ok', 'part', 'no', 'na'];
  const isObj = v => !!v && typeof v === 'object' && !Array.isArray(v), int = Number.isInteger, str = (v, n) => typeof v === 'string' && v.trim().length > 0 && v.length <= n;
  const newId = () => Date.now().toString(36) + Math.floor(Math.random() * 46656).toString(36), copy = v => JSON.parse(JSON.stringify(v));
  const norm = s => String(s || '').toLowerCase().replace(/[’‘]/g, "'").replace(/[^a-z0-9' ]+/g, ' ').replace(/\s+/g, ' ').trim();
  const today = () => { const d = new Date(); return Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000; };
  const empty = () => ({ v: 1, dev: newId(), auto: false, weak: {}, mats: {}, talks: {} });
  const okW = x => isObj(x) && str(x.better, 300) && typeof x.why === 'string' && int(x.at) && int(x.due) && int(x.i) && x.i >= 0 && x.i < STEPS.length && Array.isArray(x.from) && ['on', 'off'].includes(x.st) && int(x.rev) && int(x.n);
  const okM = x => isObj(x) && str(x.en, 200) && str(x.ja, 200) && typeof x.scene === 'string' && typeof x.why === 'string' && typeof x.key === 'string' && ['on', 'stop'].includes(x.st) && int(x.rev);
  const okT = x => isObj(x) && int(x.d) && Number.isFinite(x.sec) && x.sec >= 0 && isObj(x.s) && int(x.rev);
  const valid = s => isObj(s) && s.v === 1 && typeof s.dev === 'string' && isObj(s.weak) && isObj(s.mats) && isObj(s.talks) && Object.values(s.weak).every(okW) && Object.values(s.mats).every(okM) && Object.values(s.talks).every(okT);
  let broken = false;
  function load() { let raw; try { raw = w.localStorage.getItem(KEY); } catch (e) { broken = true; return empty(); } if (raw === null) { broken = false; return empty(); } try { const s = JSON.parse(raw); if (!valid(s)) throw 0; broken = false; return s; } catch (e) { broken = true; return empty(); } }   // 読めない記録は、上書きしない
  function save(s) { if (broken) return false; try { w.localStorage.setItem(KEY, JSON.stringify(s)); return true; } catch (e) { return false; } }

  /* ---- 照合 ---- AIが番号を付けなくても、教材にある表現なら、その教材で復習する */
  const RE = { 'pick-up': /\bpick(s|ed|ing)?\b.*\bup\b/, care: /\bt(ake|akes|ook|aking|aken) (good |great )?care of\b/, 'give-hand': /\b(give|gave|giving|given)\b.*\ba hand\b/, 'be-ready': /\bready (for|to)\b/, 'be-late': /\b(be|am|is|are|was|were|i'm|running|run) late\b/, 'be-worried': /\bworr(y|ied|ying) about\b/, 'work-on': /\bwork(s|ed|ing)? on\b/, 'feel-like': /\b(feel|feels|felt|feeling) like\b/, 'have-time': /\b(have|has|had|having)\b.*\btime (for|to)\b/, 'buy-for': /\b(buy|buys|bought|buying)\b.* for (me|him|her|them|you|us|my)\b/, send: /\b(send|sends|sent|sending)\b/, tell: /\b(tell|tells|told|telling) (me|him|her|them|you|us|my)\b/, ask: /\b(ask|asks|asked|asking) (me|him|her|them|you|us|my)\b/, show: /\b(show|shows|showed|showing|shown) (me|him|her|them|you|us|my)\b/, bring: /\b(bring|brings|brought|bringing)\b/ };
  function findTarget(better, D) { const t = norm(better); return Object.keys(RE).find(id => D.byId(id) && RE[id].test(t)) || null; }
  const SMALL = new Set(['a', 'an', 'the', 'i', 'you', 'he', 'she', 'it', 'we', 'they', 'me', 'him', 'her', 'them', 'us', 'my', 'your', 'to', 'is', 'am', 'are', 'was', 'were', 'very', 'really', 'now']);
  const words = s => norm(s).split(' ').filter(x => x && !SMALL.has(x));
  // 同じ中身か：小さな語をのぞいて同じ、短いほう（2語以上）が全部入っている、または3語以上・4分の3以上が同じ
  function near(a, b) { const x = words(a), y = words(b), [p, q] = x.length <= y.length ? [x, y] : [y, x], c = p.filter(t => q.includes(t)).length; return norm(a) === norm(b) || p.length >= 2 && c === p.length || c >= 3 && c / p.length >= .75; }
  function keyOf(s, c, D) {
    const t = c.target && D.byId(c.target) ? c.target : findTarget(c.better, D); if (t) return { key: 't:' + t, target: t };
    const same = Object.keys(s.weak).find(k => k.startsWith('x:') && near(s.weak[k].better, c.better)); return { key: same || 'x:' + norm(c.better).slice(0, 120), target: null };
  }
  // コースの記録で、もう苦手になっていて、明日までに復習が来るもの
  function planned(target, day, course) { return Object.values((course && course.records) || {}).some(r => r.target === target && !r.group && r.ok === false && ['build', 'transfer', 'fast', 'combine', 'extend'].includes(r.kind) && r.due <= day + 1); }
  /* 候補の見込み：new＝新しく入れる / again＝前にもあった苦手 / planned＝コースの復習にもう入っている / done＝この会話から、もう入れた */
  function look(s, c, talkId, day, D, course) { const { key, target } = keyOf(s, c, D), o = s.weak[key]; return { key, target, state: o && o.st === 'on' && o.from.includes(talkId) ? 'done' : target && planned(target, day, course) ? 'planned' : o ? 'again' : 'new' }; }
  function register(s, cands, talkId, day, D, course) {
    const out = []; cands.forEach(c => {
      const r = look(s, c, talkId, day, D, course); out.push(r); if (r.state === 'done' || r.state === 'planned') return; const o = s.weak[r.key];
      if (!o) s.weak[r.key] = { ...(r.target ? { target: r.target } : {}), better: String(c.better).slice(0, 300), why: String(c.why || '').slice(0, 400), at: day, due: day + 1, i: 0, n: 0, from: [talkId], st: 'on', rev: 1 };
      else { if (o.st === 'on' && o.i > 0) o.back = o.back === undefined ? o.i : o.back; o.due = Math.min(o.due, day + 1); if (o.st === 'off') { o.i = 0; o.due = day + 1; delete o.back; } o.st = 'on'; o.better = String(c.better).slice(0, 300); o.why = String(c.why || '').slice(0, 400); o.from = o.from.concat(talkId).slice(-20); o.rev++; }
    }); return out;
  }
  // 会話の中の指摘を、あとで「ちがう」とした・英文を直したとき：その会話だけが理由の苦手は外す
  function sync(s, talkId, cands, D) { const keep = new Set(cands.map(c => keyOf(s, c, D).key)); let n = 0; Object.keys(s.weak).forEach(k => { const o = s.weak[k]; if (!o.from.includes(talkId) || keep.has(k)) return; o.from = o.from.filter(x => x !== talkId); o.rev++; n++; if (!o.from.length) o.st = 'off'; }); return n; }
  const set = (s, key, st) => { const o = s.weak[key]; if (!o || !['on', 'off'].includes(st) || o.st === st) return false; o.st = st; o.rev++; if (st === 'on' && !o.from.length) o.from = ['me']; return true; };
  function edit(s, key, better) { const o = s.weak[key]; if (!o || !str(better, 300) || !/[a-z]/i.test(better)) return false; o.better = better.trim(); o.rev++; return true; }

  /* ---- 復習 ---- 間隔はほかの復習と同じ。1日に数えるのは最初の答えだけ */
  function answer(s, key, ok, day) {
    const o = s.weak[key]; if (!o || o.st !== 'on' || o.last === day || o.due > day) return false; o.last = day; o.n++;
    if (!ok) { if (o.back === undefined && o.i > 0) o.back = o.i; o.due = day + 1; o.ok = 0; return true; }
    o.ok = (o.ok || 0) + 1; if (o.back !== undefined) { o.i = o.back; delete o.back; } else o.i = Math.min(o.i + 1, STEPS.length - 1); o.due = day + STEPS[o.i]; return true;
  }
  const usable = (s, key) => Object.keys(s.mats).filter(id => s.mats[id].key === key && s.mats[id].st === 'on');
  const dueKeys = (s, day) => Object.keys(s.weak).filter(k => s.weak[k].st === 'on' && s.weak[k].due <= day).sort((a, b) => s.weak[a].due - s.weak[b].due || (a < b ? -1 : 1));
  // 教材で復習するもの → コースの「今日の復習」に混ぜる
  const dueTargets = (day = today()) => { const s = load(); return dueKeys(s, day).filter(k => s.weak[k].target).map(k => s.weak[k].target); };
  // 教材にないもの → 確かめた自分用の問題で
  const dueOwn = (s, day) => dueKeys(s, day).filter(k => !s.weak[k].target && usable(s, k).length).map(k => { const ids = usable(s, k).sort((a, b) => (s.mats[a].used || 0) - (s.mats[b].used || 0) || (a < b ? -1 : 1)); return { key: k, id: ids[0], m: s.mats[ids[0]] }; });
  function answerTarget(target, ok, day = today()) { const s = load(); return !broken && answer(s, 't:' + target, ok, day) && save(s); }
  /* ---- 自分用の問題 ---- 確かめたものだけを入れる。by＝だれが確かめたか（me／auto） */
  const matId = en => 'm:' + norm(en).slice(0, 150);
  function addMat(s, key, m, by, day) { if (!['me', 'auto'].includes(by) || !okM({ ...m, key, st: 'on', rev: 1 }) || !s.weak[key]) return false; const id = matId(m.en), o = s.mats[id]; if (o && o.st === 'on') return false; if (o && by === 'auto') return false;   // 本人が止めたものを、自動で戻さない
    s.mats[id] = { key, en: m.en, ja: m.ja, scene: m.scene, why: m.why, by, at: day, st: 'on', rev: o ? o.rev + 1 : 1, used: o ? o.used || 0 : 0 }; return true; }
  const stopMat = (s, id, stop = true) => { const o = s.mats[id], st = stop ? 'stop' : 'on'; if (!o || o.st === st) return false; o.st = st; if (!stop) o.by = 'me'; o.rev++; return true; };
  function editMat(s, id, x) { const o = s.mats[id]; if (!o || !str(x.en, 200) || !/[a-z]/i.test(x.en) || !str(x.ja, 200)) return false; o.en = x.en.trim(); o.ja = x.ja.trim(); if (typeof x.scene === 'string') o.scene = x.scene.trim().slice(0, 200); o.by = 'me'; o.rev++; return true; }
  /* ---- 会話の結果 ---- 一部達成は、成功とも失敗とも分ける。評価なしは、割合に入れない */
  function tally(list) { const s = {}; VIEWS.forEach(v => { s[v] = [0, 0, 0, 0]; list.forEach(e => { const i = ST.indexOf(e.states[v]); if (i >= 0) s[v][i]++; }); }); return s; }
  // 同じ会話は1回だけ。もう一度入れると、直した評価に置きかわる。返り値の first が true のときだけ、学習時間に足す
  function setTalk(s, id, x) { const o = s.talks[id], sum = tally(x.evals || []), n = { d: o ? o.d : x.day, mode: x.mode, sec: o ? Math.max(o.sec, x.sec || 0) : Math.max(0, Math.round(x.sec || 0)), s: sum, rev: o ? o.rev : 1 }; if (o && JSON.stringify(o) === JSON.stringify(n)) return { first: false }; if (o) n.rev++; s.talks[id] = n; return { first: !o }; }
  function results(s, from, to) { const r = { talks: 0, sec: 0, s: {} }; VIEWS.forEach(v => { r.s[v] = [0, 0, 0, 0]; }); Object.values(s.talks).forEach(t => { if (t.d < from || t.d > to) return; r.talks++; r.sec += t.sec; VIEWS.forEach(v => (t.s[v] || []).forEach((n, i) => { r.s[v][i] += n; })); }); return r; }
  const change = f => { const s = load(); if (broken) return null; const r = f(s); return save(s) ? r : null; };

  /* ---- バックアップ（形式16） ---- 順番を変えても、くり返しても同じ結果になる */
  // 同点のときは、決まった欄だけを比べて選ぶ（大きいほうを取る欄や、別に選ぶ欄は見ない）
  const pick = (o, ks) => JSON.stringify(ks.map(k => o[k] === undefined ? null : o[k])), text = (a, b, ks) => a.rev !== b.rev ? (a.rev > b.rev ? a : b) : pick(a, ks) <= pick(b, ks) ? a : b, PLAN = ['i', 'due', 'n', 'last', 'ok', 'back'];
  function mergeW(a, b) {
    if (JSON.stringify(a) === JSON.stringify(b)) return a; const t = text(a, b, ['st', 'better', 'why', 'target']), L = x => x.last || 0, p = a.n !== b.n ? (a.n > b.n ? a : b) : L(a) !== L(b) ? (L(a) > L(b) ? a : b) : a.due !== b.due ? (a.due < b.due ? a : b) : pick(a, PLAN) <= pick(b, PLAN) ? a : b;
    const r = { ...t }; PLAN.forEach(k => { if (p[k] === undefined) delete r[k]; else r[k] = p[k]; });
    r.at = Math.min(a.at, b.at); r.from = t.st === 'on' && a.st === 'on' && b.st === 'on' && a.rev === b.rev ? Array.from(new Set(a.from.concat(b.from))).sort().slice(-20) : t.from.slice().sort(); return r;
  }
  function merge(a, b) {
    const s = copy(a), put = (n, f) => Object.keys(b[n]).forEach(k => { s[n][k] = s[n][k] ? f(s[n][k], b[n][k]) : copy(b[n][k]); });
    put('weak', mergeW); put('mats', (x, y) => ({ ...text(x, y, ['st', 'key', 'en', 'ja', 'scene', 'why', 'by']), at: Math.min(x.at || 0, y.at || 0), used: Math.max(x.used || 0, y.used || 0) })); put('talks', (x, y) => ({ ...text(x, y, ['s', 'mode']), d: Math.min(x.d, y.d), sec: Math.max(x.sec, y.sec) })); return s;
  }
  function restore(inc, mode) {   // true＝入れた・変えなくてよい / false＝保存できなかった
    if (inc === undefined || inc === null) return true;                 // 形式15まで：端末の記録はそのまま
    if (!valid(inc)) throw Error('バックアップの中の、AIの結果の記録を読めませんでした。');
    let has; try { has = w.localStorage.getItem(KEY) !== null; } catch (e) { return false; }
    const cur = load(); if (mode !== 'replace' && broken) throw Error('この端末の、AIの結果の記録を読めないため、統合できません。');
    broken = false; const s = mode !== 'replace' && has ? merge(cur, inc) : { ...copy(inc), dev: newId() }; return save(s);
  }
  w.LEARNING_AI_RECORD = { KEY, STEPS, VIEWS, empty, valid, load, save, change, today, findTarget, near, keyOf, look, register, sync, set, edit, answer, answerTarget, usable, dueKeys, dueTargets, dueOwn, matId, addMat, stopMat, editMat, tally, setTalk, results, merge, restore, isBroken: () => broken };
  if (w.LEARNING_COURSE && w.LEARNING_COURSE.setExtraSource) w.LEARNING_COURSE.setExtraSource(dueTargets);
})(typeof window !== 'undefined' ? window : globalThis);
