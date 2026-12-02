(() => {
  const stage = document.getElementById("stage");
  const svg = document.getElementById("graph");
  if (!stage || !svg) return;
  const log = document.getElementById("chat-log");
  const typed = document.getElementById("chat-typed");
  const folder = document.getElementById("chat-folder");
  const monthLabel = document.getElementById("graph-month");
  const NS = "http://www.w3.org/2000/svg";
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Waits only count while the stage is on screen and the tab is visible.
  let visible = true;
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(stage);
  const wait = (ms) => new Promise((res) => {
    if (reduce || ms <= 0) return res();
    let left = ms, last = performance.now();
    const tick = (now) => {
      const d = Math.min(now - last, 100);
      last = now;
      if (visible && !document.hidden) left -= d;
      left <= 0 ? res() : requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });

  const el = (tag, attrs, parent) => {
    const n = document.createElementNS(NS, tag);
    for (const k in attrs) n.setAttribute(k, attrs[k]);
    parent.appendChild(n);
    return n;
  };
  const anim = (node, kf, o) => node.animate(kf, {
    duration: reduce ? 0 : o.duration,
    delay: reduce ? 0 : o.delay || 0,
    easing: o.easing || "ease",
    iterations: reduce ? 1 : o.iterations || 1,
    fill: "both"
  });

  const pos = {};
  const layer = () => {
    const g = el("g", { class: "month" }, svg);
    g.edges = el("g", {}, g);
    g.nodes = el("g", {}, g);
    return g;
  };
  const addNode = (g, id, x, y, label, hub) => {
    pos[id] = [x, y];
    const c = el("circle", { class: "node" + (hub ? " hub" : ""), cx: x, cy: y, r: hub ? 9 : 5 }, g.nodes);
    c.style.transformBox = "fill-box";
    c.style.transformOrigin = "center";
    anim(c, [{ transform: "scale(0)" }, { transform: "scale(1)" }], { duration: 520, easing: "cubic-bezier(.34,1.56,.64,1)" });
    const t = el("text", { class: "label" + (hub ? " hub" : ""), x, y: y + (hub ? 30 : 22), "text-anchor": "middle" }, g.nodes);
    t.textContent = label;
    anim(t, [{ opacity: 0 }, { opacity: 1 }], { duration: 400, delay: 180 });
  };
  const addEdge = (g, a, b) => {
    const [x1, y1] = pos[a], [x2, y2] = pos[b];
    const len = Math.hypot(x2 - x1, y2 - y1);
    const l = el("line", { class: "edge", x1, y1, x2, y2 }, g.edges);
    l.style.strokeDasharray = len;
    anim(l, [{ strokeDashoffset: len }, { strokeDashoffset: 0 }], { duration: 600, easing: "ease-in-out" });
  };
  const ring = (g, x, y) => {
    const r = el("circle", { class: "ring", cx: x, cy: y, r: 9, "vector-effect": "non-scaling-stroke" }, g.nodes);
    r.style.transformBox = "fill-box";
    r.style.transformOrigin = "center";
    if (reduce) { r.style.opacity = 0; return; }
    anim(r, [{ transform: "scale(1)", opacity: 0.9 }, { transform: "scale(3.2)", opacity: 0 }], { duration: 1200, easing: "ease-out", iterations: 2 });
  };

  const bubble = (cls, text) => {
    const m = document.createElement("div");
    m.className = "msg " + cls;
    m.textContent = text;
    log.appendChild(m);
    while (log.children.length > 6) log.firstElementChild.remove();
    return m;
  };
  const say = async (text) => {
    typed.textContent = "";
    if (!reduce) {
      for (const ch of text) {
        typed.textContent += ch;
        await wait(34 + Math.random() * 30);
      }
      await wait(380);
    }
    typed.textContent = "";
    bubble("user", text);
    await wait(450);
  };
  const think = () => bubble("ai thinking", "정리 중…");
  const reply = (m, text) => { m.className = "msg ai"; m.textContent = text; };

  const fade = async (...nodes) => {
    nodes.forEach((n) => n.classList.add("fade-out"));
    await wait(550);
  };
  const unfade = (...nodes) => nodes.forEach((n) => n.classList.remove("fade-out"));

  // One window, two views: switch between the chat and the graph.
  const show = async (view) => {
    if (stage.dataset.view === view) return;
    stage.dataset.view = view;
    await wait(450);
  };

  async function run() {
    svg.textContent = "";
    log.textContent = "";
    typed.textContent = "";
    folder.textContent = "~/2026-11";
    monthLabel.textContent = "보관소 2026-11";
    stage.dataset.view = "chat";
    unfade(svg, log);

    // 2026-11
    const m1 = layer();
    await wait(800);

    await say("72의 법칙 배웠어. 72를 수익률로 나누면 돈이 두 배 되는 햇수래.");
    let t = think();
    await wait(700);
    await show("graph");
    addNode(m1, "inv", 190, 190, "투자", true);
    await wait(350);
    addNode(m1, "r72", 90, 105, "72의 법칙");
    addEdge(m1, "inv", "r72");
    await wait(450);
    addNode(m1, "time", 110, 295, "복리는 기간이 세다");
    addEdge(m1, "inv", "time");
    addEdge(m1, "r72", "time");
    await wait(1100);
    await show("chat");
    reply(t, "노트 2개를 만들고 투자 허브에 묶었어요.");
    await wait(1400);

    await say("에이전트는 도구 호출을 반복문으로 돌리는 구조래.");
    t = think();
    await wait(700);
    await show("graph");
    addNode(m1, "ai", 420, 170, "AI", true);
    await wait(350);
    addNode(m1, "tool", 525, 95, "도구 호출");
    addEdge(m1, "ai", "tool");
    await wait(450);
    addNode(m1, "loop", 520, 280, "에이전트 반복문");
    addEdge(m1, "ai", "loop");
    addEdge(m1, "tool", "loop");
    await wait(1100);
    await show("chat");
    reply(t, "새 주제라 AI 허브를 만들었어요.");
    await wait(1400);

    await say("수수료 1%가 30년이면 수익의 4분의 1을 먹는대.");
    t = think();
    await wait(700);
    await show("graph");
    addNode(m1, "fee", 300, 300, "수수료 1%의 무게");
    addEdge(m1, "inv", "fee");
    await wait(1100);
    await show("chat");
    reply(t, "투자 허브에 한 줄 더했어요.");
    await wait(1800);

    // month change: archive 2026-11 (graph view)
    await show("graph");
    await wait(500);
    monthLabel.textContent = "보관소 2026-12";
    m1.querySelectorAll("text").forEach((n) => anim(n, [{ opacity: 1 }, { opacity: 0 }], { duration: 400 }));
    m1.style.transformBox = "view-box";
    m1.style.transformOrigin = "0 0";
    anim(m1, [{ transform: "translate(0px,0px) scale(1)" }, { transform: "translate(24px,300px) scale(0.2)" }], { duration: 900, delay: 200, easing: "cubic-bezier(.65,0,.35,1)" });
    await wait(900);
    const frame = el("rect", { class: "frame", x: 24, y: 300, width: 120, height: 80, rx: 6 }, svg);
    frame.style.strokeDasharray = 400;
    anim(frame, [{ strokeDashoffset: 400 }, { strokeDashoffset: 0 }], { duration: 700, easing: "ease-in-out" });
    const fl = el("text", { class: "frame-label", x: 24, y: 292 }, svg);
    fl.textContent = "2026-11 보관";
    anim(fl, [{ opacity: 0 }, { opacity: 1 }], { duration: 400, delay: 300 });
    await wait(1200);

    // 2026-12: new folder, empty chat
    const m2 = layer();
    log.textContent = "";
    folder.textContent = "~/2026-12";
    await show("chat");
    await wait(500);
    await say("이번 달엔 ETF 공부를 시작했어. 여러 종목을 한 바구니에 담은 상품이래.");
    t = think();
    await wait(700);
    await show("graph");
    addNode(m2, "inv2", 330, 180, "투자", true);
    ring(m2, 330, 180);
    await wait(450);
    addNode(m2, "etf", 470, 110, "ETF는 바구니다");
    addEdge(m2, "inv2", "etf");
    const link = el("line", { class: "edge", x1: 62, y1: 338, x2: 330, y2: 180, "stroke-dasharray": "3 5" }, m2.edges);
    anim(link, [{ opacity: 0 }, { opacity: 1 }], { duration: 700, delay: 200 });
    await wait(1600);
    await show("chat");
    reply(t, "지난달에도 나온 주제예요. 투자가 본진이네요.");
    await wait(1800);
    await show("graph");
    await wait(300);
    const note = el("text", { class: "note-text", x: 330, y: 250, "text-anchor": "middle" }, m2.nodes);
    note.textContent = "두 달 연속";
    anim(note, [{ opacity: 0, transform: "translateY(6px)" }, { opacity: 1, transform: "translateY(0px)" }], { duration: 500 });

    if (reduce) return;
    await wait(4000);
    await fade(svg, log);
    run();
  }

  run();
})();
