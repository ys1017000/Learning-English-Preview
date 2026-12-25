/* 新しいホーム（新設計 v0.28）：復習と、次の会話を1つだけ出す。中身は deep-engine.js が記録から決める */
(function () {
  'use strict';
  const E = window.DEEP, D = window.DEEP_DATA, P = window.LEARNING_PLAN, e = EA.esc, $ = id => document.getElementById(id);
  function render() {
    const st = E.load(), day = P.today(), rv = E.review(st, day), l = E.nextLesson(st), p = l && E.progress(st, l), t = P.total(P.load(), day), h = new Date().getHours(), min = s => Math.max(1, Math.round(s / 60));
    const began = !!p && (p.started || p.at > 0);
    $('hello').innerHTML = EA.fuu(!l && !rv.total ? 'cheer' : h >= 23 || h < 5 ? 'sleepy' : 'normal', 72) + '<p>' + (h < 5 ? 'まだ起きてるの？' : h < 11 ? 'おはよう！' : h < 18 ? 'おかえり！' : 'こんばんは！') + '<br>' + (t.t >= 60 ? '今日は ' + Math.floor(t.t / 60) + '分 やったね。' : 'ボタンを押すだけで始まるよ。') + '</p>';
    const rows = l ? '<p><small>' + (began ? 'つづきの会話' : '次の会話') + '</small></p><h1>' + e(l.title) + '</h1><p>' + e(l.can) + '</p><div class="dh-dots" aria-hidden="true">' + p.done.map((d, i) => '<i class="' + (d ? 'd' : i === p.at ? 'n' : '') + '"></i>').join('') + '</div><p><small>' + '次：' + e(p.step.name) + '（約' + E.minutes(st, l, p.step.id) + '分）　' + (p.at + 1) + ' / ' + p.total + '</small></p>' : '<h1>用意した会話は、全部できました</h1><p>復習と、AIとの会話で使ってみよう。</p>';
    $('now').innerHTML = (rv.list.length ? '<p><b>先に復習：約' + min(rv.sec) + '分</b>' + (rv.total > rv.list.length ? '<br><small>残りの' + (rv.total - rv.list.length) + '問は、あとでも明日でも大丈夫</small>' : '') + '</p>' : '') + (rv.list.length ? '<hr style="border:0;border-top:1px solid var(--border);margin:.8rem 0">' : '') + rows + (rv.list.length ? '<a class="dp-b" href="deep.html?go=1">復習から始める</a>' + (l ? '<a class="dp-b sub" style="margin-top:.6rem" href="deep.html?l=' + l.id + '">会話から始める</a>' : '') : l ? '<a class="dp-b" href="deep.html?l=' + l.id + '">' + (began ? '続きから' : '始める') + '</a>' : '<a class="dp-b" href="ai-talk.html">AIと話す</a>');
    $('path').innerHTML = D.LESSONS.map((x, i) => { const q = E.progress(st, x), on = l && l.id === x.id; return '<li class="' + (q.all ? 'done' : on ? 'on' : '') + '"><a href="deep.html?l=' + x.id + '"><span class="dh-n">' + (q.all ? '✓' : i + 1) + '</span><span><b>' + e(x.title) + '</b><small>' + e(x.theme) + (x.freq === 'need' ? '・回数は少ないけど大切' : '') + (q.all ? '・ひととおり練習ずみ' : q.started ? '・' + (q.at + 1) + ' / ' + q.total : '') + '</small></span></a></li>'; }).join('');
  }
  window.DEEP_HOME = { render };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', render); else render();
  window.addEventListener('pageshow', x => { if (x.persisted) render(); });
})();
