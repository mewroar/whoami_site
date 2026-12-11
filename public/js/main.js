(() => {
  const games = window.MY_GAMES || [];
  const works = document.getElementById("works");

  const el = (tag, cls, text) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  };
  const link = (cls, href, text) => {
    const a = el("a", cls, text);
    a.href = href;
    a.target = "_blank";
    a.rel = "noopener";
    return a;
  };
  // YouTube のURL（watch?v= / youtu.be / shorts / embed）か動画IDから動画IDを取り出す
  const youtubeId = (s) => {
    if (!s) return null;
    const m = String(s).trim().match(/(?:youtu\.be\/|[?&]v=|\/(?:embed|shorts|live)\/)([\w-]{11})|^([\w-]{11})$/);
    return m ? m[1] || m[2] : null;
  };
  const padVisual = () => {
    const v = el("div", "feature__visual");
    v.setAttribute("aria-hidden", "true");
    const pad = el("div", "pad");
    pad.append(el("span", "pad__d"), el("span", "pad__a"), el("span", "pad__b"));
    v.append(pad);
    return v;
  };

  if (works) {
    if (games.length === 0) {
      const n = el("article", "next");
      n.append(el("p", "tag tag--magenta", "IN DEVELOPMENT"));
      const h = el("h3", "next__title", "最初のゲーム、準備中");
      const caret = el("span", "caret caret--inline");
      caret.setAttribute("aria-hidden", "true");
      h.append(caret);
      n.append(h, el("p", "muted", "公開したら X と note でお知らせします。"));
      works.append(n);
    } else {
      for (const g of games) {
        const card = el("article", "feature");
        if (g.image) {
          const v = el("div", "feature__visual feature__visual--image");
          const img = el("img");
          img.src = g.image;
          img.alt = g.title;
          img.loading = "lazy";
          v.append(img);
          card.append(v);
        } else {
          card.append(padVisual());
        }
        const body = el("div", "feature__body");
        const released = g.status === "released";
        body.append(el("p", released ? "tag" : "tag tag--magenta", released ? "NOW PLAYING" : "IN DEVELOPMENT"));
        const t = el("h3", "feature__title", g.title);
        if (g.genre) t.append(el("span", "feature__kana", g.genre));
        body.append(t);
        if (g.description) body.append(el("p", null, g.description));
        const acts = el("div", "feature__actions");
        if (g.play) acts.append(link("btn btn--primary", g.play, `${g.playLabel || "遊んでみる"} ↗`));
        if (g.note) acts.append(link("btn", g.note, "note の記事 ↗"));
        if (acts.childElementCount) body.append(acts);
        card.append(body);
        works.append(card);
      }
    }
  }

  // movies 欄
  const movies = (window.MY_MOVIES || []).filter((m) => youtubeId(m.youtube));
  const moviesSec = document.getElementById("movies");
  const moviesList = document.getElementById("movies-list");
  if (moviesSec && moviesList) {
    if (movies.length === 0) {
      moviesSec.hidden = true;
      document.querySelectorAll('a[href="#movies"]').forEach((a) => (a.hidden = true));
    } else {
      for (const m of movies) {
        const card = el("article", "movie");
        const frame = el("div", "movie__frame");
        const f = el("iframe");
        f.src = `https://www.youtube-nocookie.com/embed/${youtubeId(m.youtube)}`;
        f.title = m.title;
        f.loading = "lazy";
        f.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
        f.referrerPolicy = "strict-origin-when-cross-origin";
        f.allowFullscreen = true;
        frame.append(f);
        const cap = el("div", "movie__cap");
        cap.append(el("h3", "movie__title", m.title));
        if (m.game) cap.append(el("span", "movie__game", m.game));
        card.append(frame, cap);
        moviesList.append(card);
      }
    }
  }

  // タイピング演出
  const typed = document.getElementById("typed");
  const lines = ["access_denied_", "loading games...", games.length ? `${games.length} games found.` : "now building...", "ready_"];
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (typed) {
    if (reduce) {
      typed.textContent = lines[lines.length - 1];
    } else {
      let li = 0, ci = 0, del = false;
      const tick = () => {
        const s = lines[li];
        typed.textContent = s.slice(0, ci);
        if (!del && ci < s.length) { ci++; return setTimeout(tick, 70); }
        if (!del) {
          if (li === lines.length - 1) return; // 最後の行で止める
          del = true; return setTimeout(tick, 1100);
        }
        if (ci > 0) { ci--; return setTimeout(tick, 30); }
        del = false; li++; setTimeout(tick, 250);
      };
      setTimeout(tick, 500);
    }
  }

  const y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
})();
