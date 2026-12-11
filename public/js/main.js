(() => {
  const cats = window.GITAN_CATEGORIES || [];
  const base = window.GITAN_BASE || "";
  const total = cats.reduce((n, c) => n + c.games.length, 0);

  // 収録本数
  const totalEl = document.getElementById("game-total");
  if (totalEl) totalEl.textContent = total;

  // ジャンルタブ + 一覧
  const tabs = document.getElementById("tabs");
  const grid = document.getElementById("game-grid");

  const render = (id) => {
    const list = id === "all" ? cats : cats.filter((c) => c.id === id);
    grid.innerHTML = "";
    for (const c of list) {
      for (const g of c.games) {
        const li = document.createElement("li");
        const a = document.createElement("a");
        a.className = "game";
        a.dataset.cat = c.id;
        a.href = base + encodeURIComponent(g.slug);
        a.target = "_blank";
        a.rel = "noopener";
        a.innerHTML = `<span class="game__cat"></span><span class="game__title"></span>`;
        a.querySelector(".game__cat").textContent = c.name;
        a.querySelector(".game__title").textContent = g.title;
        li.appendChild(a);
        grid.appendChild(li);
      }
    }
  };

  const options = [{ id: "all", name: "すべて", count: total }].concat(
    cats.map((c) => ({ id: c.id, name: c.name, count: c.games.length }))
  );
  options.forEach((o, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "tab";
    b.role = "tab";
    b.dataset.id = o.id;
    b.setAttribute("aria-selected", i === 0 ? "true" : "false");
    b.innerHTML = `<span></span><small></small>`;
    b.firstChild.textContent = o.name;
    b.lastChild.textContent = o.count;
    b.addEventListener("click", () => {
      tabs.querySelectorAll(".tab").forEach((t) => t.setAttribute("aria-selected", t === b ? "true" : "false"));
      render(o.id);
    });
    tabs.appendChild(b);
  });
  render("all");

  // タイピング演出
  const typed = document.getElementById("typed");
  const lines = ["access_denied_", "loading games...", `${total} games found.`, "ready_"];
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
