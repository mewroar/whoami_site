# /whoami — ゲーム紹介サイト

Cloudflare Pages で公開する静的サイトです（ビルド不要の HTML / CSS / JS）。

```
index.html        トップページ
css/style.css     デザイン（配色は :root の変数で調整）
js/games.js       GitanGames の収録ゲーム一覧（ゲームを足すときはここに追記）
js/main.js        一覧の表示・タブ切り替え・タイピング演出
assets/           アイコン・ヘッダー・OGP画像・favicon
```

## ローカルで確認

```
python -m http.server 8788
```
→ http://localhost:8788/

## Cloudflare Pages の設定（GitHub 連携）

| 項目 | 値 |
|---|---|
| Framework preset | None |
| Build command | （空欄） |
| Build output directory | `/` |
