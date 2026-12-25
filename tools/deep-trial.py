"""会話から学ぶ：1ページの試用版を作る（枝の中身を、公開ページを変えずに試すため）。使い方：python3 tools/deep-trial.py 出力フォルダ"""
import re, shutil, sys, pathlib
root = pathlib.Path(__file__).resolve().parent.parent; out = pathlib.Path(sys.argv[1]); out.mkdir(parents=True, exist_ok=True)
h = (root / 'index.html').read_text(encoding='utf-8')
h = re.sub(r'  <link rel="(manifest|apple-touch-icon)"[^>]*>\n', '', h)
h = h.replace('<title>【Preview】心をつなぐ英語表現 - ホーム</title>', '<title>会話から学ぶ（試用版）</title>\n  <meta name="claude:search" content="英会話の練習アプリの試用版。短い会話を聞き、似た言い方を日本語訳で比べ、短い部品を声に出し、少しずつつないで会話で使う。5つの会話と、間隔をあけた復習がある。">')
h = h.replace(', viewport-fit=cover', '')
h = h.replace('</main>', '</main>\n  <main class="dp no-wt" id="dp" data-wait="1" data-nomic="1" hidden></main>', 1)
h = h.replace('<script src="deep-home.js"></script>', '<script src="deep-home.js"></script><script src="course-voice.js"></script><script src="deep.js"></script>')
h = re.sub(r'<h2>自由に練習する</h2>.*?</div>', '<p style="font-size:.92rem;color:var(--text-muted);margin-top:1.2rem">試用版です。記録は、このページだけに残ります。いつものアプリの記録とは別です。声の判定とAIとの会話は、ここでは使えません。</p>', h, flags=re.S)
h = h.replace('</body>', """<script>
(function () {
  const home = [document.querySelector('header'), document.querySelector('.dh')], dp = document.getElementById('dp');
  const show = on => { home.forEach(x => { x.hidden = on; x.style.display = on ? 'none' : ''; }); dp.hidden = !on; dp.style.display = on ? '' : 'none'; };
  show(false);
  document.addEventListener('click', ev => { const a = ev.target.closest('a[href]'); if (!a) return; const u = a.getAttribute('href'); if (/^https?:/.test(u)) return; ev.preventDefault();
    if (u.startsWith('deep.html')) { show(true); DEEP_VIEW.start(u.split('?')[1] || ''); } else if (u.startsWith('index.html')) { DEEP_VIEW.stop(); show(false); DEEP_HOME.render(); scrollTo(0, 0); } else EA.toast('試用版では使えません'); }, true);
})();
</script>
</body>""")
(out / 'index.html').write_text(h, encoding='utf-8')
need = set(re.findall(r'(?:src|href)="([\w.-]+\.(?:js|css))', h)) | {'kana-data.js', 'fuu-character.webp', 'ui-icons-core.webp', 'ui-icons-extra.webp', 'ui-icons-tools.webp'}
for f in need: shutil.copy(root / f, out / f)
print(len(need) + 1, 'files')
