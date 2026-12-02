// 문구 파일(src/copy/*.yaml)의 모양. 문구를 고칠 때는 이 파일을 건드릴 필요가 없다.

export interface SiteCopy {
  brand: string;
  install_nav: { label: string; obsidian: string; claude_code: string };
  footer: { home_link: string };
  walk_controls: { prev: string; next: string; restart: string; step_label: string };
}

interface Meta {
  title: string;
  description: string;
}

export interface HeroScript {
  thinking: string;
  vault: string;
  archived: string;
  first_month: { say: string; reply: string }[];
  second_month: { say: string; reply: string; badge: string };
  nodes: Record<
    "investing" | "rule72" | "compounding" | "ai" | "tool_call" | "agent_loop" | "fee" | "etf",
    string
  >;
}

export interface TimelineData {
  months: string[];
  topics: { name: string; in: number[]; home?: boolean }[];
}

export interface ToastCopy {
  copied_template: string;
  copied: string;
  load_failed: string;
}

export interface IndexCopy {
  meta: Meta & { og_title: string; og_description: string };
  nav: { label: string; problem: string; setup: string; monthly: string; claude_md: string };
  footer: { obsidian: string; claude_code: string };
  hero: {
    title: string;
    lead: string;
    copy_button: string;
    setup_button: string;
    install_note: string;
    stage: HeroScript & { label: string; tab_chat: string; tab_graph: string };
  };
  problem: {
    title: string;
    lead: string;
    scenes: { say: string; text: string }[];
    quote: string;
    quote_by: string;
  };
  setup: {
    title: string;
    lead: string;
    step1: { title: string; text: string };
    step2: { title: string; text: string; download_button: string; copy_button: string };
    step3: { title: string; text: string; command: string; copy_button: string };
  };
  monthly: {
    title: string;
    lead: string;
    timeline: TimelineData & {
      label: string;
      legend_home: string;
      legend_other: string;
      legend_note: string;
    };
    benefits: { title: string; text: string }[];
    howto: string;
  };
  claude_md: {
    title: string;
    lead: string;
    file_name: string;
    copy_button: string;
    download_button: string;
    loading: string;
    load_error: string;
  };
  faq: { title: string; items: { q: string; a: string }[] };
  toast: ToastCopy;
}

interface GuideStep {
  title: string;
  text: string;
}

export interface ObsidianCopy {
  meta: Meta;
  back_link: string;
  title: string;
  lead: string;
  step1: GuideStep & { button: string; url: string };
  step2: GuideStep;
  walk: string[];
  next_month: { title: string; text: string };
  note: string;
}

export interface ClaudeCodeCopy {
  meta: Meta;
  back_link: string;
  title: string;
  lead: string;
  plan_note: string;
  step1: GuideStep & { button: string; url: string };
  step2: GuideStep;
  walk: string[];
  note: string;
  terminal_note: string;
}
