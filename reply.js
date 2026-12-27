/* 型で返す（T-31）：1本の流れ。型を入れかえる → 相手の一言に、その型で返す → 会話の中で使う
   drill.html の中で動く。教材は reply-data.js、記録は瞬発カードと同じ形に d.r.番号 で。音の出し方は hear.js のものを使う */
(function () {
  'use strict';
  const D = window.DP, R = window.REPLY_DATA || [], E = window.DRILL, H = window.HEAR, V = window.COURSE_VOICE, e = EA.esc; if (!D || !H || !R.length) return;
  const box = document.getElementById('dp'), id = x => 'd.r.' + x.id, card = x => E.load().cards[id(x)], quiet = H.quiet;
  let r = null, set = null, steps = [], at = 0, cur = null, live = false, mode = '', said = '', hint = false, order = [];
  const btn = (a, t, c = '', x = '') => '<button type="button" class="dp-b ' + c + '" data-r="' + a + '"' + x + '>' + t + '</button>';
  const mix = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const say = (t, who, fn, rate) => { const c = cur, m = mode; H.speak(t, who, rate || 1, () => { if (live && cur === c && mode === m && fn) fn(); }, () => show()); };
  const word = w => r.words.find(x => x[0] === w), en = w => r.frame.replace('〜', w), two = w => { const [a, b] = r.frame.split('〜'); return '<span class="dp-c0">' + e(a.trim()) + '</span> <span class="dp-c1">' + e(w) + '</span>' + e(b); };
  const STAGE = ['', '1. 型を入れかえる', '2. 相手の一言に、型で返す', '3. 会話の中で使う'];
  const put = (ask, mid, foot) => { D.stop(); D.progress(Math.min(.98, at / steps.length)); D.put(D.top() + '<p class="dp-said rp-stage">' + STAGE[cur.g] + '</p><p class="dp-ask">' + ask + '</p><div class="dp-mid">' + mid + '</div><div class="dp-foot">' + foot + '</div>'); };
  const bub = (t, ja) => '<div class="dp-chat"><div class="a"><span lang="en">' + e(t) + '</span><small>' + e(ja) + '</small></div></div>';
  const play = t => '<button type="button" class="icon-btn" data-r="play" data-t="' + e(t) + '" aria-label="聞く">🔊</button>';
  const wait = (sel, sec, fn) => { const g = document.getElementById(sel); if (g) g.innerHTML = D.bar(sec); D.auto(fn, sec); };
  const go = () => { quiet(); said = ''; hint = false; mode = ''; at++; show(); };

  function start(x) {
    quiet(); r = x; const c = card(x), again = !!c, n = c && Number.isInteger(c.n) ? c.n : 0; set = r.sets[n % r.sets.length];
    const w = r.words.map(a => a[0]);
    steps = [...(again ? [] : [{ k: 'intro', g: 1 }, ...w.map(a => ({ k: 'copy', g: 1, w: a }))]), ...mix(w).map(a => ({ k: 'cue', g: 1, w: a })),
      ...set.pick.map(a => ({ k: 'pick', g: 2, a })), ...set.free.map(a => ({ k: 'free', g: 2, a })), ...set.add.map(a => ({ k: 'add', g: 2, a })),
      { k: 'hear', g: 3 }, ...set.talk.s.map((a, i) => ({ k: 'turn', g: 3, i })).filter((a, i) => i % 2 === 0), { k: 'end', g: 3 }];
    at = 0; mode = ''; said = ''; hint = false; live = true; D.begin({ cat: 'speak', ab: 'speed' }); show();
  }
  // 今の画面を出す。⏸ から戻ったときと、音が鳴らなかったときも、ここからやり直す
  function show() { cur = steps[at]; if (!cur) return; VIEW[cur.k](cur); }

  const VIEW = {
    /* 1. 型を入れかえる */
    intro() { put('今日の型は1つだけ', '<p class="dp-en" style="font-size:1.9rem">' + two('＿＿') + '</p><p class="dp-ja s">' + e(r.ja.replace('〜', '＿＿')) + '</p><p class="dp-tip">' + e(r.tip) + '</p>' + D.bar(8), btn('next', '始める')); D.auto(go, 8); },
    copy(c) { const w = word(c.w), t = en(c.w); put('お手本のあとに、続けて言おう', '<p class="dp-en" lang="en">' + two(c.w) + '</p>' + D.kana(t) + '<p class="dp-ja s">' + e(w[2]) + '</p><p class="dp-said">' + e(w[0]) + '＝' + e(w[1]) + '</p><div id="rpG"><p class="dp-said">🔊 お手本</p></div>', btn('next', '次へ', 'sub')); say(t, 'B', () => wait('rpG', 3, go), .9); },
    cue(c) {
      const w = word(c.w); if (mode === 'open') { put('答え', '<p class="dp-ja">' + e(w[2]) + '</p><p class="dp-en" lang="en">' + two(c.w) + '</p>' + D.kana(en(c.w)) + '<div id="rpG">' + D.bar(4) + '</div>', c.redo ? btn('next', '次へ', 'sub') : btn('miss', '言えなかった', 'sub')); say(en(c.w), 'B'); D.auto(go, 4); return; }
      put(c.redo ? 'もう一度。英語で、すぐ声に出そう' : '英語で、すぐ声に出そう', '<p class="dp-ja">' + e(w[2]) + '</p>' + D.bar(5), btn('open', '答えを見る', 'sub')); D.auto(open, 5);
    },
    /* 2. 相手の一言に返す：選ぶ → 見ないで → 後ろに1つ足す */
    pick(c) {
      const [t, ja, ws] = c.a; if (mode === 'open') {
        put('正解は1つではありません。気持ちで選ぼう', bub(t, ja) + '<ul class="dp-list he-ways">' + order.map(w => ws.find(x => x[0] === w)).map(x => '<li' + (x[0] === said ? ' class="rp-on"' : '') + '><div><b lang="en" class="rp-w">' + x[1] + ' ' + e(en(x[0])) + '</b><small>' + e(x[2]) + '</small></div>' + play(en(x[0])) + '</li>').join('') + '</ul>' + D.bar(11), btn('next', '次へ', 'sub')); say(en(ws[0][0]), 'B'); D.auto(go, 11); return; }
      order = mix(ws.map(x => x[0]));
      put('どう感じた？ 1つ選んで、声に出そう', bub(t, ja) + '<p class="dp-en" style="font-size:1.35rem">' + two('＿＿') + '</p><div class="rp-opts">' + order.map(w => btn('choose', '<span lang="en">' + e(w) + '</span><small>' + e(word(w)[1]) + '</small>', 'sub', ' data-w="' + e(w) + '"')).join('') + '</div><div id="rpG"></div>', '<p class="dp-said">押さなくても、答えに進みます</p>'); say(t, 'A', () => wait('rpG', 9, open));
    },
    free(c) {
      const [t, ja, ws] = c.a; if (mode === 'open') { put('たとえば、こう返せます', bub(t, ja) + heard() + '<ul class="dp-list he-ways">' + ws.map(w => '<li><div><b lang="en" class="rp-w">' + e(en(w)) + '</b><small>' + e(word(w)[2]) + '</small></div>' + play(en(w)) + '</li>').join('') + '</ul><p class="dp-said">ほかの言葉でも、気持ちが伝われば大丈夫</p>' + D.bar(9), btn('next', '次へ', 'sub')); say(en(ws[0]), 'B'); D.auto(go, 9); return; }
      put('今度は、言葉を見ないで返そう', bub(t, ja) + '<p class="dp-en" style="font-size:1.35rem">' + two('＿＿') + '</p>' + (hint ? '<p class="dp-tip" lang="en" style="text-align:center">' + r.words.map(w => e(w[0]) + '<small>（' + e(w[1]) + '）</small>').join('・') + '</p>' : '') + rec(), (hint ? '' : btn('hint', '言葉のヒントを見る', 'text')) + mic() + btn('open', '言えた。例を見る')); if (!hint) say(t, 'A');
    },
    add(c) {
      const [t, ja, w, xs] = c.a; if (mode === 'open') { put('2つ、つながりました', bub(t, ja) + '<ul class="dp-list he-ways">' + xs.map(x => '<li><div><b lang="en" class="rp-w">' + e(en(w) + ' ' + x[1]) + '</b><small>' + e(word(w)[2] + '。' + x[2]) + '</small></div>' + play(en(w) + ' ' + x[1]) + '</li>').join('') + '</ul>' + D.bar(11), btn('next', '次へ', 'sub')); say(en(w) + ' ' + xs[0][1], 'B'); D.auto(go, 11); return; }
      put('返したあとに、どちらか1つ足そう', bub(t, ja) + '<p class="dp-en" lang="en" style="font-size:1.35rem">' + two(w) + '</p><p class="dp-ask" style="text-align:center">＋</p><ul class="dp-list">' + xs.map(x => '<li><small>' + e(x[0]) + '</small><br>' + e(x[2]) + '</li>').join('') + '</ul><div id="rpG"></div>', btn('open', '答えを見る', 'sub')); say(t, 'A', () => wait('rpG', 11, open));
    },
    /* 3. 会話の中で使う：1回聞く → B になって返す */
    hear() {
      const s = set.talk.s; put('まず聞こう。このあと、あなたが B になります', '<div class="he-two"><div data-w="A"><b>A</b><small>' + e(set.talk.who) + '</small></div><div data-w="B"><b>B</b><small>あなた</small></div></div><p class="dp-ja s">' + e(set.talk.title) + '</p><p class="dp-said" id="rpN"></p>', btn('next', '次へ', 'sub'));
      const line = i => { const x = s[i]; if (!x) { go(); return; } box.querySelectorAll('.he-two>div').forEach(b => b.classList.toggle('on', b.dataset.w === x[2])); const n = document.getElementById('rpN'); if (n) n.textContent = (i + 1) + ' / ' + s.length; const c = cur; say(x[0], x[2], () => setTimeout(() => { if (live && cur === c && !D.paused()) line(i + 1); }, 250), .9); };
      line(0);
    },
    turn(c) {
      const a = set.talk.s[c.i], b = set.talk.s[c.i + 1], k = c.i / 2 + 1, n = set.talk.s.length / 2; if (mode === 'open') { const s = Math.round((3 + b[0].length * .08) * 10) / 10; put('あなたの番（' + k + ' / ' + n + '）', bub(a[0], a[1]) + '<div class="dp-chat"><div class="me"><span lang="en">' + e(b[0]) + '</span><small>' + e(b[1]) + '</small></div></div><p class="dp-said">自分の言い方でも、通じれば大丈夫</p>' + D.bar(s), btn('next', '次へ', 'sub')); say(b[0], 'B'); D.auto(go, s); return; }
      put('あなたの番（' + k + ' / ' + n + '）', bub(a[0], a[1]) + '<p class="dp-ja s">' + e(b[1]) + '</p><p class="dp-en" style="font-size:1.35rem">' + two('＿＿') + ' ＋ ひとこと</p><div id="rpG"></div>', btn('open', '答えを見る', 'sub')); say(a[0], 'A', () => wait('rpG', 9, open));
    },
    end() { put('おわり', '<p class="dp-ja">相手の一言に、返せた？</p><p class="dp-said">「まだ」のときは、明日また出ます</p>', '<div class="dp-two">' + btn('no', 'まだ', 'sub') + btn('yes', '返せた') + '</div>'); }
  };
  const open = () => { mode = 'open'; quiet(); show(); };
  const heard = () => said ? '<p class="dp-said">聞こえた英語：<span lang="en">' + e(said) + '</span></p>' : '';
  const rec = () => EA.recordSupported && !D.trial ? '<div class="ans-tools" style="justify-content:center">' + EA.recordBtnsHtml() + '</div><p id="dpRec" class="dp-said" role="status"></p>' : '';
  const mic = () => (EA.recognitionSupported && !D.trial ? btn('mic', '🎤 声で答える', 'sub') : '') + '<textarea id="dpIn" class="dp-hide" tabindex="-1" aria-hidden="true"></textarea><p id="dpInStatus" role="status" class="dp-said"></p>';

  function finish(ok) {
    quiet(); live = false; if (!E.record(id(r), ok, D.day())) D.fail(); EA.countSpeak?.(); EA.courseStudy?.(true); EA.updateStreakBadge?.(); const c = card(r), d = c ? c.due - D.day() : 1; D.finish();
    D.put(D.top() + '<div class="dp-mid" style="text-align:center"><div>' + EA.fuu(ok ? 'cheer' : 'happy', 96) + '</div><h1>' + e(r.name) + '</h1><p>今日は型1つで、相手の' + (set.pick.length + set.free.length + set.add.length + set.talk.s.length / 2) + 'の一言に返しました。</p><p><small>' + (d <= 1 ? '明日' : d + '日後') + '、相手の一言を変えてまた出ます。</small></p></div><div class="dp-foot"><button type="button" class="dp-b" data-a="home">おわる</button></div>');
  }

  window.REPLY = { R, id, on: () => live, stop() { if (live) quiet(); live = false; mode = ''; }, pause: quiet, resume: () => { if (live) show(); }, playing: () => live && !(cur.k === 'end' || cur.k === 'free' && mode !== 'open'),
    ready: () => R.some(x => { const c = card(x); return !c || c.due <= D.day(); }),
    cardHtml() { return R.map(x => { const c = card(x), wait = c && c.due > D.day(); return '<section class="dh-now" style="margin-bottom:1rem"><p><b>型で返す</b>　<small>型を入れかえて、相手の一言に返す</small></p><h1 lang="en">' + e(x.name) + '</h1><p>' + e(x.ja.replace('〜', '＿＿')) + '</p>' + (wait ? '<p><small>次は' + (c.due - D.day() === 1 ? '明日' : (c.due - D.day()) + '日後') + '、相手の一言を変えて出ます。</small></p>' : '') + btn('go', wait ? 'もう一度やる' : (c ? '復習する' : '始める') + '（約' + (c ? 5 : 6) + '分）', wait ? 'sub' : '', ' data-id="' + x.id + '"') + '</section>'; }).join(''); } };

  box.addEventListener('click', ev => {
    const b = ev.target.closest('[data-r]'); if (!b) return; const a = b.dataset.r;
    if (a === 'go') { start(R.find(x => x.id === b.dataset.id)); return; } if (!live) return; if (D.paused() && a !== 'play') D.unpause();
    if (a === 'next') go(); else if (a === 'open') { if (V?.isActive()) V.finish(open); else open(); }
    else if (a === 'choose') { said = b.dataset.w; open(); }
    else if (a === 'miss') { steps.splice(at + 1 + steps.slice(at + 1).filter(x => x.k === 'cue').length, 0, { k: 'cue', g: 1, w: cur.w, redo: true }); go(); }
    else if (a === 'hint') { hint = true; show(); } else if (a === 'play') { quiet(); H.speak(b.dataset.t, 'B', 1); }
    else if (a === 'mic') { quiet(); V.toggle('dpIn', b, v => { said = v; }, { continuous: true }); }
    else if (a === 'yes' || a === 'no') finish(a === 'yes');
  });
  D.home();
})();
