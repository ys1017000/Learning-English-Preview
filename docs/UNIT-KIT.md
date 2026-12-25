# 新しいユニットの足し方

後のユニットは、**教材のファイルを1つ書くだけ**で、表現力7段階・発話力5段階・聞き取り・関連表現・瞬発カード・復習・ユニットテスト・ホームの「次の学習」に出ます。画面や出題の処理は書き足しません。

## 手順
1. `learning-course-uNN.js` を作り、`D.addUnit` → `D.addTarget`（表現ごと）→ `D.install`（教材）の順に書く。見本は `learning-course-u02.js`
2. `learning-course-kit.js` のあと、`learning-course-engine.js` の前に読み込む（7つの画面）。`sw.js` の一覧にも足す
3. `node learning-course-kit-test.cjs` と、ほかの `*-test.cjs` を動かす

## install に書けるもの
base・recall・fast・check（文）、groups（組み合わせ：基本文5・応用文10・瞬発カードの表 `card`）、orders（並び替え）、means（意味）、contrasts・nuances（比べる・使い分け）、sounds（弱い音 weak・つながる音 link・消える音 drop）、listens（聞き取り）、reacts（返事）、transfers・multi（応用）、combine・extend（つなぐ）、explain（解説）。書いていないものの段階は、出ません。

英文の重なり、空欄が英文にない、選択肢が同じ、正解がない、は読み込んだときにエラーで止まります。文の番号は記録とつながるので、**公開したあとは順番を変えず、うしろに足します**。

## ユニットの状態
| しるし | 意味 |
|---|---|
| `plain: true` | 準備のできていないユニット。増やした段階を出さず、「いまのユニット」にもならない |
| `trial: true` | 試作。いつもの学習・瞬発カード・記録帳に混ぜない |
| `ledger: true` | 記録帳（力ごとの記録）の対象。いまはユニット01だけ。**記録の対象が変わるので、承認を受けてから付ける**（途中から足したときの照合の数え方も、そのとき直す） |

「いまのユニット」は、準備のできたユニットを前から見て、まだ終わっていない練習がある最初のもの（`LEARNING_COURSE.currentUnit`）。
