/* 聞いて返す：練習の画面（drill.html の中で動く。T-30）。教材は hear-data.js
   1回目：耳だけ → どんな話 → 1文ずつ確かめる → まねする → 返す（会話の中の一言）→ もう一度、耳だけ
   2回目から：耳だけ → 確かめる → 返す（別の場面の一言）→ もう一度、耳だけ。記録は瞬発カードと同じ形に d.h.番号 で */
(function () {
  'use strict';
  const D = window.DP, H = window.HEAR_DATA || [], E = window.DRILL, V = window.COURSE_VOICE, e = EA.esc; if (!D || !H.length) return;
  const box = document.getElementById('dp'), plain = s => s.replace(/\{\{(.+?)\}\}/g, (m, a) => a.split('|')[0]), id = h => 'd.h.' + h.id;
  let h = null, again = false, step = '', i = 0, miss = [], backs = [], run = 0, said = '', shown = false, total = 1, n = 0;
  const btn = (a, t, c = '') => '<button type="button" class="dp-b ' + c + '" data-h="' + a + '">' + t + '</button>';
  const icon = (a, t, l) => '<button type="button" class="icon-btn" data-h="' + a + '" aria-label="' + l + '">' + t + '</button>';
  // 止めるのは、自分が鳴らしているときだけ。止めた直後の読み上げは消えることがあるので、少し待ってから鳴らす
  let off = null, cut = 0;
  const quiet = () => { run++; if (!off) return; off(); off = null; try { window.speechSynthesis.cancel(); cut = Date.now(); } catch (x) {} };
  const put = html => { D.stop(); D.progress(Math.min(.98, n / total)); D.put(D.top() + html); };
  const said1 = () => said ? '<p class="dp-said">聞こえた英語：<span lang="en">' + e(said) + '</span></p>' : '';
  // 読み上げが終わったら fn へ。止めたとき・別の画面へ移ったときは進まない
  const speak = (t, who, rate, fn, back) => { if (off) quiet(); const my = ++run, go = () => { if (my !== run) return; off = EA.speakThen(t, 'en-US', rate, () => { if (my !== run) return; off = null; if (fn) fn(); }, who, () => { if (my === run) mute(back); }) || null; }, w = 180 - (Date.now() - cut); if (w > 0) setTimeout(go, w); else go(); };
  // 音が鳴らないまま、黙って進まない
  function mute(fn) { off = null; run++; back0 = { step, i, fn }; step = 'mute'; put('<p class="dp-ask">音が鳴っていないようです</p><div class="dp-mid"><p class="dp-ja">下のボタンで、もう一度ためしてください</p><p class="dp-tip">・スマホの音量（メディアの音量）を上げる<br>・iPhone は、横のスイッチの消音を切る<br>・Bluetooth のイヤホンにつながっていないか見る</p></div><div class="dp-foot">' + btn('sound', '🔊 音を鳴らしてみる') + '<button type="button" class="dp-b sub" data-a="home">やめる</button></div>'); }
  let back0 = null;
  const st = () => E.load(), card = x => st().cards[id(x)];
  // 次にやる会話：復習の日が来たもの → まだのもの
  function next() { const d = D.day(), c = st().cards, due = H.filter(x => c[id(x)] && c[id(x)].due <= d).sort((a, b) => c[id(a)].due - c[id(b)].due); return due[0] || H.find(x => !c[id(x)]) || null; }

  function start(x) { quiet(); h = x; again = !!card(x); miss = []; i = 0; n = 0; said = ''; backs = again ? h.r2.map(b => ({ en: b[0], ja: b[1], who: 'B', r: b[2] })) : h.r1.map(b => ({ en: plain(h.s[b[0]][0]), ja: h.s[b[0]][1], who: h.s[b[0]][2], r: b[1] })); total = 3 + (again ? 0 : h.ask.length + 4) + h.s.length + backs.length * 2; D.begin({ cat: 'other', ab: 'listen' }); listen(false); }

  /* 1・6. 耳だけで聞く（文字は出さない。話している人だけ光る） */
  function listen(last) {
    step = last ? 'last' : 'listen'; i = 0;
    put('<p class="dp-ask">' + (last ? 'もう一度、耳だけで。さっきより聞こえる？' : again ? '前に聞いた会話。耳だけで思い出そう' : '耳だけで聞こう。だいたいで大丈夫') + '</p><div class="dp-mid"><div class="he-two">' + ['A', 'B'].map(w => '<div data-w="' + w + '"><b>' + w + '</b><small>' + e(h.who[w]) + '</small></div>').join('') + '</div><p class="dp-ja s">' + e(h.title) + '</p><p class="dp-said" id="heN"></p></div><div class="dp-foot dp-two">' + btn('restart', '最初から聞く', 'sub') + btn('skip', '次へ', 'sub') + '</div>');
    line();
  }
  function line() {
    if (D.paused()) return; const x = h.s[i]; if (!x) { n++; step === 'last' ? ask3() : again ? check(0) : ask(0); return; }
    box.querySelectorAll('.he-two>div').forEach(b => b.classList.toggle('on', b.dataset.w === x[2])); const c = document.getElementById('heN'); if (c) c.textContent = (i + 1) + ' / ' + h.s.length;
    speak(plain(x[0]), x[2], step === 'last' ? 1 : .9, () => { i++; setTimeout(() => { if (step === 'listen' || step === 'last') line(); }, 250); });
  }

  /* 2. どんな話だった？（選ばせない。声に出して考えてから、答え） */
  function ask(k) { const a = h.ask[k]; if (!a) { check(0); return; } step = 'ask'; i = k; put('<p class="dp-ask">どんな話だった？　日本語でいいので、声に出してみよう</p><div class="dp-mid"><p class="dp-ja">' + e(a[0]) + '</p>' + D.bar(9) + '</div><div class="dp-foot">' + btn('ans', '答えを見る', 'sub') + '</div>'); D.auto(() => ans(k), 9); }
  function ans(k) { const a = h.ask[k]; step = 'ans'; i = k; n++; put('<p class="dp-ask">答え</p><div class="dp-mid"><p class="dp-ja">' + e(a[1]) + '</p><p class="dp-en" lang="en" style="font-size:1.25rem">' + e(a[2]) + '</p><p class="dp-tip">' + e(a[3]) + '</p>' + D.bar(10) + '</div><div class="dp-foot">' + btn('nextask', '次へ', 'sub') + '</div>'); speak(a[2], (h.s.find(x => plain(x[0]).includes(a[2])) || [])[2], .9); D.auto(() => ask(k + 1), 10); }

  /* 3. 1文ずつ：音 → 文字。聞けなかった所だけ押す */
  function check(k) {
    const x = h.s[k]; if (!x) { again && !miss.length ? back(0) : copy(0); return; } step = 'check'; i = k; const t = plain(x[0]);
    put('<p class="dp-ask">1文ずつ確かめよう。聞けなかったら押す</p><div class="dp-mid"><p class="dp-said">' + x[2] + '・' + (k + 1) + ' / ' + h.s.length + '</p><div id="heT"><p class="dp-en" style="opacity:.5">・・・</p></div></div><div class="dp-foot">' + btn('miss', '聞けなかった', 'sub') + '</div>');
    speak(t, x[2], 1, () => { if (step !== 'check' || i !== k) return; text(x); const s = Math.round((2.4 + t.length * .05) * 10) / 10; document.getElementById('heT').insertAdjacentHTML('beforeend', D.bar(s)); D.auto(() => { n++; check(k + 1); }, s); });
  }
  const hint = x => x[3] ? '<p class="dp-tip"><small>つながって聞こえる所（目安）</small><br><b lang="en">' + e(x[3][0]) + '</b> → ' + e(x[3][1]) + '</p>' : '';
  function text(x, more) { const b = document.getElementById('heT'); if (!b) return; b.innerHTML = '<p class="dp-en" lang="en" style="font-size:1.35rem">' + e(plain(x[0])) + '</p><p class="dp-ja s" style="font-weight:400">' + e(x[1]) + '</p>' + (more ? hint(x) + '<div class="ans-tools" style="justify-content:center">' + icon('say', '🔊', 'もう一度聞く') + icon('slow', '🐢', 'ゆっくり聞く') + '</div>' : ''); D.words(); }

  /* 4. まねする：カタカナあり → なし。聞けなかった文から4つまで */
  function copy(k, bare) {
    const list = (miss.length ? miss : h.key).slice(0, 4), x = h.s[list[k]]; if (!x) { n = Math.max(n, total - 2 - backs.length * 2); back(0); return; } step = 'copy'; i = k; const t = plain(x[0]), s = Math.round((1.6 + t.length * .09) * 10) / 10, kn = bare ? '' : D.kana(t);
    put('<p class="dp-ask">' + (bare ? 'カタカナなしで、もう1回' : 'お手本のあとに、続けて言おう') + '</p><div class="dp-mid"><p class="dp-en" lang="en">' + e(t) + '</p>' + kn + (bare ? '' : hint(x)) + '<p class="dp-ja s">' + e(x[1]) + '</p><div id="heG"><p class="dp-said">🔊 お手本</p></div></div><div class="dp-foot dp-two">' + btn('say', 'もう一度聞く', 'sub') + btn('nextcopy', '次へ', 'sub') + '</div>');
    copyBare = !!bare; speak(t, x[2], bare ? 1 : .9, () => { const g = document.getElementById('heG'); if (!g || step !== 'copy') return; g.innerHTML = '<p class="dp-said">🗣 今、言おう</p>' + D.bar(s); D.auto(nextcopy, s); });
  }
  let copyBare = false;
  function nextcopy() { if (copyBare) { n++; copy(i + 1); } else copy(i, true); }

  /* 5. 返す：相手の声だけ。ここだけは待つ */
  let back = function (k) {
    const b = backs[k]; if (!b) { listen(true); return; } if (step !== 'back' || i !== k) { said = ''; shown = false; } step = 'back'; i = k;
    put('<p class="dp-ask">' + (again ? '別の場面。' : '') + '今度は、あなたが返す（' + (k + 1) + ' / ' + backs.length + '）</p><div class="dp-mid"><div class="dp-chat"><div class="a">' + (shown ? '<span lang="en">' + e(b.en) + '</span><small>' + e(b.ja) + '</small>' : '相手の声だけが流れます') + '</div></div><div style="display:flex;gap:.6rem;justify-content:center;flex-wrap:wrap"><button type="button" class="dp-play" data-h="say">🔊 もう一度聞く</button>' + (shown ? '' : '<button type="button" class="dp-play" data-h="show">文字を見る</button>') + '</div>' + (EA.recordSupported && !D.trial ? '<div class="ans-tools" style="justify-content:center">' + EA.recordBtnsHtml() + '</div><p id="dpRec" class="dp-said" role="status"></p>' : '') + '<p class="dp-ja s">思ったことを、すぐ一言</p><p class="dp-said"><small>1文で大丈夫。言えたら、1つ聞き返す</small></p></div><div class="dp-foot">' + (EA.recognitionSupported && !D.trial ? btn('mic', '🎤 声で答える', 'sub') : '') + btn('ways', '言えた。返し方を見る') + '<textarea id="dpIn" class="dp-hide" tabindex="-1" aria-hidden="true"></textarea><p id="dpInStatus" role="status" class="dp-said"></p></div>');
  };
  function ways() { const b = backs[i]; step = 'ways'; put('<p class="dp-ask">返し方はいろいろ。ちがっていても大丈夫</p><div class="dp-mid"><div class="dp-chat"><div class="a"><span lang="en">' + e(b.en) + '</span><small>' + e(b.ja) + '</small></div></div>' + said1() + '<ol class="dp-list he-ways">' + b.r.map((r, j) => '<li><div><small>' + e(r[0]) + '</small><br><span class="dp-c' + j + '" lang="en">' + e(r[1]) + '</span><br><small>' + e(r[2]) + '</small></div>' + '<button type="button" class="icon-btn" data-h="way" data-j="' + j + '" aria-label="聞く">🔊</button></li>').join('') + '</ol></div><div class="dp-foot dp-two">' + btn('retry', 'もう1回返す', 'sub') + btn('nextback', '次へ') + '</div>'); }

  /* 7. 終わり：本人が答える。よく聞こえた → 間をあける、まだ → 明日 */
  function ask3() { step = 'end3'; put('<div class="dp-mid"><p class="dp-ja">最初より、聞こえた？</p><p class="dp-said"><small>「まだ」のときは、明日また出ます</small></p></div><div class="dp-foot dp-two">' + btn('no', 'まだ', 'sub') + btn('yes', '聞こえた') + '</div>'); }
  function finish(ok) {
    quiet(); if (!E.record(id(h), ok, D.day())) D.fail(); EA.countSpeak?.(); EA.courseStudy?.(true); EA.updateStreakBadge?.(); step = 'done'; const c = card(h), d = c ? c.due - D.day() : 1, m = next(); D.finish();
    D.put(D.top() + '<div class="dp-mid" style="text-align:center"><div>' + EA.fuu(ok ? 'cheer' : 'happy', 96) + '</div><h1>聞いて返す、できました</h1><p>' + e(h.title) + '</p><p><small>' + (d <= 1 ? '明日' : d + '日後') + '、別の一言に返す形でまた出ます。</small></p></div><div class="dp-foot">' + (m && m !== h ? btn('go', '次：' + e(m.title)) : '') + '<button type="button" class="dp-b sub" data-a="go">入れかえ練習へ</button><button type="button" class="dp-b sub" data-a="home">今日はここまで</button></div>');
  }

  // ⏸ から戻ったとき、音声の途中だった画面は、その文からもう一度
  function resume() { if (step === 'listen' || step === 'last') line(); else if (step === 'check') check(i); else if (step === 'copy') copy(i, copyBare); }
  window.HEAR = { H, id, next, speak, quiet, stop() { quiet(); step = ''; }, pause: quiet, resume, playing: () => ['listen', 'last', 'check', 'copy'].includes(step), cardHtml() {
    const m = next(), c = st().cards; return '<section class="dh-now" style="margin-top:1rem"><p><b>聞いて返す</b>　<small>会話を聞いて、自分ならどう返すか</small></p>' + (m ? '<h1>' + e(m.title) + '</h1>' + btn('go', (c[id(m)] ? '復習する' : '始める') + '（約' + (c[id(m)] ? 5 : 6) + '分）', 'sub') : '<p>今日の分は終わりました。</p>') + '<details style="margin-top:.6rem"><summary style="min-height:44px;padding:.6rem 0">会話の一覧（' + H.length + '本）</summary>' + H.map(x => '<button type="button" class="dp-b sub" style="margin-top:.5rem" data-h="pick" data-id="' + x.id + '">' + (c[id(x)] ? '✓ ' : '') + e(x.title) + '</button>').join('') + '</details></section>'; } };

  box.addEventListener('click', ev => {
    const b = ev.target.closest('[data-h]'); if (!b) return; const a = b.dataset.h, cur = step === 'check' ? h.s[i] : step === 'copy' ? h.s[(miss.length ? miss : h.key)[i]] : null;
    if (a === 'go') { const m = next(); if (m) start(m); } else if (a === 'pick') start(H.find(x => x.id === b.dataset.id));
    else if (a === 'restart') { quiet(); D.unpause(); listen(step === 'last'); } else if (a === 'skip') { quiet(); D.unpause(); i = h.s.length; line(); }
    else if (a === 'ans') ans(i); else if (a === 'nextask') { quiet(); ask(i + 1); }
    else if (a === 'miss') { quiet(); D.stop(); if (!miss.includes(i)) miss.push(i); step = 'missed'; text(cur, true); b.outerHTML = btn('nextline', '次の文へ'); speak(plain(cur[0]), cur[2], .75); }
    else if (a === 'nextline') { quiet(); n++; check(i + 1); }
    else if (a === 'say' || a === 'slow') { if (step === 'back') { quiet(); speak(backs[i].en, backs[i].who, a === 'slow' ? .7 : 1); } else if (step === 'copy') { quiet(); copy(i, copyBare); } else { const x = h.s[i]; quiet(); speak(plain(x[0]), x[2], a === 'slow' ? .65 : 1); } }
    else if (a === 'nextcopy') { quiet(); nextcopy(); }
    else if (a === 'show') { shown = true; back(i); } else if (a === 'mic') { quiet(); V.toggle('dpIn', b, v => { said = v; }, { continuous: true }); }
    else if (a === 'ways') { quiet(); n++; if (V?.isActive()) V.finish(ways); else ways(); } else if (a === 'way') { quiet(); speak(backs[i].r[+b.dataset.j][1], backs[i].who === 'A' ? 'B' : 'A', 1); }
    else if (a === 'retry') { quiet(); said = ''; back(i); play(); } else if (a === 'nextback') { quiet(); n++; back(i + 1); play(); }
    else if (a === 'sound') { const o = back0; if (o.fn) { step = ''; o.fn(); } else if (o.step === 'listen' || o.step === 'last') listen(o.step === 'last'); else if (o.step === 'copy') copy(o.i, copyBare); else if (o.step === 'back' || o.step === 'ways') { step = ''; back(o.i); } else if (o.step === 'ans') ans(o.i); else check(o.i); }
    else if (a === 'yes') finish(true); else if (a === 'no') finish(false);
  });
  const play = () => { if (step === 'back') speak(backs[i].en, backs[i].who, 1); };
  const goBack = back; back = function (k) { const fresh = step !== 'back' && step !== 'ways'; goBack(k); if (fresh && step === 'back') play(); };
  D.home();
})();
