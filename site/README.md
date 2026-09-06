# Kazuki Minemura CV

日本語のCV・ポートフォリオページ。既存のCV原本を保持し、職歴、プロジェクト、技術領域、学歴、代表論文を掲載しています。

公開ページ: https://kazukiminemura.github.io/cv/

`master`へのサイト更新はGitHub ActionsからGitHub Pagesへ自動配置されます。`GITHUB_PAGES=true`で静的出力し、`node scripts/prepare-pages.mjs`で配信ファイルとリンクを検証します。通常のSites向けビルドは引き続き`npm run build`です。

## 編集

- `app/cv-data.ts`: 職歴、プロジェクト、技術領域
- `app/page.tsx`: ページ構成、プロフィール、学歴、論文、出典説明
- `app/globals.css`: 表示・レスポンシブ・印刷スタイル
- `public/KazukiMinemura_CV.pdf`: 元の英文CVのコピー

`npm install`、`npm run dev` で起動。`npm run build` で配信用にビルドします。Sitesへの配置先は `.openai/hosting.json` に記録しています。

## 内容と出典

確認日: 2026-09-06

- 職歴・学歴・定量実績: 親フォルダーの `KazukiMinemura_CV.docx`。本人作成資料に基づく記載であり、雇用先による独立した証明ではありません。「現在」は元資料の表現を保持。
- 公開プロジェクト: GitHub APIでリポジトリの公開状態と、sycl_101、vtune_101、asr_benchmark、forextester_backtestのREADMEを確認。
- ゴルフ解析: 過去の開発会話を参照し、ローカルの `golf_swing_tracking/backend/core/ball_flight.py` を今回読み直して、単眼動画の弾道が推定値であることを確認。現在のアプリの動作試験を実施したという意味ではありません。
- 画像処理のSYCL移行: 過去の開発会話と、今回読み直した `colorcopy/SYCL_MIGRATION.md` に基づく。CPUでの過去の検証を、GPUの実行成功へ拡大解釈していません。
- 開発姿勢: 過去のユーザー指示とAIとの協働記録をもとに編集した紹介文。
- LMNet: https://arxiv.org/abs/1805.04902
- H.264/AVC論文: https://doi.org/10.1109/TCSVT.2016.2589742 。既存CVは2016年表記ですが、正式巻号は2017年、27(11)、2309–2321。https://research.monash.edu/en/publications/a-novel-sketch-attack-for-h264avc-format-compliant-encrypted-vide で確認。

非公開プロジェクトのソースコード、個人の連絡先、会話原文は含めていません。最初のSites版は本人限定で配置しました。その後、所有者がGitHubリポジトリを公開に変更し、GitHub Pagesでの閲覧を求めたため、Pagesへの一般公開を追加しました。noindexを設定していますが、これはアクセス制限ではありません。
