(() => {
  const header = document.getElementById("top");
  const onScroll = () => header.classList.toggle("scrolled", scrollY > 8);
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const tl = document.getElementById("timeline");
  if (tl) {
    const months = ["2026-07", "2026-08", "2026-09", "2026-10", "2026-11", "2026-12"];
    const topics = [
      { name: "투자", in: [1, 1, 1, 1, 1, 1], home: true },
      { name: "AI", in: [0, 0, 1, 1, 1, 1], home: true },
      { name: "영어", in: [1, 0, 0, 1, 0, 1] },
      { name: "러닝", in: [1, 1, 0, 0, 0, 0] },
      { name: "요리", in: [0, 0, 1, 0, 0, 0] },
      { name: "심리학", in: [0, 0, 0, 0, 1, 0] }
    ];
    tl.style.setProperty("--months", months.length);
    const add = (cls, text, col, row, span) => {
      const el = document.createElement("div");
      el.className = cls;
      if (text) el.textContent = text;
      el.style.gridColumn = span ? `${col} / span ${span}` : col;
      el.style.gridRow = row;
      tl.appendChild(el);
    };
    add("", "", 1, 1);
    months.forEach((m, i) => add("m" + (i === months.length - 1 ? " now" : ""), m.slice(2).replace("-", "."), i + 2, 1));
    topics.forEach((t, r) => {
      const row = r + 2;
      add("t" + (t.home ? " home" : ""), t.name, 1, row);
      for (let i = 0; i < t.in.length; ) {
        if (!t.in[i]) { i++; continue; }
        let j = i;
        while (j < t.in.length && t.in[j]) j++;
        add("b" + (t.home ? " home" : ""), "", i + 2, row, j - i);
        i = j;
      }
    });
  }

  const toast = document.getElementById("toast");
  let timer;
  const say = (msg) => {
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(timer);
    timer = setTimeout(() => toast.classList.remove("show"), 1800);
  };
  const copy = async (text, msg) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    say(msg);
  };

  const view = document.getElementById("template-view");
  const templateReady = fetch("CLAUDE.template.md")
    .then((r) => { if (!r.ok) throw new Error(r.status); return r.text(); })
    .then((text) => { if (view) view.textContent = text; return text; })
    .catch(() => { if (view) view.textContent = "파일을 불러오지 못했어요. 새로고침해 보세요."; return null; });

  document.querySelectorAll("[data-copy-template]").forEach((btn) =>
    btn.addEventListener("click", async () => {
      const text = await templateReady;
      if (text) copy(text, "CLAUDE.md를 복사했어요");
      else say("파일을 불러오지 못했어요");
    })
  );
  document.querySelectorAll("[data-copy-text]").forEach((btn) =>
    btn.addEventListener("click", () => copy(btn.dataset.copyText, "복사했어요"))
  );
})();
