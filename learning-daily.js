/* 今日の学習の進み方（設計 9・12・14。T-14、承認 A-10）
   いまのユニット・段階、今日の順番、次の練習を、いまある記録から毎回計算する。学習の記録は増やさない・変えない。
   ・瞬発カードのセット数は目安。いつでも次へ進める
   ・復習の量は、予定の時間と、問題の種類ごとの見込み時間から決める
   ・緑の段階＝ひととおり練習した、の意味。習得したかどうかは決めない（能力ごとの記録・復習はそのまま） */
(function (w) {
  'use strict';
  const L = w.LEARNING_COURSE, F = w.LEARNING_FLASH, D = w.LEARNING_COURSE_DATA, P = w.LEARNING_PLAN, R = w.LEARNING_AI_RECORD;
  if (!L || !F || !D || !P) return;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const STAGES = { expression: ['知識・理解', '似た表現を比べる', 'よく使う組み合わせ', '聞き取り', '瞬発・発話', '応用', 'ユニットテスト'], speaking: ['決まった表現で話す', '組み合わせて話す', 'ヒントを減らす', '場面に合わせて話す', '自由に話す（AI）'] };
  // 段階 → 練習 [コース, 練習]。表現力の4〜6は発話力コースと同じ練習を使うので、1回すればよい
  const PARTS = {
    expression: [[['expression', 'learn'], ['expression', 'mean']], [['expression', 'contrast']], [['expression', 'recall'], ['expression', 'build']], [['speaking', 'listen'], ['speaking', 'sound']], [['speaking', 'fast']], [['speaking', 'transfer']], [['expression', 'test']]],
    speaking: [[['speaking', 'fast']], [['speaking', 'combine'], ['speaking', 'extend']], [['speaking', 'core-speak']], [['speaking', 'nuance'], ['speaking', 'react'], ['speaking', 'transfer']], []]
  };
  // 1問の見込み（秒）。選ぶ問題は短く、自分で文を作る問題は長い
  const SEC = { mean: 12, sound: 12, contrast: 15, listen: 15, fast: 15, recall: 20, related: 20, build: 25, react: 25, nuance: 30, combine: 40, extend: 40, transfer: 45, own: 30, flash: 12 };
  const CHOICE = ['mean', 'sound', 'contrast', 'listen'], FLASH = { week: 3, end: 5 }, RELATED = 'all-5', CHUNK = 6 * 60;

  /* 「ここまで」と決めた項目。この画面を開いている間だけ（学習の記録には入れない） */
  const SKEY = 'daily-skip';
  function skips(day) { try { const x = JSON.parse(w.sessionStorage.getItem(SKEY)); return x && x.d === day && Array.isArray(x.a) ? x.a : []; } catch (e) { return []; } }
  function skip(id, day = P.today()) { try { w.sessionStorage.setItem(SKEY, JSON.stringify({ d: day, a: Array.from(new Set(skips(day).concat(id))) })); } catch (e) {} }

  const has = (u, [m, id]) => L.stagesFor(m, u.id).some(x => x[0] === id);
  const fin = (st, u, [m, id]) => st.finished[L.sk(m, id, u.id)];
  const isOpen = (st, u, [m, id]) => { const o = st.sessions[L.sk(m, id, u.id)]; return !!o && o.revision === L.revision && !o.complete && Array.isArray(o.items) && o.items.length > o.pos; };
  const label = (u, [m, id]) => (L.stageInfo(m, id, u.id) || [0, id])[1];
  function where(mode, st, u) {
    const talked = !!(R && R.load && Object.keys((R.load() || {}).talks || {}).length);
    const done = PARTS[mode].map(a => { const b = a.filter(x => has(u, x)); return b.length ? b.every(x => fin(st, u, x)) : mode === 'speaking' && !a.length ? talked : true; }), i = done.indexOf(false), n = i < 0 ? done.length - 1 : i;
    return { n, total: done.length, name: STAGES[mode][n], done };
  }
  /* 復習の範囲：期限の来た順に、残りの時間に入る分だけ */
  function scope(kinds, sec) { let t = 0, n = 0; for (const k of kinds) { const s = SEC[k] || 20; if (n && t + s > sec) break; t += s; n++; } return { n, sec: t }; }
  const size = (kinds, sec) => Math.max(4, Math.min(24, scope(kinds, Math.min(CHUNK, Math.max(60, sec))).n));

  function state(day = P.today()) {
    const s = P.load(), st = L.load() || L.empty(), info = P.gather(day, s), t = P.total(s, day), u = L.currentUnit(st), wk = P.weekend(day), sk = skips(day), aim = wk ? FLASH.end : FLASH.week;
    const due = L.dueRows(st, day), weak = L.reviewRows(st, 'weak', day), fs = F.load(), round = F.openRound(F.cards(D), fs);
    const kinds = due.map(r => r.kind).concat(Array(Math.max(0, info.course - due.length)).fill('own'));
    const rows = P.plan(s, day, info).map(r => {
      const left = Math.max(0, r.min * 60 - r.sec), o = Object.assign({}, r, { left });
      if (r.id === 'review') { o.none = !info.course && r.sec < 60; o.done = !info.course || r.sec >= r.min * 60; }
      if (r.id === 'flash') o.done = r.done || t.fs >= aim;                      // 目安まで来たら、時間が残っていても「できた」
      if (sk.includes(r.id) && !o.done) o.skip = o.done = true;
      return o;
    });
    return { day, s, st, info, t, u, wk, sk, aim, due, weak, fs, round, kinds, rows, E: where('expression', st, u), S: where('speaking', st, u) };
  }
  const course = (u, [m, id], step) => ({ href: 'learning-course.html?mode=' + m + '&unit=' + u.id + '&stage=' + id + '&day=' + step, name: m === 'related' ? '関連表現' : label(u, [m, id]) });
  // その日にもう終えた練習は、もう一度すすめない
  const oldest = (x, m) => L.stagesFor(m, x.u.id).map(a => [m, a[0]]).filter(a => (fin(x.st, x.u, a) || {}).day !== x.day).sort((a, b) => ((fin(x.st, x.u, a) || {}).day || 0) - ((fin(x.st, x.u, b) || {}).day || 0))[0];
  function relatedNext(x) {   // 関連表現：3段階目から、1日1回（5問）
    const k = ['related', RELATED]; if (x.sk.includes('related') || !L.groupsFor(x.u.id).length) return null;
    if (isOpen(x.st, x.u, k)) return Object.assign(course(x.u, k, 'expr'), { on: true });
    return x.E.n >= 2 && (fin(x.st, x.u, k) || {}).day !== x.day ? course(x.u, k, 'expr') : null;
  }
  function stageNext(x, mode, step) {
    const parts = PARTS[mode].flat().filter(a => has(x.u, a)), all = parts.concat(mode === 'speaking' ? L.stagesFor('speaking', x.u.id).map(a => ['speaking', a[0]]).filter(a => !parts.some(b => b[1] === a[1])) : []);
    const open = all.find(a => isOpen(x.st, x.u, a)), next = open || all.find(a => !fin(x.st, x.u, a)) || oldest(x, mode);
    return next ? Object.assign(course(x.u, next, step), { on: !!open }) : null;
  }
  const flashNext = (x, step) => ({ href: 'learning-flash.html?go=1&day=' + step, name: '瞬発カード', on: !!x.round, flash: true });
  // 項目の中で、次にする練習
  function step(x, r) {
    const rel = () => relatedNext(x), today = a => (fin(x.st, x.u, a) || {}).day === x.day;
    if (r.id === 'expr') {
      const q = rel(), did = PARTS.expression.flat().some(a => today(a)), n = stageNext(x, 'expression', 'expr');
      return q && (q.on || did || !n) ? q : n || q;
    }
    if (r.id === 'speak') {
      if (!x.sk.includes('flash') && (x.round || x.t.fs < x.aim)) return flashNext(x, 'speak');
      return stageNext(x, 'speaking', 'speak') || (w.localStorage.getItem('learning-ai-link.v1') ? { href: 'ai-talk.html', name: 'AI英会話' } : null);
    }
    if (r.id === 'flash') return flashNext(x, 'flash');
    const rv = (stage, name, kinds, sec) => { const n = size(kinds, sec), o = x.st.sessions[L.sk('review', stage, 'u01')], on = !!o && o.revision === L.revision && !o.complete && o.items && o.items.length > o.pos; return { href: 'learning-course.html?mode=review' + (stage === 'due' ? '' : '&stage=' + stage) + '&practice=1&limit=' + n + '&day=' + r.id, name, on, n: on ? o.items.length - o.pos : Math.min(n, kinds.length) }; };
    if (r.id === 'review') return x.info.course > x.info.own ? rv('due', '今日の復習', x.kinds, r.left) : { href: 'ai-review.html?day=review', name: '会話で出た苦手の復習', n: x.info.own };
    if (r.id === 'weak') return rv('weak', '苦手集中', x.weak.map(y => y.kind), r.left);
    if (r.id === 'apply') { const all = L.reviewRows(x.st, 'random', x.day).map(y => y.kind); return all.length ? rv('random', 'ランダム復習', all, r.left) : stageNext(x, 'expression', 'expr'); }
    return null;
  }
  // 次にすること。null＝今日の分は終わり
  function next(x = state()) {
    for (const r of x.rows) if (!r.done) { const n = step(x, r); if (n) return Object.assign({ row: r, no: x.rows.indexOf(r) + 1 }, n); }
    return null;
  }
  const NAMES = { expr: '表現力', speak: '発話力', review: '今日の復習', flash: '瞬発カード', weak: '苦手集中', apply: '応用' };
  const mins = s => Math.max(1, Math.round(s / 60));
  // 項目の説明（1行ずつ）。押すと、その練習だけを始められる
  function lines(x, r) {
    const a = [], line = (t, sub, href) => a.push({ t, sub: sub || '', href });
    if (r.id === 'expr') { const n = stageNext(x, 'expression', 'expr'), q = relatedNext(x); if (n) line(n.name, n.on ? '続きから' : '', n.href); if (q) line('関連表現', '5問', q.href); else if (x.E.n < 2) line('関連表現は、3段階目から入ります'); else if ((fin(x.st, x.u, ['related', RELATED]) || {}).day === x.day) line('関連表現', '✓ 今日はできた'); }
    else if (r.id === 'speak') { line('瞬発カード', x.t.fs + 'セット（目安' + x.aim + '）', flashNext(x, 'speak').href); const n = stageNext(x, 'speaking', 'speak'); if (n) line(n.name, n.on ? '続きから' : '', n.href); if (x.S.n === 4) line('AI英会話', '週3回くらい・5〜10分', 'ai-talk.html'); }
    else if (r.id === 'flash') line('', x.t.fs + 'セット（目安' + x.aim + '）', step(x, r).href);
    else if (r.id === 'review') {
      if (!x.info.course) line('期限の来た復習はありません'); else if (r.done) line('残り' + x.info.course + '問は、明日以降に出ます');
      else { const c = scope(x.kinds, r.left), k = x.kinds.slice(0, c.n), ch = k.filter(y => CHOICE.includes(y)).length; line('今日は' + (x.info.course > c.n ? '約' : '') + c.n + '問', '（約' + mins(c.sec) + '分）', step(x, r).href); line('', [ch ? '選ぶ' + ch : '', c.n - ch ? '話す・作る' + (c.n - ch) : ''].filter(Boolean).join('・') + (x.info.course > c.n ? '。残り' + (x.info.course - c.n) + '問は明日以降' : '')); }
    } else if (r.id === 'weak') { if (!x.weak.length) line('いまの苦手はありません'); else { const c = scope(x.weak.map(y => y.kind), Math.max(60, r.left)); line('約' + c.n + '問', '（苦手 ' + x.weak.length + '問のうち）', step(x, r).href); } }
    else if (r.id === 'apply') { const n = step(x, r); if (n) line(n.name, n.n ? n.n + '問ずつ' : '', n.href); line('AI英会話', '5〜10分・したい日だけ', 'ai-talk.html'); }
    return a;
  }

  /* ---- 学習が終わったあとの案内 ---- */
  const guided = new URLSearchParams(w.location ? w.location.search : '').get('day') || '';
  const WHY = { 瞬発カード: '覚えた言い方を、見てすぐ口に出す練習です。', 関連表現: 'いま習った型を、ちがう組み合わせで使います。', 今日の復習: '前に習ったものを、忘れるころにもう一度。', 苦手集中: 'まだ言えなかったものだけを出します。', ランダム復習: '習ったものを、まぜて出します。' };
  function path(x, n) { return '<div class="dl-path">' + x.rows.map((r, i) => '<span class="' + (r.none ? '' : r.done ? 'd' : n && n.row === r ? 'n' : '') + '">' + (r.none ? '' : r.done && !r.skip ? '✓ ' : (i + 1) + ' ') + NAMES[r.id].replace('今日の', '') + (r.none ? ' なし' : '') + '</span>').join('') + '</div>'; }
  function card(x = state()) {
    const n = next(x), here = x.rows.find(r => r.id === guided);
    if (!n) return '<div class="dl-next dl-all">' + (w.EA && w.EA.fuu ? w.EA.fuu('cheer', 84) : '') + '<strong>今日の学習は、ここまでです</strong><p>学習した時間 ' + Math.floor(x.t.t / 60) + '分・瞬発カード ' + x.t.fs + 'セット。' + (P.weekend(x.day + 1) ? '明日は、復習と応用の日です。' : '明日は、新しい学習と復習の日です。') + '</p><a class="btn" href="index.html">ホームへ</a></div>';
    const moved = here && here !== n.row, sub = moved ? (here.skip ? NAMES[here.id] + 'はここまで。次は' : here.none ? '次は' : NAMES[here.id] + 'ができました。次は') : '続けて';
    const det = n.flash ? (x.t.fs + 1) + 'セット目（目安' + x.aim + '）。6問・1〜2分。' : n.n ? n.n + '問。' : '';
    // 目安の途中でも、次へ進める
    const jump = n.flash && n.row.id === 'speak' ? ['flash', '瞬発カードはここまで（次の練習へ）'] : !moved && here ? [n.row.id, NAMES[n.row.id] + 'はここまで（次へ）'] : null;
    return '<div class="dl-next"><small>' + esc(sub) + '</small><strong>' + n.no + '　' + esc(NAMES[n.row.id]) + (n.name !== NAMES[n.row.id] ? '：' + esc(n.name) : '') + '</strong><p>' + det + (WHY[n.name] || '') + '</p><a class="btn" href="' + esc(n.href) + '">' + (n.on ? '続きから' : '次へ進む') + '</a>' + (jump ? '<button type="button" class="dl-skip" data-daily-skip="' + jump[0] + '">' + esc(jump[1]) + '</button>' : '') + '</div>';
  }
  const html = () => { const x = state(); return path(x, next(x)) + card(x); };
  // 予定の時間になったら、練習の途中でも知らせる（止めない。続きは残る）
  function over() { if (!guided) return ''; const s = P.load(), r = P.plan(s, P.today(), { course: 1, flash: 0, weak: 1 }).find(y => y.id === guided); return r && r.min && r.sec >= r.min * 60 ? '<p class="dl-over">予定の' + r.min + '分になりました。<button type="button" data-daily-go>次へ進む</button>（続きは残ります）</p>' : ''; }
  if (w.document && w.document.addEventListener) w.document.addEventListener('click', ev => {
    const b = ev.target.closest && ev.target.closest('[data-daily-skip],[data-daily-go]'); if (!b) return;
    if (b.dataset.dailySkip) skip(b.dataset.dailySkip); const n = next(); w.location.href = n ? n.href : 'index.html';
  });
  w.LEARNING_DAILY = { STAGES, SEC, NAMES, where, scope, size, state, step, next, lines, skip, skips, card, html, over, guided, mins };
})(typeof window !== 'undefined' ? window : globalThis);
