import { cn } from "@/shared/utils";
import { Download } from "lucide-react";
import {
  CURSOR_PROMPT_FILE_NAME,
  CURSOR_PROMPT_PATH,
  INK_MUTED,
  PROMPT_SECTION_ID,
} from "../constants";
import { PromptCodeBlock } from "./prompt-code-block";
import { SectionIntro } from "./section-intro";

interface PromptSourceSectionProps {
  promptText: string;
}

/** Phần ba: nguyên văn prompt, nút copy và link tải file .md */
export function PromptSourceSection({ promptText }: PromptSourceSectionProps) {
  const promptLineCount = promptText.trimEnd().split("\n").length;

  return (
    <section id={PROMPT_SECTION_ID} className="scroll-mt-6 px-6 py-20">
      <div className="mx-auto max-w-3xl space-y-12">
        <SectionIntro
          eyebrow="Phần ba"
          title="Prompt đầy đủ"
          description="Dán nguyên văn, không cần dịch. Muốn con trỏ bay nhanh hay chậm hơn thì sửa các con số ở mục 6 trong prompt."
        />

        <div className="space-y-4">
          <PromptCodeBlock
            label={`${CURSOR_PROMPT_FILE_NAME} · ${promptLineCount} dòng`}
            code={promptText}
          />
          <a
            href={CURSOR_PROMPT_PATH}
            download
            className={cn(
              "inline-flex items-center gap-2 py-2 font-mono text-[11px] uppercase tracking-[0.14em] underline-offset-4 hover:underline",
              INK_MUTED,
            )}
          >
            <Download aria-hidden className="size-3.5" />
            Tải file .md
          </a>
        </div>
      </div>
    </section>
  );
}
