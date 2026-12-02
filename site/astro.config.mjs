// @ts-check
import { defineConfig } from "astro/config";

export default defineConfig({
  // 이전 정적 사이트와 같은 파일 이름(index.html, obsidian.html, claude-code.html)으로 내보낸다.
  build: { format: "file" },
  server: { port: 4180 },
  // 개발 서버 화면 아래에 뜨는 Astro 도구 막대를 끈다(실제 사이트와 똑같이 보이도록).
  devToolbar: { enabled: false },
});
