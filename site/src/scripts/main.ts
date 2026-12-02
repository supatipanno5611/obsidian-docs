// 첫 페이지: 머리글 그림자, 달별 주제 표, CLAUDE.md 미리보기·복사.
import type { TimelineData } from "../lib/types";

(() => {
  const header = document.getElementById("top")!;
  const onScroll = () => header.classList.toggle("scrolled", scrollY > 8);
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const tl = document.getElementById("timeline");
  if (tl) {
    const { months, topics } = JSON.parse(tl.dataset.timeline ?? "{}") as TimelineData;
    tl.style.setProperty("--months", String(months.length));
    const add = (cls: string, text: string, col: number, row: number, span?: number) => {
      const el = document.createElement("div");
      el.className = cls;
      if (text) el.textContent = text;
      el.style.gridColumn = span ? `${col} / span ${span}` : String(col);
      el.style.gridRow = String(row);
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

  const toast = document.getElementById("toast")!;
  const msg = toast.dataset as { copiedTemplate: string; copied: string; loadFailed: string };
  let timer: ReturnType<typeof setTimeout> | undefined;
  const say = (text: string) => {
    toast.textContent = text;
    toast.classList.add("show");
    clearTimeout(timer);
    timer = setTimeout(() => toast.classList.remove("show"), 1800);
  };
  const copy = async (text: string, done: string) => {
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
    say(done);
  };

  const view = document.getElementById("template-view");
  const templateReady = fetch("CLAUDE.template.md")
    .then((r) => { if (!r.ok) throw new Error(String(r.status)); return r.text(); })
    .then((text) => { if (view) view.textContent = text; return text; })
    .catch(() => { if (view) view.textContent = view.dataset.error ?? ""; return null; });

  document.querySelectorAll<HTMLElement>("[data-copy-template]").forEach((btn) =>
    btn.addEventListener("click", async () => {
      const text = await templateReady;
      if (text) copy(text, msg.copiedTemplate);
      else say(msg.loadFailed);
    })
  );
  document.querySelectorAll<HTMLElement>("[data-copy-text]").forEach((btn) =>
    btn.addEventListener("click", () => copy(btn.dataset.copyText ?? "", msg.copied))
  );
})();
