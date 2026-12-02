// 옵시디언 설치 페이지: 보관함 만들기 모형의 단계별 상태
import { byId, initWalk } from "./walk";

initWalk({
  base: 760,
  compactBase: 480,
  height: 560,
  onStep(step) {
    byId("f-name").classList.toggle("filled", step >= 2);
    byId("f-name-t").textContent = step >= 2 ? "2026-12" : "보관함 이름";
    byId("f-path").textContent = step >= 3 ? "문서 › 2026-12 에 만들어집니다" : "";
    byId("f-go").classList.toggle("ready", step >= 3);
  },
});
