# DQM4 相棒と冒険スタイル診断

『ドラゴンクエストモンスターズ４ 枯れ木の国のビアンカ・フローラ』の非公式ファンツールです。7問の回答から、主人公ごとの初期相棒候補と、好きな戦法・序盤の遊び方を提案します。回答は表示中のページ内に保持され、「もう一度診断」または再読み込みで消去されます。

## Macで起動

ターミナルでこのフォルダを開き、Python 3 でローカルサーバーを起動します。

```sh
cd ~/Documents/DQM4
python3 -m http.server 8000 --bind 127.0.0.1 --directory public
```

ブラウザで [診断を開く](http://127.0.0.1:8000/) を選びます。停止するにはターミナルで Control+C を押します。

## 編集箇所

| ファイル | 内容 |
| --- | --- |
| `public/quiz.mjs` | 質問、選択肢、配点、スタイル・戦法の文章、モンスター候補、出典 |
| `public/score.mjs` | 固定スコア、主人公別の絞り込み、同点時の順序 |
| `public/app.mjs` | 画面遷移、結果の組み立て、PNG作成・共有 |
| `public/index.html`、`public/style.css` | 見出し、説明文、レイアウト |

診断では各回答の点を合算し、候補ごとの個別点を2倍したうえで関連するスタイル・戦法の点を加えます。同点はデータの掲載順で解決します。主人公が未決定なら、両編の第一候補を相性順に表示します。候補と冒頭の回答例は体験版時期の掲載情報を照合し、製品版の実機確認状況を結果画面に記載しています。初期スキルは同梱の作業資料 `DQM4_trial_monsters_recipes_traits_skills.xlsx` とその参照元の体験版データを照合しました。

## GitHubへ保存

GitHubで空のリポジトリを作り、このフォルダで次を実行します。URLは作成したリポジトリのものに置き換えてください。

```sh
git init -b main
git add public vercel.json README.md .gitignore
git commit -m "Add DQM4 partner quiz"
git remote add origin https://github.com/OWNER/REPOSITORY.git
git push -u origin main
```

## Vercelで公開

1. Vercelにログインし、「Add New…」→「Project」でGitHubのリポジトリをインポートします。
2. Framework Preset は **Other**、Root Directory はリポジトリのルートを使います。ビルドコマンドは空欄で、公開ディレクトリは **public** です。`vercel.json` でも出力先を指定しています。
3. 「Deploy」を選ぶと、成功後にプロジェクトの公開URLが表示されます。連携後は本番ブランチへのpushで再デプロイされます。

- [Vercelの静的サイト設定](https://vercel.com/docs/builds/configure-a-build)
- [VercelのGitHub連携](https://vercel.com/docs/git/vercel-for-github)
