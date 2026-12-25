/* 会話から学ぶ：練習の画面（deep.html）。進み方と記録は deep-engine.js、教材は deep-data.js */
(function () {
  'use strict';
  const E = window.DEEP, D = window.DEEP_DATA, P = window.LEARNING_PLAN, V = window.COURSE_VOICE, e = EA.esc, box = document.getElementById('dp'); let par = new URLSearchParams(location.search);
  const today = () => P ? P.today() : Math.floor((Date.now() - new Date().getTimezoneOffset() * 60000) / 86400000);
  let L = null, step = null, q = [], total = 0, hits = {}, first = new Map(), again = new Set(), timer = 0, line = 0, isReview = false, said = '', lost = [], failed = false, cat = null;
  const btn = (a, t, c = '', x = '') => '<button type="button" class="dp-b ' + c + '" data-a="' + a + '"' + x + '>' + t + '</button>', link = (h, t, c = '') => '<a class="dp-b ' + c + '" href="' + h + '">' + t + '</a>';
  const say = (t, r) => EA.speak(t, 'en-US', r), kana = t => { const k = EA.kanaOf ? EA.kanaOf(t) : ''; return k ? '<p class="dp-kana">' + e(k) + '</p>' : ''; };
  const top = n => '<div class="dp-top"><a class="dp-x" href="index.html" aria-label="ホームへ（続きは残ります）">✕</a><div class="dp-bar" role="progressbar" aria-label="進み具合" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + Math.round(n * 100) + '"><i style="width:' + n * 100 + '%"></i></div></div>' + (failed ? '<p class="dp-tip" role="alert">記録を保存できませんでした。端末の空きを確認してください。練習は続けられます。</p>' : '');
  const put = (h, bottom) => { box.innerHTML = h; window.scrollTo(0, bottom ? document.body.scrollHeight : 0); };
  const stop = () => { clearTimeout(timer); timer = 0; V?.cancel(); };
  const done = () => total ? Math.max(0, Math.min(1, (total - new Set(q.map(x => x.item.id)).size) / total)) : 0;
  const mark = (id, ok) => { if (!E.record(id, ok, today())) failed = true; };
  P?.setContext(() => cat ? { cat, ab: cat === 'expr' ? 'nuance' : 'speed' } : null);

  /* ---- どこから始めるか ---- */
  function begin() {
    const st = E.load(), rv = par.get('review') === '1' || par.get('go') === '1' && E.review(st, today()).list.length > 0;
    if (rv && !par.get('l')) { startReview(); return; }
    L = E.lesson(par.get('l')) || E.nextLesson(st) || D.LESSONS[0]; const p = E.progress(st, L);
    open(E.STEPS.some(s => s.id === par.get('s')) ? par.get('s') : p.step ? p.step.id : 'use');
  }
  function startReview() { isReview = true; step = 'review'; L = null; const r = E.review(E.load(), today()); reset(r.list); if (!q.length) { stepEnd(); return; } next(); }
  function reset(list) { stop(); q = list; total = new Set(q.map(x => x.item.id)).size; hits = {}; first = new Map(); again = new Set(); line = 0; }
  function open(id) {
    isReview = false; step = id; reset(E.queue(E.load(), L, id)); cat = ['talk', 'compare'].includes(id) ? 'expr' : 'speak';
    if (id === 'talk') { talk(); return; } if (id === 'compare') { rows(0); return; }
    if (id === 'parts') { const out = []; for (let i = 0; i < q.length; i += 3) { const g = q.slice(i, i + 3); out.push(...g.map(x => ({ item: x.item, meet: true })), ...g); } q = out; }
    if (id === 'use') line = 0;
    next();
  }

  /* ---- 1 会話を聞く ---- */
  const bubble = (t, n, ja) => '<div class="' + t[0] + '"><span lang="en">' + e(t[1]) + '</span>' + (ja ? '<small>' + e(t[2]) + '</small>' : '<br><button type="button" data-a="ja" data-n="' + n + '">訳を見る</button>') + '</div>';
  const shown = new Set();
  function talk() {
    const all = line >= L.talk.length - 1;
    put(top(line / L.talk.length * .8) + '<p class="dp-ask">' + e(L.scene) + '</p><div class="dp-mid"><div class="dp-chat">' + L.talk.slice(0, line + 1).map((t, n) => bubble(t, n, shown.has(n))).join('') + '</div></div><div class="dp-foot">' + btn('line', all ? '聞けた' : '次のせりふ') + btn('replay', '🔊 もう一度', 'sub') + '</div>', true);
  }
  function ask() { put(top(.85) + '<p class="dp-ask">どういう意味？</p><div class="dp-mid"><p class="dp-ja s">' + e(L.ask.q) + '</p></div><div class="dp-foot">' + L.ask.opts.map((o, i) => btn('ask', e(o), 'sub opt', ' data-i="' + i + '"')).join('') + '</div>'); }

  /* ---- 2 言い方を比べる ---- */
  function rows(i) {
    const c = L.compare[i], n = q.filter(x => x.item.set === i).length; if (!n) { if (i + 1 < L.compare.length) rows(i + 1); else next(); return; }
    put(top(done()) + '<p class="dp-ask">同じ場面で、どう変わる？</p><p style="font-size:1.1rem;font-weight:700">' + e(c.scene) + '</p><div class="dp-mid"><div class="dp-rows">' + c.rows.map((r, k) => '<div class="dp-row"><b>' + e(r[1]) + '</b><span lang="en">' + e(r[0]) + '</span><button type="button" data-a="row" data-k="' + k + '" data-i="' + i + '" aria-label="「' + e(r[1]) + '」の英語を聞く">🔊</button><small>' + e(r[2]) + '</small></div>').join('') + '</div>' + (c.same ? '<p class="dp-tip">' + e(c.same) + '</p>' : '') + '</div><div class="dp-foot">' + btn('next', 'どれを使う？ 選んでみる') + '</div>');
  }
  function pick(x) { const it = x.item; put(top(done()) + '<p class="dp-ask">どれが合う？' + (it.ok.length > 1 ? '（合うものは、1つとは限りません）' : '') + '</p><div class="dp-mid"><p class="dp-ja s">' + e(it.scene) + '</p></div><div class="dp-foot">' + it.rows.map((r, i) => btn('pick', '<span lang="en">' + e(r[0]) + '</span>', 'sub opt', ' data-i="' + i + '"')).join('') + '</div>'); }

  /* ---- 3〜7 口に出す ---- */
  const chips = (it, ja) => '<div class="dp-chips">' + it.parts.map(p => '<span class="dp-chip"' + (ja ? '' : ' lang="en"') + '>' + e(D.PARTS[p][ja ? 1 : 0]) + '</span>').join('<span aria-hidden="true">＋</span>') + '</div>';
  function next() {
    stop(); said = ''; lost = []; const x = q[0]; if (!x) { stepEnd(); return; } const it = x.item; if (isReview) cat = 'review';
    if (x.meet) { put(top(done()) + '<p class="dp-ask">聞いて、まねして言おう</p><div class="dp-mid"><p class="dp-ja s">' + e(it.ja) + '</p><p class="dp-en" lang="en">' + e(it.en) + '</p>' + kana(it.en) + '<button type="button" class="dp-play" data-a="again">🔊 もう一度聞く</button>' + (it.g ? '<p class="dp-tip">' + e(it.g) + '</p>' : '') + '</div><div class="dp-foot">' + btn('met', '言った') + '</div>'); say(it.en); return; }
    if (it.kind === 'cmp') { pick(x); return; } if (it.kind === 'hear') { hear(it); return; } if (it.kind === 'free') { free(); return; }
    prompt(x);
  }
  const TITLE = x => x.back && x.item.kind === 'part' ? '詰まった部品を、もう一度' : { part: '英語で、すぐ声に出そう', join: x.item.lv === 1 ? '2つをつないで言おう' : '続けて言おう', other: '初めての組み合わせ。言ってみよう', use: '会話の中で返事をしよう' }[x.item.kind];
  function prompt(x) {
    const it = x.item, use = it.kind === 'use', l = use && E.lesson(it.lesson), before = use ? l.talk.slice(Math.max(0, it.turn - 1), it.turn) : [];
    const hint = it.parts.length > 1 && it.kind === 'join' && it.lv === 1 && !x.again && !x.review;
    put(top(done()) + '<p class="dp-ask">' + TITLE(x) + '</p><div class="dp-mid">' + (before.length ? '<div class="dp-chat">' + before.map(t => bubble(t, 0, true)).join('') + '</div><p class="dp-ask" style="text-align:center">こう返したい</p>' : '') + '<p class="dp-ja' + (it.ja.length > 24 ? ' s' : '') + '">' + e(it.ja) + '</p>' + (hint ? chips(it, true) : '') + '<div class="dp-time" aria-hidden="true"><i style="animation-duration:' + it.sec + 's"></i></div></div><div class="dp-foot">' + btn('open', '答えを見る') + (EA.recognitionSupported && !box.dataset.nomic ? btn('mic', '🎤 声で答える', 'text') : '') + '<textarea id="dpIn" class="dp-hide" tabindex="-1" aria-hidden="true"></textarea><p id="dpInStatus" role="status" class="dp-said"></p></div>');
    if (before.length) say(before[0][1]);
    timer = setTimeout(reveal, (it.sec + (before.length ? 3 : 0)) * 1000);
  }
  function reveal() {
    stop(); const x = q[0]; if (!x) return; const it = x.item, m = said ? E.match(said, it.en) : null;
    put(top(done()) + '<p class="dp-ask">まねして、もう1回</p><div class="dp-mid"><p class="dp-ja s">' + e(it.ja) + '</p><p class="dp-en" lang="en">' + e(it.en) + '</p>' + kana(it.en) + '<button type="button" class="dp-play" data-a="again">🔊 もう一度聞く</button>' + (said ? '<p class="dp-said">聞こえた英語：<span lang="en">' + e(said) + '</span><br><small>' + (m >= .85 ? 'ほぼ同じです' : m >= .5 ? '一部が同じです' : '見本とちがいます。別の言い方なら、それでもOK') + '（目安）</small></p>' : '') + (it.alt ? '<p class="dp-tip">こうも言える：<b lang="en">' + e(it.alt) + '</b><br><small>意味が伝われば「言えた」でOK</small></p>' : it.g ? '<p class="dp-tip">' + e(it.g) + '</p>' : '') + '</div><div class="dp-foot dp-two">' + btn('no', 'まだ', 'sub') + btn('yes', 'すぐ言えた') + '</div>');
    say(it.en);
  }
  function where(it) { put(top(done()) + '<p class="dp-ask">どこで詰まった？</p><div class="dp-mid"><p class="dp-en" lang="en">' + e(it.en) + '</p></div><div class="dp-foot">' + it.parts.map(p => btn('stuck', '<span lang="en">' + e(D.PARTS[p][0]) + '</span><small>' + e(D.PARTS[p][1]) + '</small>', 'sub col', ' data-p="' + p + '"')).join('') + btn('stuck', 'つなげる所', 'sub', ' data-p=""') + '</div>'); }
  function answer(ok, stuck) {
    const it = q[0].item, seen = first.has(it.id);
    if (!seen) { first.set(it.id, ok); mark(it.id, ok); } EA.countSpeak?.();
    q = E.after(q, ok, hits, stuck);
    // 「まだ」だった部品が、くり返して言えるようになった
    if (ok && seen && !first.get(it.id) && it.kind === 'part' && !again.has(it.id) && !q.some(x => x.item.id === it.id && !x.meet)) { again.add(it.id); mark(it.id, true); }
    next();
  }
  let order = [];
  function hear(it) { order = [it.ja, ...it.wrong].map((t, i) => ({ t, ok: i === 0 })).sort(() => Math.random() - .5); put(top(done()) + '<p class="dp-ask">聞いて、意味を選ぼう</p><div class="dp-mid"><button type="button" class="dp-play" data-a="again" style="min-height:64px;font-size:1.2rem">🔊 もう一度聞く</button><button type="button" class="dp-play" data-a="slow">🐢 ゆっくり</button></div><div class="dp-foot">' + order.map((o, i) => btn('hear', e(o.t), 'sub opt', ' data-i="' + i + '"')).join('') + '</div>'); say(it.en); }
  function free() { put(top(done()) + '<p class="dp-ask">最後は、あなたの考えを</p><div class="dp-mid"><p class="dp-en" lang="en">' + e(L.free.q) + '</p><p class="dp-ja s">' + e(L.free.ja) + '</p><p class="dp-tip">決まった答えはありません。1文でも大丈夫。使えそうな部品：<br><span lang="en">' + L.parts.slice(0, 6).map(p => e(D.PARTS[p][0])).join(' / ') + '</span></p></div><div class="dp-foot">' + btn('sample', '話した。例を見る') + '</div>'); say(L.free.q); }

  /* ---- 1つの段階が終わったとき ---- */
  function stepEnd() {
    stop(); cat = null; EA.courseStudy?.(true); EA.updateStreakBadge?.();
    const st = E.load(), ok = [...first.values()].filter(Boolean).length, n = first.size;
    if (isReview) {
      const r = E.review(st, today()), l = E.nextLesson(st);
      put(top(1) + '<div class="dp-mid" style="text-align:center"><div>' + EA.fuu('happy', 96) + '</div><h1>' + (n ? '復習、ここまで' : '今日の復習はありません') + '</h1>' + (n ? '<p>すぐできた：<b>' + ok + '</b> / ' + n + '</p>' : '') + (r.total ? '<p><small>残りの' + r.total + '問は、続けても、明日でも大丈夫です。</small></p>' : '') + '</div><div class="dp-foot">' + (l ? link('deep.html?l=' + l.id, '会話の続きへ：' + e(l.title)) : '') + (r.total ? link('deep.html?review=1', 'もう少し復習する', 'sub') : '') + link('index.html', '今日はここまで', 'sub') + '</div>'); return;
    }
    const p = E.progress(st, L), i = E.STEPS.findIndex(s => s.id === step);
    if (p.all && step === 'use') {
      const nl = E.nextLesson(st);
      put(top(1) + '<div class="dp-mid"><div style="text-align:center">' + EA.fuu('cheer', 104) + '<h1>この会話、ひととおりできました</h1></div><p class="dp-tip"><b>できること：</b>' + e(L.can) + '<br><small>身についたかは、明日からの復習で確かめます。</small></p><ul class="dp-list">' + L.joins.filter(j => j[1] === 3).map(j => '<li><b lang="en">' + e(j[2]) + '</b>' + e(j[3]) + '</li>').join('') + '</ul></div><div class="dp-foot">' + link('ai-talk.html', 'AIと話してみる') + (nl ? link('deep.html?l=' + nl.id, '次の会話：' + e(nl.title), 'sub') : '') + link('index.html', '今日はここまで', 'sub') + '</div>'); return;
    }
    const nx = p.step || E.STEPS[i + 1];
    put(top(1) + '<div class="dp-mid" style="text-align:center"><div>' + EA.fuu('happy', 96) + '</div><h1>「' + E.STEPS[i].name + '」できました</h1>' + (n && step !== 'talk' ? '<p>すぐできた：<b>' + ok + '</b> / ' + n + '</p>' : '') + '<p><small>' + (i + 1) + ' / ' + E.STEPS.length + '</small></p></div><div class="dp-foot">' + btn('step', '次へ：' + nx.name, '', ' data-s="' + nx.id + '"') + link('index.html', '今日はここまで（続きは残ります）', 'sub') + '</div>');
  }

  box.addEventListener('click', ev => {
    const b = ev.target.closest('[data-a]'); if (!b || b.disabled) return; const a = b.dataset.a, i = +b.dataset.i, x = q[0], it = x && x.item;
    if (a === 'again') say(it.en); else if (a === 'slow') say(it.en, .7);
    else if (a === 'ja') { shown.add(+b.dataset.n); const y = window.scrollY; talk(); window.scrollTo(0, y); }
    else if (a === 'replay') say(L.talk[line][1]);
    else if (a === 'line') { if (line >= L.talk.length - 1) ask(); else { line++; talk(); say(L.talk[line][1]); } }
    else if (a === 'ask') { feedback(L.ask.opts.map((o, k) => k === L.ask.ok), i, L.ask.why, 'askend'); }
    else if (a === 'askend') { mark('d.seen.' + L.id, true); q = []; stepEnd(); }
    else if (a === 'row') say(L.compare[i].rows[+b.dataset.k][0]);
    else if (a === 'next') next();
    else if (a === 'pick') { const ok = it.ok.includes(i); first.set(it.id, ok); mark(it.id, ok); feedback(it.rows.map((r, k) => it.ok.includes(k)), i, it.why, 'picked', it.rows[it.ok[0]]); say(it.rows[it.ok.includes(i) ? i : it.ok[0]][0]); }
    else if (a === 'picked') { const set = it.set, was = isReview; q.shift(); if (!was && q[0] && q[0].item.set !== set) rows(q[0].item.set); else next(); }
    else if (a === 'hear') { const ok = order[i].ok; first.set(it.id, ok); mark(it.id, ok); feedback(order.map(o => o.ok), i, '', 'heard', [it.en, it.ja]); }
    else if (a === 'heard') { q.shift(); next(); }
    else if (a === 'met') { q.shift(); next(); }
    else if (a === 'open') reveal(); else if (a === 'yes') answer(true);
    else if (a === 'no') { if (it.parts.length > 1) where(it); else answer(false, it.parts.length ? it.parts : null); }
    else if (a === 'stuck') answer(false, b.dataset.p ? [b.dataset.p] : null);
    else if (a === 'sample') { box.querySelector('.dp-mid').innerHTML = '<p class="dp-ask">たとえば</p><p class="dp-en" lang="en" style="font-size:1.25rem;text-align:left">' + e(L.free.sample) + '</p><p>' + e(L.free.sja) + '</p>'; box.querySelector('.dp-foot').innerHTML = btn('freeend', '終わる') + link('ai-talk.html', 'AIと話して、直してもらう', 'sub'); it.en = L.free.sample; say(L.free.sample); }
    else if (a === 'freeend') { mark(it.id, true); q.shift(); next(); }
    else if (a === 'step') open(b.dataset.s);
    else if (a === 'mic') { clearTimeout(timer); const bar = box.querySelector('.dp-time i'); if (bar) bar.style.animationPlayState = 'paused'; V.toggle('dpIn', b, v => { said = v; }, { onDone: () => { if (said.trim()) setTimeout(reveal, 0); } }); }
  });
  function feedback(ok, i, why, act, model) {
    box.querySelectorAll('.opt').forEach((b, k) => { b.disabled = true; b.classList.add(ok[k] ? 'ok' : 'no'); if (ok[k]) b.insertAdjacentText('afterbegin', '✓ '); });
    box.querySelector('.dp-mid').insertAdjacentHTML('beforeend', '<div class="dp-tip" role="status"><b>' + (ok[i] ? 'その通り' : 'こちらが合います') + '</b>' + (model ? '<br><span lang="en">' + e(model[0]) + '</span><br>' + e(model[1]) : '') + (why ? '<br>' + e(why) : '') + '</div>');
    box.querySelector('.dp-foot').insertAdjacentHTML('beforeend', btn(act, act === 'askend' ? '次へ' : '声に出して、次へ')); window.scrollTo(0, document.body.scrollHeight);
  }
  window.addEventListener('pagehide', stop);
  // ふつうは、開いたらすぐ始める。1ページにまとめた試用版（tools/deep-trial.py）では、呼ばれたときに始める
  window.DEEP_VIEW = { stop: () => { stop(); cat = null; }, start: query => { stop(); par = new URLSearchParams(query); shown.clear(); begin(); } };
  if (!box.dataset.wait) begin();
})();
