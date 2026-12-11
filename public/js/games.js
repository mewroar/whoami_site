// 自分のゲームの一覧。上から順に表示されます。
// 1本もないときは「準備中」の枠が出ます。
//
// 追加するときは、下の例をコピーして [] の中に入れてください。
// {
//   title: "ゲームの名前",
//   status: "dev",              // "dev"=開発中 / "released"=公開中
//   genre: "パズル",
//   description: "どんなゲームかを1〜2文で。",
//   image: "/assets/games/xxx.png",  // なくてもOK（ないとコントローラーの絵）
//   play: "https://...",             // 遊べるURL（なくてもOK）
//   playLabel: "itch.io で入手",     // ボタンの文字（なくてもOK。ないと「遊んでみる」）
//   note: "https://note.com/...",    // 関連する note 記事（なくてもOK）
// },
window.MY_GAMES = [
  {
    title: "Sakatejima",
    status: "released",
    genre: "1-bit アクションRPG / Arduboy",
    description: "黒い霧に覆われた小さな島を解放する、Arduboy 用の 1-bit アクションRPG。",
    image: "/assets/games/sakatejima.png",
    play: "https://whoami-imaohw.itch.io/sakatejima",
    playLabel: "itch.io で入手",
  },
];

// 動画の一覧（movies 欄）。上から順に表示されます。1本もないと movies 欄ごと隠れます。
// {
//   title: "動画のタイトル",
//   youtube: "https://youtu.be/...",  // YouTube のURL
//   game: "Sakatejima",               // 関連するゲーム名（なくてもOK）
// },
window.MY_MOVIES = [
  {
    title: "Sakatejima トレーラー",
    youtube: "https://youtu.be/NnwIbyLI0lU",
    game: "Sakatejima",
  },
];
