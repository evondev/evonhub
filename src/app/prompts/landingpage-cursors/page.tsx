import {
  CURSOR_PROMPT_PAGE_PATH,
  CURSOR_PROMPT_PREVIEW_IMAGE,
} from "@/modules/prompt/constants";
import { CursorPromptPage } from "@/modules/prompt/pages/cursor-prompt-page";
import type { Metadata } from "next";

const PAGE_TITLE = "Prompt: 12 agent cursor tự dựng trang chủ | Evondev";
const PAGE_DESCRIPTION =
  "Prompt miễn phí cho Claude Code, Cursor, Codex: thêm route /swarm vào web của bạn, nơi 12 con trỏ khoanh vùng, phác khung và dựng lại trang chủ trước mắt người xem.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: { canonical: CURSOR_PROMPT_PAGE_PATH },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: CURSOR_PROMPT_PAGE_PATH,
    images: [CURSOR_PROMPT_PREVIEW_IMAGE],
  },
};

export default function LandingpageCursorsPromptPage() {
  return <CursorPromptPage />;
}
