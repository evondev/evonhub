export type CalloutTone = "green" | "yellow" | "pink" | "plain";

/** Bốn trạng thái một khối đi qua khi được dựng, đúng tên trong prompt */
export type BuildStateName = "empty" | "mark" | "rough" | "done";

export interface BuildStateCardItem {
  state: BuildStateName;
  title: string;
  description: string;
}

export interface UsageStepItem {
  title: string;
  description: string;
}

/** Ba màu con trỏ, giống ba màu thương hiệu prompt chia cho 12 agent */
export type AgentCursorColor = "orange" | "violet" | "ink";

export interface AgentCursorColorClasses {
  arrow: string;
  tag: string;
}
