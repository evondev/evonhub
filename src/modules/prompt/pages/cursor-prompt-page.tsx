import { cn } from "@/shared/utils";
import {
  PromptHero,
  PromptSourceSection,
  PromptStatesSection,
  PromptUsageSection,
} from "../components";
import {
  CURSOR_PROMPT_FILE_NAME,
  HAIRLINE,
  INK_MUTED,
  PAGE_BACKGROUND,
} from "../constants";
import { frauncesFont } from "../constants/prompt-font.constants";
import { readPromptFile } from "../utils/read-prompt-file";

/**
 * Trang chia sẻ prompt "12 agent cursor dựng trang chủ": giới thiệu hiệu ứng,
 * cách dùng, rồi nguyên văn prompt kèm nút copy. Không header, không nav: một
 * đường đọc xuống tới prompt.
 */
export async function CursorPromptPage() {
  const promptText = await readPromptFile(CURSOR_PROMPT_FILE_NAME);

  return (
    <div
      data-resource-page
      className={cn(
        "flex min-h-screen flex-col",
        PAGE_BACKGROUND,
        frauncesFont.variable,
      )}
    >
      <main className="flex-1">
        <PromptHero />
        <PromptStatesSection />
        <PromptUsageSection />
        <PromptSourceSection promptText={promptText} />
      </main>

      <footer
        className={cn(
          "border-t px-6 py-10 text-center text-xs leading-relaxed",
          HAIRLINE,
          INK_MUTED,
        )}
      >
        Prompt của Evondev, chia sẻ miễn phí cho cộng đồng.
      </footer>
    </div>
  );
}
