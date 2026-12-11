# /whoami — ゲーム紹介サイト

Cloudflare Workers で公開する静的サイトです（ビルド不要の HTML / CSS / JS）。

```
public/                 公開されるファイル一式
  index.html            トップページ
  css/style.css         デザイン（配色は :root の変数で調整）
  js/games.js           自分のゲームの一覧（ゲームを足すときはここに追記）
  js/main.js            一覧の表示・タブ切り替え・タイピング演出
  assets/               アイコン・ヘッダー・OGP画像・favicon
wrangler.jsonc          Cloudflare Workers の設定（Worker名: whoami）
```

## ローカルで確認

```
python -m http.server 8788 -d public
```
→ http://localhost:8788/

## 公開

https://whoami.mewroar32.workers.dev/

Cloudflare Workers（静的アセット）。このフォルダで次を実行すると公開されます（Node.js が必要）。

```
npx wrangler deploy
```
