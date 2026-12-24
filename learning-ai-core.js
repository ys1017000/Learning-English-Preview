/* AIの準備（設計 C-33）。まだどの画面からも使っていない。通信はしない。
   AIの答えを受け取ったあとの決まりだけ：形の確認、力ごとの判定、本人の修正、苦手の候補、会話の保存と再開、作った教材の区分。
   サーバー・指示文・鍵はここに置かない。 */
(function (w) {
  'use strict';
  const STATES = ['ok', 'part', 'no', 'na'];                    // 達成・一部達成・未達成・評価不能
  const VIEWS = ['intent', 'accuracy', 'natural', 'choice', 'combine'];
  const KINDS = ['error', 'suggest', 'unsure'];                 // はっきりした誤り・言いかえの提案・はっきりしない
  const isObj = v => !!v && typeof v === 'object' && !Array.isArray(v), str = (v, n) => typeof v === 'string' && v.trim().length > 0 && v.length <= n;
  const norm = s => String(s || '').toLowerCase().replace(/[’‘]/g, "'").replace(/[^a-z0-9' ]+/g, ' ').replace(/\s+/g, ' ').trim();
  /* 評価の形：{ v:1, id, states:{ intent… }, points:[{ kind, quote, better, why, target, sure:0〜1 }], sample }
     said＝本人が言った文（音声認識のまま）、targets＝教材にある表現の番号。形がおかしいものは、記録に使わない */
  // 音が同じ語。声からは区別できないので、つづりのちがいを本人の誤りにしない
  const SOUND = [['no', 'know'], ['your', "you're"], ['its', "it's"], ['there', 'their', "they're"], ['to', 'too', 'two'], ['right', 'write'], ['hear', 'here'], ['for', 'four'], ['by', 'buy', 'bye'], ['won', 'one'], ['week', 'weak'], ['meet', 'meat'], ['see', 'sea'], ['new', 'knew'], ['whole', 'hole'], ['wait', 'weight'], ['son', 'sun'], ['our', 'hour']];
  const sound = t => String(t).toLowerCase().replace(/[’‘]/g, "'").replace(/[^a-z0-9' ]+/g, ' ').trim().split(/\s+/).map(v => { const g = SOUND.find(a => a.includes(v)); return g ? g[0] : v; }).join(' ');
  function checkEval(x, said, targets) {
    const bad = why => ({ ok: false, why });
    if (!isObj(x) || x.v !== 1 || !str(x.id, 80)) return bad('形がちがう');
    if (!isObj(x.states) || !VIEWS.every(k => STATES.includes(x.states[k]))) return bad('4つの状態になっていない');
    if (!Array.isArray(x.points) || x.points.length > 5) return bad('指摘の数がおかしい');
    const text = norm(said), points = [], states = Object.assign({}, x.states); let same = 0;
    for (const p of x.points) {
      if (!isObj(p) || !KINDS.includes(p.kind) || !str(p.quote, 300) || !str(p.better, 300) || !str(p.why, 400) || !(p.sure >= 0 && p.sure <= 1)) return bad('指摘の形がちがう');
      if (!text.includes(norm(p.quote)) || !norm(p.quote)) continue;              // 言っていないことへの指摘は捨てる
      if (norm(p.quote) === norm(p.better)) continue;                             // 直しになっていない
      if (sound(p.quote) === sound(p.better)) { same++; continue; }               // 音が同じ
      // 「文は正しい」とした文に「誤り」は付けない。意味のちがいは、別の言い方の提案として見せる（復習には入れない）
      const kind = p.kind !== 'error' ? p.kind : states.accuracy === 'ok' ? 'suggest' : states.accuracy === 'na' || states.intent === 'na' ? 'unsure' : 'error';
      points.push({ kind, quote: p.quote, better: p.better, why: p.why, sure: p.sure, target: targets.includes(p.target) ? p.target : null });
    }
    if (same && !points.some(p => p.kind === 'error')) ['accuracy', 'natural'].forEach(k => { if (states[k] === 'part' || states[k] === 'no') states[k] = 'ok'; });
    return { ok: true, value: { v: 1, id: x.id, states, points, sample: str(x.sample, 500) ? x.sample : '' } };
  }
  // 力ごとの結果。一部達成は0.5にしない（成功に数えないが、「できなかった」とも分けて残す）。評価不能は数えない
  const ABILITY = { apply: ['intent', 'choice'], form: ['accuracy'], nuance: ['natural'], talk: ['intent'] };
  function result(ev, asr) {
    const out = {};
    Object.keys(ABILITY).forEach(a => { const s = ABILITY[a].map(k => ev.states[k]);
      out[a] = asr === 'failed' || s.includes('na') ? null : s.every(x => x === 'ok') ? 'ok' : s.includes('no') ? 'no' : 'part'; });
    return out;
  }
  // 本人の修正：元の評価は残し、有効な評価だけを変える。英文を直しても、発音・速さは直した文から決めない
  const wrap = (ev, said) => ({ said, ai: ev, fix: null, at: null });
  function fix(rec, change, at) {
    const f = Object.assign({}, rec.fix || {});
    if (change.states) { f.states = Object.assign({}, f.states || {}); Object.keys(change.states).forEach(k => { if (VIEWS.includes(k) && STATES.includes(change.states[k])) f.states[k] = change.states[k]; }); }
    if (str(change.said, 1000)) { f.said = change.said; f.noVoice = true; }
    if (Array.isArray(change.drop)) f.drop = Array.from(new Set((f.drop || []).concat(change.drop.filter(Number.isInteger))));
    return Object.assign({}, rec, { fix: f, at });
  }
  function effective(rec) {
    const f = rec.fix || {}, ev = rec.ai;
    return { id: ev.id, said: f.said || rec.said, voice: !f.noVoice, states: Object.assign({}, ev.states, f.states || {}), points: ev.points.filter((_, i) => !(f.drop || []).includes(i)) };
  }
  /* 苦手の候補：はっきりした誤りだけ。言いかえの提案・はっきりしない指摘・聞き取りの失敗は登録しない。
     同じ表現は1つにまとめ、1回の会話で3つまで。教材にあるものを先に。返り値は記録から毎回作り直すので、本人が直せば候補も変わる */
  const SURE = .8, MAX = 3;
  function candidates(recs, known) {
    const m = new Map();
    recs.forEach(rec => { if (rec.asr === 'failed') return; const e = effective(rec);
      e.points.forEach(p => { if (p.kind !== 'error' || p.sure < SURE) return; const k = p.target ? 't:' + p.target : 'x:' + norm(p.better), o = m.get(k) || { key: k, target: p.target, better: p.better, why: p.why, from: [], sure: 0 }; if (!o.from.includes(e.id)) o.from.push(e.id); o.sure = Math.max(o.sure, p.sure); m.set(k, o); }); });
    return Array.from(m.values()).map(c => Object.assign(c, { state: c.target && known && known[c.target] ? 'again' : 'new' }))
      .sort((a, b) => !!b.target - !!a.target || b.from.length - a.from.length || b.sure - a.sure).slice(0, MAX);
  }
  /* 会話：{ id, mode, st, turns:[{id,who,text}], evals:{turnId:rec}, done }。切れても、受け取った分は残して続けられる。同じ番号は1回だけ */
  const MODES = ['daily', 'scene', 'opinion', 'unit'], NEXT = { ready: ['live'], live: ['cut', 'ended'], cut: ['live', 'ended'], ended: ['reviewed'], reviewed: [] };
  const talk = (id, mode) => MODES.includes(mode) ? { id, mode, st: 'ready', turns: [], evals: {}, added: [] } : null;
  const move = (t, st) => NEXT[t.st].includes(st) ? Object.assign({}, t, { st }) : t;
  function turn(t, x) { if (t.st !== 'live' || !str(x.id, 80) || !['me', 'ai'].includes(x.who) || !str(x.text, 2000) || t.turns.some(y => y.id === x.id)) return t; return Object.assign({}, t, { turns: t.turns.concat([{ id: x.id, who: x.who, text: x.text, ...(x.asr === 'failed' ? { asr: 'failed' } : {}) }]) }); }
  function addEval(t, turnId, raw, targets) {
    const me = t.turns.find(y => y.id === turnId && y.who === 'me'); if (!me || t.evals[turnId]) return { talk: t, ok: false, why: '対象がない・評価ずみ' };
    const c = checkEval(raw, me.text, targets); if (!c.ok) return { talk: t, ok: false, why: c.why };
    return { talk: Object.assign({}, t, { evals: Object.assign({}, t.evals, { [turnId]: Object.assign(wrap(c.value, me.text), me.asr ? { asr: me.asr } : {}) }) }), ok: true };
  }
  // 登録は1つの候補につき1回だけ
  function register(t, cs) { const fresh = cs.filter(c => !t.added.includes(c.key)); return { talk: Object.assign({}, t, { added: t.added.concat(fresh.map(c => c.key)) }), add: fresh }; }
  /* AIが作った教材：候補 → 確認ずみ → 利用停止。確認ずみでないものは、正式な評価に使わない */
  function checkMaterial(m, have) {
    const no = []; if (!isObj(m)) return ['形がちがう'];
    if (!str(m.en, 200) || !/[A-Za-z]/.test(m.en)) no.push('英文がない'); if (!str(m.ja, 200) || !/[ぁ-んァ-ヶ一-龠]/.test(m.ja)) no.push('和訳がない'); if (!str(m.scene, 200)) no.push('場面がない'); if (!str(m.why, 400) || /^(自然|カジュアル|強い|ネイティブが使う)(だ|です|な)?(から|ため)?。?$/.test(m.why.trim())) no.push('理由がない');
    if (!str(m.target, 80)) no.push('対象の表現がない'); if (have.map(norm).includes(norm(m.en))) no.push('同じ英文がある');
    if (m.options !== undefined) { const o = m.options; if (!Array.isArray(o) || o.length < 2 || !o.every(x => isObj(x) && str(x.en, 200)) || !o.some(x => x.ok === true) || new Set(o.map(x => norm(x.en))).size !== o.length) no.push('選択肢がおかしい'); }
    return no;
  }
  const material = (m, have) => { const no = checkMaterial(m, have); return { m, state: no.length ? 'stopped' : 'candidate', no }; };
  const approve = (x, by) => x.state === 'candidate' && str(by, 40) ? Object.assign({}, x, { state: 'verified', by }) : x;
  const usable = x => x.state === 'verified';
  w.LEARNING_AI = { STATES, VIEWS, KINDS, MODES, SURE, MAX, checkEval, result, wrap, fix, effective, candidates, talk, move, turn, addEval, register, checkMaterial, material, approve, usable };
})(typeof window !== 'undefined' ? window : globalThis);
