# 改修の引き継ぎ（ChatGPT / Claude 共通）

- 対象: ys1017000/Learning-English-Preview のみ。
- 作業ブランチ: course-unit01-foundation。p39公開時点のmainは7c11d16e8f2a9773d6d6b743eb49e7283bc6e638。今回は利用者の承認を得てp41まで公開プレビューへ反映予定。mainの最新SHA・Pages公開結果はGitHubで確認。
- 確定計画: docs/COURSE-REDESIGN.md。03以降は利用者の01/02確認まで展開しない。
- 保全: docs/course-drafts/u03-u08-unfinished.patch は以前の未コミット原稿（learning-course-expansion.jsへの小修正・learning-course-units.js新規514行）。後者は途中で構文未完成、現在のアプリには読み込ませない。将来専用ブランチで差分を確認しながら手動で統合する。パッチをそのまま適用して公開しない。
- 現在: p39の既存テスト2本は2026-12-21実行・成功。01/02の18表現、288例文、36比較、36ニュアンス課題。01の132回は学習機会数。02は既習に応じ最大102回。旧教材は利用可能。
- p39の現状: learning-course-engine.jsは独立キー learning-english-preview.learning-course.v1 revision=2、target:kind単位の1/3/7/14/30日反復、既習・組合せ・出題ローテーション。learning-course.htmlは場面先、評価は二択後に次へ、語順は元の大文字/記号、選択語を単独で戻せない。保存失敗時の進行保護が不足。course-voice.jsは文字起こしで採点ではない。
- 完了（p40・作業ブランチ）: 第1段階Aの新コース共通UI。問題文→場面、自己評価4区分・即進行、最終問で次/再挑戦、複数許容解と任意最適解、選択した解を明示、make 人 物 / make 物 for 人の両方許容例、保存失敗時は未反映のまま再試行。既存キー/ID/slot/revision/復習間隔を保持し、各回答の assessment（method/outcome/assisted/replays）を追加。旧okは対象表現の定着目安（遅い・別解は復習、発話不能とは区別）、本文・音声は保存しない。
- テスト: node learning-course-test.cjs / node curriculum-test.cjs と構文・差分チェック成功。Chromiumの実体がない環境のためブラウザ390×844、実マイク/音声は未確認。公開前に確認する。
- 完了（p41）: 第1段階Bの新コース共通語順UI。文頭・文末ヒント除去、個別取り消し、ドラッグ（⋮⋮）、キーボード左右/Home/End、同語ID交換可。正解後は原文表記。文頭の固有名詞は必要時に教材keepCase配列で指定する。Nodeの新旧テスト成功。ローカルのChromiumが欠落のため実ブラウザ確認は公開後に行う。
- 次: 公開プレビュー動作確認後、第2段階の01教材品質と関連練習、および共通UIの旧コース適用範囲の確認、指定発話/自由発話ラベルの改善。
- 未完了: 旧コース共通化・指定/自由発話のより明確な区別・ブラウザ実機確認、第2段階以降（上記計画）。既存の01/02教材品質修正、関連練習、復習負荷制御、発話段階、AI出力・プラン取込も後続。
- 再開時は git status と git log を確認し、直前コミットの差分とテスト結果を読む。学習データ、Preview、.githubは触らない。作業単位ごとにこのファイルの「現在」「次」「未完了」を更新する。
