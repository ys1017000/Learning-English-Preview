/* 入れかえ練習の画面（drill.html）。進み方と記録は drill-engine.js、教材は drill-func.js */
(function () {
  'use strict';
  const E = window.DRILL, P = window.LEARNING_PLAN, V = window.COURSE_VOICE, e = EA.esc, box = document.getElementById('dp'), trial = box.dataset.trial === '1';
  const day = () => P ? P.today() : Math.floor((Date.now() - new Date().getTimezoneOffset() * 60000) / 86400000);
  let S = null, T = 0, q = [], total = 0, done = 0, first = {}, timer = 0, said = '', failed = false, active = false, isReview = false, thenNext = false;
  const btn = (a, t, c = '', x = '') => '<button type="button" class="dp-b ' + c + '" data-a="' + a + '"' + x + '>' + t + '</button>';
  const say = t => EA.speak(t, 'en-US'), kana = t => { const k = EA.kanaOf ? EA.kanaOf(t) : ''; return k ? '<p class="dp-kana">' + e(k) + '</p>' : ''; };
  const put = h => { box.innerHTML = h; window.scrollTo(0, 0); }, stop = () => { clearTimeout(timer); timer = 0; V?.cancel(); };
  const top = () => { const n = total ? Math.min(1, done / (done + q.length)) : 0; return '<div class="dp-top"><button type="button" class="dp-x" data-a="home" aria-label="やめる">✕</button><div class="dp-bar" role="progressbar" aria-label="進み具合" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + Math.round(n * 100) + '"><i style="width:' + n * 100 + '%"></i></div></div>' + (failed ? '<p class="dp-tip" role="alert">記録を保存できませんでした。練習は続けられます。</p>' : ''); };
  const mark = (id, ok) => { if (id in first) return; first[id] = ok; if (!E.record(id, ok, day())) failed = true; };
  // 英文を、型と部品に分けて線を引く
  const two = c => { const i = c.en.toLowerCase().indexOf(c.piece.toLowerCase()); return '<span class="dp-c0">' + e(c.en.slice(0, i).trim()) + '</span> <span class="dp-c1">' + e(c.en.slice(i, i + c.piece.length)) + '</span>' + e(c.en.slice(i + c.piece.length)); };
  const blank = c => e(c.frame).replace('〜', ' <span class="dp-c1" aria-label="入れかえる所">　　　</span>');
  P?.setContext(() => active ? { cat: isReview ? 'review' : 'speak', ab: 'speed' } : null);

  /* ---- ホーム ---- */
  function home() {
    stop(); active = false; const st = E.load(), v = E.review(st, day()), n = E.next(st), d = day(), when = x => x <= d ? '今日' : x === d + 1 ? '明日' : (x - d) + '日後';
    const what = n ? '<h1>' + e(n.set.name) + '</h1><p>' + e(n.set.frames[0][0]) + '</p><p><small>' + n.time.id + '回目 / 3：' + n.time.name + '</small></p>' : '<h1>復習だけの日</h1><p>用意した型は、全部始めました。</p>';
    put('<div class="dp-home"><p class="dp-ask">今日の練習</p><section class="dh-now">' + (v.list.length ? '<p><b>復習 ' + v.list.length + '問</b>　<small>前に習った型を、ちがう組み合わせで</small></p>' + (n ? '<p style="margin-top:.5rem"><b>そのあと</b></p>' : '') : '') + what + (n || v.list.length ? btn(v.list.length ? 'review' : 'go', '始める（約' + (v.list.length ? n ? 6 : 2 : 4) + '分）') : '<p>また明日。</p>') + '</section><p style="margin-top:1rem"><small>1回の中身の割合：いちばん使う動詞と型 7・必ず知っておきたい表現 2・知っておくと便利な表現 1</small></p><details style="margin-top:1rem"><summary style="min-height:44px;padding:.6rem 0">型の一覧（' + E.S.length + '組）</summary><ol class="dh-path">' + E.S.map((s, i) => { const p = E.progress(st, s), nd = E.nextDay(st, s); return '<li class="' + (p.all ? 'done' : n && n.set === s ? 'on' : '') + '"><a href="#" data-a="set" data-s="' + s.id + '"><span class="dh-n">' + (p.all ? '✓' : i + 1) + '</span><span><b>' + e(s.name) + '</b><small lang="en">' + e(s.frames[0][0]) + '</small>' + (p.started ? '<br><small>' + (p.all ? '3回ずみ' : p.at + '回ずみ') + (nd !== null ? '・次の復習は' + when(nd) : '') + '</small>' : '') + '</span></a></li>'; }).join('') + '</ol></details><p style="font-size:.92rem;color:var(--text-muted);margin-top:1.2rem">1つの型は3回に分けて練習し、そのあとは1・3・7・14・30日後…と、文を変えて出ます。</p>' + (trial ? '' : '<a class="dp-b sub" style="margin-top:1rem" href="index.html">ホームに戻る</a>') + '</div>');
  }
  function start(s, t) { stop(); S = s; T = t; isReview = false; first = {}; active = true; q = E.lesson(E.load(), s, t); total = q.length; done = 0; if (t === 1) intro(); else if (t === 2) rows(); else next(); }
  function review() { stop(); isReview = true; first = {}; active = true; q = E.review(E.load(), day()).list; total = q.length; done = 0; if (total) next(); else home(); }
  // 1回目の始め：型を1つだけ聞く
  function intro() { const c = E.make(S, 0, 0); put(top() + '<p class="dp-ask">今日の型。下線を入れかえて使う</p><div class="dp-mid"><p class="dp-en">' + blank(c) + '</p><p class="dp-ask" style="text-align:center">たとえば</p><p class="dp-ja s">' + e(c.ja) + '</p><p class="dp-en" lang="en">' + two(c) + '</p>' + kana(c.en) + '<button type="button" class="dp-play" data-a="hear" data-t="' + e(c.en) + '">🔊 もう一度聞く</button><p class="dp-tip">' + e(S.verb ? S.diff : c.tag) + '</p></div><div class="dp-foot">' + btn('begin', '言ってみた。始める') + '</div>'); say(c.en); }
  // 2回目の始め：うしろは同じ。型だけ変える
  function rows() { const a = [0, 1, 2].map(k => E.make(S, k, 0)); put(top() + '<p class="dp-ask">うしろは同じ。前の型だけ変えると？</p><div class="dp-mid"><div class="dp-rows">' + a.map(c => '<div class="dp-row"><b>' + e(c.ja) + '</b><span lang="en">' + two(c) + '</span><button type="button" data-a="hear" data-t="' + e(c.en) + '" aria-label="英語を聞く">🔊</button><small>' + e(c.tag) + '</small></div>').join('') + '</div><p class="dp-tip">' + e(S.diff) + '</p></div><div class="dp-foot">' + btn('begin', '言ってみる') + '</div>'); }

  /* ---- 言う ---- */
  function next() {
    stop(); said = ''; const c = q[0]; if (!c) { end(); return; } if (c.read) { read(c, true); return; } const sec = c.show ? 7 : 6;
    put(top() + '<p class="dp-ask">' + (c.again ? 'もう一度' : c.review ? '復習：英語で、すぐ声に出そう' : '英語で、すぐ声に出そう') + '</p><div class="dp-mid">' + (c.tier ? '<p class="dp-tip" style="text-align:center">' + (c.tier === 2 ? '必ず知っておきたい表現' : '知っておくと便利な表現') + '</p>' : '') + '<p class="dp-scene">' + e(c.tag) + '</p><p class="dp-ja">' + e(c.ja) + '</p>' + (c.show ? '<p class="dp-en" style="font-size:1.25rem">' + blank(c) + '</p>' : '') + '<div class="dp-time" aria-hidden="true"><i style="animation-duration:' + sec + 's"></i></div></div><div class="dp-foot">' + btn('open', '答えを見る') + (EA.recognitionSupported && !trial ? btn('mic', '🎤 声で答える', 'text') : '') + '<textarea id="dpIn" class="dp-hide" tabindex="-1" aria-hidden="true"></textarea><p id="dpInStatus" role="status" class="dp-said"></p></div>');
    timer = setTimeout(open, sec * 1000);
  }
  // 読む問題：カタカナありで読む → なしで読む → 音で確かめる
  function read(c, on) { stop(); const k = EA.kanaOf ? EA.kanaOf(c.en) : ''; if (!k) on = false; put(top() + '<p class="dp-ask">' + (c.again ? 'もう一度：' : '') + (on ? 'カタカナを見ながら、声に出して読もう' : 'カタカナなしで、つなげて読もう') + '</p><div class="dp-mid"><p class="dp-en" lang="en">' + two(c) + '</p>' + (on ? kana(c.en) : '') + '<p class="dp-ja s">' + e(c.ja) + '</p></div><div class="dp-foot">' + (on ? btn('bare', 'カタカナを消して読む') : btn('open', '音を聞いて確かめる')) + '</div>'); }
  function open() {
    stop(); const c = q[0]; if (!c) return; const s = E.set(c.set), more = !c.x && !c.read && (isReview || T > 1) ? [0, 1, 2].filter(k => k !== c.k).map(k => E.make(s, k, c.n)) : [];
    put(top() + '<p class="dp-ask">' + (c.read ? '同じように読めた？' : 'まねして、もう1回') + '</p><div class="dp-mid"><p class="dp-ja s">' + e(c.ja) + '</p><p class="dp-en" lang="en">' + two(c) + '</p>' + (c.kana || c.read ? kana(c.en) : '<div id="dpKana"><button type="button" class="dp-b text" data-a="kana">読み方を見る</button></div>') + '<button type="button" class="dp-play" data-a="hear" data-t="' + e(c.en) + '">🔊 もう一度聞く</button>' + (said ? '<p class="dp-said">聞こえた英語：<span lang="en">' + e(said) + '</span></p>' : '') + (more.length ? '<div class="dp-tip"><small>' + (s.verb ? '前だけ変えると' : '似た言い方（これで言えていても、意味は通じます）') + '</small>' + more.map(m => '<br><span lang="en">' + e(m.en) + '</span><br><small>' + e(m.ja) + '</small>').join('') + '</div>' : '') + '</div><div class="dp-foot dp-two">' + btn('no', 'まだ', 'sub') + btn('yes', c.read ? '読めた' : 'すぐ言えた') + '</div>');
    say(c.en);
  }
  function answer(ok) { const c = q[0]; E.ids(c).forEach(id => mark(id, ok)); EA.countSpeak?.(); q = E.after(q, ok); done++; next(); }
  function end() {
    stop(); active = false; EA.courseStudy?.(true); EA.updateStreakBadge?.(); const st = E.load(), a = Object.keys(first).filter(k => k.startsWith('d.')), ok = a.filter(k => first[k]).length, n = E.next(st);
    const go = n ? btn('go', (isReview ? '続けて：' : '次：') + e(n.set.name) + '（' + n.time.id + '回目・約4分）') : '';
    put(top() + '<div class="dp-mid" style="text-align:center"><div>' + EA.fuu(isReview ? 'happy' : 'cheer', 96) + '</div><h1>' + (isReview ? '復習できました' : e(S.name) + '　' + T + '回目、できました') + '</h1><p>最初からすぐ言えたもの：<b>' + ok + '</b> / ' + a.length + '</p><p><small>' + (isReview ? '言えたものは間をあけて、「まだ」は明日また出ます。' : '明日、ちがう組み合わせでもう一度出ます。') + '</small></p></div><div class="dp-foot">' + go + btn('home', '今日はここまで', n ? 'sub' : '') + '</div>');
  }
  box.addEventListener('click', ev => {
    const b = ev.target.closest('[data-a]'); if (!b || b.disabled) return; const a = b.dataset.a; if (b.tagName === 'A' && a) ev.preventDefault();
    if (a === 'home') home(); else if (a === 'hear') say(b.dataset.t); else if (a === 'begin') next(); else if (a === 'bare') read(q[0], false); else if (a === 'kana') document.getElementById('dpKana').innerHTML = kana(q[0].en); else if (a === 'open') open(); else if (a === 'yes') answer(true); else if (a === 'no') answer(false);
    else if (a === 'review') review(); else if (a === 'go') { const n = E.next(E.load()); if (n) start(n.set, n.time.id); else home(); }
    else if (a === 'set') { const s = E.set(b.dataset.s), p = E.progress(E.load(), s); start(s, p.time ? p.time.id : 3); }
    else if (a === 'mic') { clearTimeout(timer); const i = box.querySelector('.dp-time i'); if (i) i.style.animationPlayState = 'paused'; V.toggle('dpIn', b, v => { said = v; }, { onDone: () => { if (said.trim()) setTimeout(open, 0); } }); }
  });
  window.addEventListener('pagehide', stop);
  home();
})();
