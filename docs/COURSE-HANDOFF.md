# 改修の引き継ぎ（ChatGPT / Claude 共通）

- 対象: ys1017000/Learning-English-Preview のみ。
- 作業ブランチ: course-unit01-foundation。mainは公開中のp39、7c11d16e8f2a9773d6d6b743eb49e7283bc6e638。mainへ反映する前に利用者の承認を得る。
- 確定計画: docs/COURSE-REDESIGN.md。03以降は利用者の01/02確認まで展開しない。
- 保全: docs/course-drafts/u03-u08-unfinished.patch は以前の未コミット原稿（learning-course-expansion.jsへの小修正・learning-course-units.js新規514行）。後者は途中で構文未完成、現在のアプリには読み込ませない。将来専用ブランチで差分を確認しながら手動で統合する。パッチをそのまま適用して公開しない。
- 現在: p39の既存テスト2本は2026-12-21実行・成功。01/02の18表現、288例文、36比較、36ニュアンス課題。01の132回は学習機会数。02は既習に応じ最大102回。旧教材は利用可能。
- p39の現状: learning-course-engine.jsは独立キー learning-english-preview.learning-course.v1 revision=2、target:kind単位の1/3/7/14/30日反復、既習・組合せ・出題ローテーション。learning-course.htmlは場面先、評価は二択後に次へ、語順は元の大文字/記号、選択語を単独で戻せない。保存失敗時の進行保護が不足。course-voice.jsは文字起こしで採点ではない。
- 次: 第1段階A（共通UIの問題順、自己評価→一操作で保存・進行、互換な評価情報、複数正解と選択表示、保存失敗時の保護）。B（語順タイルの正規化・タップ/ドラッグ/キーボード操作・重複語）。旧コースとの共通化と実機確認、教材01改善はその後。
- 未完了: 第1〜6段階（上記計画）。既存の01/02教材品質修正、関連練習、復習負荷制御、発話段階、AI出力・プラン取込も後続。
- 再開時は git status と git log を確認し、直前コミットの差分とテスト結果を読む。学習データ、Preview、.githubは触らない。作業単位ごとにこのファイルの「現在」「次」「未完了」を更新する。
