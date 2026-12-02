import { parse } from "yaml";

/**
 * 문구 파일(src/copy/*.yaml)을 읽는다.
 * 페이지에서 `import raw from "../copy/index.yaml?raw"`로 가져와 넘기면,
 * 개발 서버에서 YAML을 고칠 때 바로 다시 그려진다.
 */
export function loadCopy<T>(raw: string): T {
  return parse(raw) as T;
}

const escapeHtml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// `코드` | **굵게** | [글자](주소) | 줄바꿈
const TOKEN = /`([^`]+)`|\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)\s]+)\)|\n/g;

/**
 * 문구 안의 간단한 표기를 HTML로 바꾼다. 그 밖의 글자는 모두 그대로(이스케이프해서) 보여 준다.
 *   **굵게**        → <strong>
 *   `코드`          → <code>
 *   [글자](주소)    → <a>. http(s)로 시작하면 새 탭에서 열린다.
 *   줄바꿈          → <br>
 */
export function md(text: string | undefined | null): string {
  if (text == null) return "";
  const src = String(text).trim();
  let out = "";
  let last = 0;
  for (const m of src.matchAll(TOKEN)) {
    out += escapeHtml(src.slice(last, m.index));
    last = m.index + m[0].length;
    const [, code, bold, linkText, href] = m;
    if (code !== undefined) out += `<code>${escapeHtml(code)}</code>`;
    else if (bold !== undefined) out += `<strong>${md(bold)}</strong>`;
    else if (linkText !== undefined && href !== undefined) {
      const external = /^https?:\/\//.test(href);
      out += `<a href="${escapeHtml(href)}"${external ? ' target="_blank" rel="noopener"' : ""}>${md(linkText)}</a>`;
    } else out += "<br>";
  }
  return out + escapeHtml(src.slice(last));
}
