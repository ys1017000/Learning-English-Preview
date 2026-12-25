"""入れかえ練習：1ページの試用版を作る（枝の中身を、公開ページを変えずに試すため）。使い方：python3 tools/deep-trial.py 出力フォルダ"""
import re, shutil, sys, pathlib
root = pathlib.Path(__file__).resolve().parent.parent; out = pathlib.Path(sys.argv[1]); out.mkdir(parents=True, exist_ok=True)
h = (root / 'drill.html').read_text(encoding='utf-8').replace(', viewport-fit=cover', '')
h = h.replace('<title>【Preview】入れかえ練習</title>', '<title>入れかえ練習（試用版）</title>\n<meta name="claude:search" content="英会話の練習アプリの試用版。型と部品を入れかえて、すぐ口に出す。意味の近い3つの型を、同じ部品で比べる。1回約2分で、間隔をあけて文を変えた復習が出る。">')
h = h.replace('id="dp"', 'id="dp" data-trial="1"')
(out / 'index.html').write_text(h, encoding='utf-8')
need = set(re.findall(r'(?:src|href)="([\w.-]+\.(?:js|css))', h)) | {'kana-data.js', 'fuu-character.webp', 'ui-icons-core.webp', 'ui-icons-extra.webp', 'ui-icons-tools.webp'}
for f in need: shutil.copy(root / f, out / f)
print(sorted(need))
