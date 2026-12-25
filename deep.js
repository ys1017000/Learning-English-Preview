/* 会話から学ぶ：練習の画面（deep.html）。進み方と記録は deep-engine.js、教材は deep-data.js */
(function () {
  'use strict';
  const E = window.DEEP, D = window.DEEP_DATA, P = window.LEARNING_PLAN, V = window.COURSE_VOICE, e = EA.esc, box = document.getElementById('dp'); let par = new URLSearchParams(location.search);
  const today = () => P ? P.today() : Math.floor((Date.now() - new Date().getTimezoneOffset() * 60000) / 86400000);
  let L = null, step = null, q = [], total = 0, hits = {}, first = new Map(), again = new Set(), timer = 0, isReview = false, said = '', lost = [], failed = false, cat = null;
  const btn = (a, t, c = '', x = '') => '<button type="button" class="dp-b ' + c + '" data-a="' + a + '"' + x + '>' + t + '</button>', link = (h, t, c = '') => '<a class="dp-b ' + c + '" href="' + h + '">' + t + '</a>';
  const say = (t, r) => EA.speak(t, 'en-US', r), kana = t => { const k = EA.kanaOf ? EA.kanaOf(t) : ''; return k ? '<p class="dp-kana">' + e(k) + '</p>' : ''; };
  const top = n => '<div class="dp-top"><a class="dp-x" href="deep-list.html" aria-label="ホームへ（続きは残ります）">✕</a><div class="dp-bar" role="progressbar" aria-label="進み具合" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + Math.round(n * 100) + '"><i style="width:' + n * 100 + '%"></i></div></div>' + (failed ? '<p class="dp-tip" role="alert">記録を保存できませんでした。端末の空きを確認してください。練習は続けられます。</p>' : '');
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
    open(E.steps(L).some(s => s.id === par.get('s')) ? par.get('s') : p.step ? p.step.id : 'use');
  }
  function startReview() { isReview = true; step = 'review'; L = null; const r = E.review(E.load(), today()); reset(r.list); if (!q.length) { stepEnd(); return; } next(); }
  function reset(list) { stop(); q = list; total = new Set(q.map(x => x.item.id)).size; hits = {}; first = new Map(); again = new Set(); }
  function open(id) {
    const S = E.steps(L).find(x => x.id === id); isReview = false; step = id; reset(E.queue(E.load(), L, id)); cat = S.kind === 'compare' ? 'expr' : 'speak';
    if (S.kind === 'compare') { rows(S.set); return; }
    // 初めての部品は、先に聞いてまねする
    if (S.kind === 'build') q = q.filter(x => x.fresh).map(x => ({ item: x.item, meet: true })).concat(q);
    next();
  }

  const bubble = t => '<div class="' + t[0] + '"><span lang="en">' + e(t[1]) + '</span><small>' + e(t[2]) + '</small></div>';

  /* ---- 言い方を比べる ---- */
  function rows(i) {
    const c = L.compare[i];
    put(top(done()) + '<p class="dp-ask">同じ場面で、どう変わる？</p><p style="font-size:1.1rem;font-weight:700">' + e(c.scene) + '</p><div class="dp-mid"><div class="dp-rows">' + c.rows.map((r, k) => '<div class="dp-row"><b>' + e(r[1]) + '</b><span lang="en">' + e(r[0]) + '</span><button type="button" data-a="row" data-k="' + k + '" data-i="' + i + '" aria-label="「' + e(r[1]) + '」の英語を聞く">🔊</button><small>' + e(r[2]) + '</small></div>').join('') + '</div>' + (c.same ? '<p class="dp-tip">' + e(c.same) + '</p>' : '') + '</div><div class="dp-foot">' + btn('next', 'どれを使う？ 選んでみる') + '</div>');
  }
  // 合うものが2つ以上あるときは、全部選んでから答え合わせ
  let chosen = new Set();
  function pick(x) { const it = x.item, many = it.ok.length > 1; chosen = new Set(); put(top(done()) + '<p class="dp-ask">' + (many ? '合うものを、全部選ぼう' : 'どれが合う？') + '</p><div class="dp-mid"><p class="dp-ja s">' + e(it.scene) + '</p></div><div class="dp-foot">' + it.rows.map((r, i) => btn(many ? 'mark' : 'pick', (many ? '<span class="dp-box" aria-hidden="true"></span>' : '') + '<span lang="en">' + e(r[0]) + '</span>', 'sub opt', ' data-i="' + i + '"' + (many ? ' aria-pressed="false"' : ''))).join('') + (many ? btn('check', '答え合わせ', '', ' disabled') : '') + '</div>'); }

  /* ---- 口に出す ---- */
  const chips = (it, ja) => '<div class="dp-chips">' + it.parts.map(p => '<span class="dp-chip"' + (ja ? '' : ' lang="en"') + '>' + e(D.PARTS[p][ja ? 1 : 0]) + '</span>').join('<span aria-hidden="true">＋</span>') + '</div>';
  // 答えの英文を、部品ごとに線で分ける（どの部品でできているか見える）
  function color(it) { let h = e(it.en); if (!['join', 'other'].includes(it.kind)) return h; it.parts.forEach((p, i) => { const t = e(D.PARTS[p][0]), k = h.toLowerCase().indexOf(t.toLowerCase()); if (k >= 0) h = h.slice(0, k) + '<span class="dp-c' + i % 3 + '">' + h.slice(k, k + t.length) + '</span>' + h.slice(k + t.length); }); return h; }
  function next() {
    stop(); said = ''; lost = []; const x = q[0]; if (!x) { stepEnd(); return; } const it = x.item; if (isReview) cat = 'review';
    if (x.meet) { put(top(done()) + '<p class="dp-ask">聞いて、まねして言おう</p><div class="dp-mid"><p class="dp-ja s">' + e(it.ja) + '</p><p class="dp-en" lang="en">' + e(it.en) + '</p>' + kana(it.en) + '<button type="button" class="dp-play" data-a="again">🔊 もう一度聞く</button>' + (it.g ? '<p class="dp-tip">' + e(it.g) + '</p>' : '') + '</div><div class="dp-foot">' + btn('met', '言った') + '</div>'); say(it.en); return; }
    if (it.kind === 'cmp') { pick(x); return; } if (it.kind === 'hear') { hear(it); return; } if (it.kind === 'free') { free(); return; }
    prompt(x);
  }
  const TITLE = x => x.back && x.item.kind === 'part' ? '詰まった部品を、もう一度' : { part: '英語で、すぐ声に出そう', join: x.item.lv === 1 ? '2つをつないで言おう' : '続けて言おう', other: '1か所、入れかえて言おう', use: '会話の中で返事をしよう' }[x.item.kind];
  function prompt(x) {
    const it = x.item, use = it.kind === 'use', l = use && E.lesson(it.lesson), before = use ? l.talk.slice(Math.max(0, it.turn - 1), it.turn) : [];
    const cues = E.near(it).map(n => n.cue), hint = it.parts.length > 1 && it.kind === 'join' && it.lv !== 2 && !x.again && !x.review;
    put(top(done()) + '<p class="dp-ask">' + TITLE(x) + '</p><div class="dp-mid">' + (before.length ? '<div class="dp-chat">' + before.map(bubble).join('') + '</div><p class="dp-ask" style="text-align:center">こう返したい</p>' : '') + (it.scene ? '<p class="dp-scene">' + e(it.scene) + '</p>' : '') + '<p class="dp-ja' + (it.ja.length > 24 ? ' s' : '') + '">' + e(it.ja) + '</p>' + (cues.length ? '<p class="dp-cue">使う語：<b lang="en">' + cues.map(e).join('</b>・<b lang="en">') + '</b></p>' : '') + (hint ? chips(it, true) : '') + (it.kind === 'other' && it.g ? '<p class="dp-tip" style="text-align:center"><small>新しく使う部品</small><br>' + e(it.g) + '</p>' : '') + '<div class="dp-time" aria-hidden="true"><i style="animation-duration:' + it.sec + 's"></i></div></div><div class="dp-foot">' + btn('open', '答えを見る') + (EA.recognitionSupported && !box.dataset.nomic ? btn('mic', '🎤 声で答える', 'text') : '') + '<textarea id="dpIn" class="dp-hide" tabindex="-1" aria-hidden="true"></textarea><p id="dpInStatus" role="status" class="dp-said"></p></div>');
    if (before.length) say(before[0][1]);
    timer = setTimeout(reveal, (it.sec + (before.length ? 3 : 0)) * 1000);
  }
  function reveal() {
    stop(); const x = q[0]; if (!x) return; const it = x.item, m = said ? E.match(said, it.en) : null, nr = E.near(it);
    put(top(done()) + '<p class="dp-ask">まねして、もう1回</p><div class="dp-mid"><p class="dp-ja s">' + e(it.ja) + '</p><p class="dp-en" lang="en">' + color(it) + '</p>' + kana(it.en) + '<button type="button" class="dp-play" data-a="again">🔊 もう一度聞く</button>' + (said ? '<p class="dp-said">聞こえた英語：<span lang="en">' + e(said) + '</span><br><small>' + (m >= .85 ? 'ほぼ同じです' : m >= .5 ? '一部が同じです' : '見本とちがいます。別の言い方なら、それでもOK') + '（目安）</small></p>' : '') + (nr.length ? '<p class="dp-tip">近い言い方。これで言えていても正解：' + nr.map(n => '<br><span lang="en">' + (it.kind === 'part' ? '' : e(n.part) + ' → ') + '<b>' + e(n.near) + '</b></span>').join('') + '</p>' : '') + (it.alt ? '<p class="dp-tip">こうも言える：<b lang="en">' + e(it.alt) + '</b><br><small>意味が伝われば「言えた」でOK</small></p>' : it.g ? '<p class="dp-tip">' + e(it.g) + '</p>' : '') + '</div><div class="dp-foot dp-two">' + btn('no', 'まだ', 'sub') + btn('yes', 'すぐ言えた') + '</div>');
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
      put(top(1) + '<div class="dp-mid" style="text-align:center"><div>' + EA.fuu('happy', 96) + '</div><h1>' + (n ? '復習、ここまで' : '今日の復習はありません') + '</h1>' + (n ? '<p>すぐできた：<b>' + ok + '</b> / ' + n + '</p>' : '') + (r.total ? '<p><small>残りの' + r.total + '問は、続けても、明日でも大丈夫です。</small></p>' : '') + '</div><div class="dp-foot">' + (l ? link('deep.html?l=' + l.id, '会話の続きへ：' + e(l.title)) : '') + (r.total ? link('deep.html?review=1', 'もう少し復習する', 'sub') : '') + link('deep-list.html', '今日はここまで', 'sub') + '</div>'); return;
    }
    const p = E.progress(st, L), all = E.steps(L), i = all.findIndex(s => s.id === step);
    if (p.all && step === 'use') {
      const nl = E.nextLesson(st);
      put(top(1) + '<div class="dp-mid"><div style="text-align:center">' + EA.fuu('cheer', 104) + '<h1>この会話、ひととおりできました</h1></div><p class="dp-tip"><b>できること：</b>' + e(L.can) + '<br><small>身についたかは、明日からの復習で確かめます。</small></p><ul class="dp-list">' + L.joins.filter(j => j[1] === 3).map(j => '<li><b lang="en">' + e(j[2]) + '</b>' + e(j[3]) + '</li>').join('') + '</ul></div><div class="dp-foot">' + link('ai-talk.html', 'AIと話してみる') + (nl ? link('deep.html?l=' + nl.id, '次の会話：' + e(nl.title), 'sub') : '') + link('deep-list.html', '今日はここまで', 'sub') + '</div>'); return;
    }
    const nx = p.step || all[i + 1] || all[0];
    put(top(1) + '<div class="dp-mid" style="text-align:center"><div>' + EA.fuu('happy', 96) + '</div><h1>「' + all[i].name + '」できました</h1>' + (n ? '<p>すぐできた：<b>' + ok + '</b> / ' + n + '</p>' : '') + '<p><small>' + (i + 1) + ' / ' + all.length + '</small></p></div><div class="dp-foot">' + btn('step', '次へ：' + nx.name + '（約' + E.minutes(st, L, nx.id) + '分）', '', ' data-s="' + nx.id + '"') + link('deep-list.html', '今日はここまで（続きは残ります）', 'sub') + '</div>');
  }

  box.addEventListener('click', ev => {
    const b = ev.target.closest('[data-a]'); if (!b || b.disabled) return; const a = b.dataset.a, i = +b.dataset.i, x = q[0], it = x && x.item;
    if (a === 'again') say(it.en); else if (a === 'slow') say(it.en, .7);
    else if (a === 'row') say(L.compare[i].rows[+b.dataset.k][0]);
    else if (a === 'next') next();
    else if (a === 'pick') graded([i]);
    else if (a === 'mark') { if (chosen.has(i)) chosen.delete(i); else chosen.add(i); b.setAttribute('aria-pressed', String(chosen.has(i))); box.querySelector('[data-a=check]').disabled = !chosen.size; }
    else if (a === 'check') { b.remove(); graded([...chosen]); }
    else if (a === 'picked') { q.shift(); next(); }
    else if (a === 'hear') { const ok = order[i].ok; first.set(it.id, ok); mark(it.id, ok); feedback(order.map(o => o.ok), [i], '', 'heard', [[it.en, it.ja]], ok ? 'その通り' : 'こちらが合います'); }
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
  function graded(sel) {
    const it = q[0].item, miss = it.ok.filter(k => !sel.includes(k)).length, wrong = sel.filter(k => !it.ok.includes(k)).length, ok = !miss && !wrong; first.set(it.id, ok); mark(it.id, ok);
    feedback(it.rows.map((r, k) => it.ok.includes(k)), sel, it.why, 'picked', it.ok.map(k => it.rows[k]), ok ? 'その通り' : wrong ? 'こちらが合います' : 'もう1つ、合うものがあります'); say(it.rows[it.ok[0]][0]);
  }
  function feedback(ok, sel, why, act, models, title) {
    box.querySelectorAll('.opt').forEach((b, k) => { b.disabled = true; b.classList.add(ok[k] ? 'ok' : 'no'); b.querySelector('.dp-box')?.remove(); b.insertAdjacentHTML('afterbegin', '<span aria-hidden="true">' + (ok[k] ? '✓' : sel.includes(k) ? '✕' : '') + '</span>'); if (sel.includes(k)) b.insertAdjacentHTML('beforeend', '<small style="margin-left:auto;flex:none">選んだ</small>'); });
    box.querySelector('.dp-mid').insertAdjacentHTML('beforeend', '<div class="dp-tip" role="status"><b>' + title + '</b>' + models.map(m => '<br><span lang="en">' + e(m[0]) + '</span>　' + e(m[1])).join('') + (why ? '<br>' + e(why) : '') + '</div>');
    box.querySelector('.dp-foot').insertAdjacentHTML('beforeend', btn(act, '声に出して、次へ')); window.scrollTo(0, document.body.scrollHeight);
  }
  window.addEventListener('pagehide', stop);
  // ふつうは、開いたらすぐ始める。1ページにまとめた試用版（tools/deep-trial.py）では、呼ばれたときに始める
  window.DEEP_VIEW = { stop: () => { stop(); cat = null; }, start: query => { stop(); par = new URLSearchParams(query); begin(); } };
  if (!box.dataset.wait) begin();
})();
