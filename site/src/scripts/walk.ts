// 설치 안내 페이지의 "눌러 보며 따라가는" 화면 모형 공통 동작.
// 안내 문구는 Walk.astro가 #walk 의 data-walk 에 넣어 둔다(문구 파일 → HTML).

interface WalkData {
  steps: string[];
  controls: { prev: string; next: string; restart: string; step_label: string };
}

export interface WalkOptions {
  /** 넓은 화면에서 모형을 그리는 캔버스 폭(px) */
  base: number;
  /** 좁은 화면(600px 미만)에서 쓰는 캔버스 폭(px) */
  compactBase: number;
  /** 캔버스 높이(px) */
  height: number;
  /** 단계가 바뀔 때 모형 안의 값을 바꾼다 */
  onStep: (step: number, app: HTMLElement) => void;
}

export const byId = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;

export function initWalk({ base: wide, compactBase, height, onStep }: WalkOptions) {
  const walk = byId("walk");
  const { steps, controls } = JSON.parse(walk.dataset.walk ?? "{}") as WalkData;
  const app = byId("app"), view = byId("walk-view"), dots = byId("walk-dots");
  const prev = byId<HTMLButtonElement>("walk-prev"), next = byId<HTMLButtonElement>("walk-next");
  let step = 0;

  steps.forEach((_, i) => {
    const b = document.createElement("button");
    b.setAttribute("aria-label", controls.step_label.replace("{n}", String(i + 1)));
    b.addEventListener("click", () => go(i));
    dots.append(b);
  });

  function go(i: number) {
    step = Math.max(0, Math.min(steps.length - 1, i));
    app.dataset.step = String(step);
    byId("walk-n").textContent = String(step + 1);
    byId("walk-text").innerHTML = steps[step];
    onStep(step, app);
    app.querySelectorAll<HTMLElement>("[data-hot]").forEach((el) => el.classList.toggle("hot", Number(el.dataset.hot) === step));
    [...dots.children].forEach((d, j) => j === step ? d.setAttribute("aria-current", "step") : d.removeAttribute("aria-current"));
    prev.disabled = step === 0;
    next.textContent = step === steps.length - 1 ? controls.restart : controls.next;
  }

  app.addEventListener("click", (e) => {
    const hot = (e.target as Element).closest(".hot");
    if (hot && step < steps.length - 1) go(step + 1);
  });
  view.addEventListener("click", (e) => { if (!(e.target as Element).closest(".hot")) view.animate([{ transform: "translateX(0)" }, { transform: "translateX(-4px)" }, { transform: "translateX(4px)" }, { transform: "translateX(0)" }], { duration: 220 }); });
  prev.addEventListener("click", () => go(step - 1));
  next.addEventListener("click", () => go(step === steps.length - 1 ? 0 : step + 1));

  const fit = () => {
    // 좁은 화면에서는 더 좁은 캔버스로 그려 글자가 덜 작아지게 한다
    const compact = view.clientWidth < 600;
    const base = compact ? compactBase : wide;
    app.classList.toggle("compact", compact);
    app.style.width = `${base}px`;
    const s = view.clientWidth / base;
    app.style.transform = `scale(${s})`;
    view.style.height = `${height * s}px`;
  };
  new ResizeObserver(fit).observe(view);
  fit();
  go(0);
}
