// 클로드 코드 설치 페이지: Code 탭 → 새 환경 모형의 단계별 상태
import { byId, initWalk } from "./walk";

initWalk({
  // 좁은 화면에서는 사이드바를 빼고 더 좁은 캔버스로 그린다
  base: 900,
  compactBase: 520,
  height: 540,
  onStep(step, app) {
    app.querySelector(".t-chat")!.classList.toggle("on", step === 0);
    app.querySelector(".t-code")!.classList.toggle("on", step > 0);
    app.querySelector(".code-title")!.textContent = step > 0 ? "새 세션" : "";
    byId("f-name").classList.toggle("filled", step >= 4);
    byId("f-name-t").textContent = step >= 4 ? "옵시디언 12월" : "내 앱";
    byId("f-folder").classList.toggle("filled", step >= 5);
    byId("f-folder").textContent = step >= 5 ? "📁  문서 › 2026-12" : "세션을 시작할 폴더를 선택하세요.";
    byId("f-go").classList.toggle("ready", step >= 5);
  },
});
