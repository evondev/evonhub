import { cn } from "@/shared/utils";
import {
  ACCENT_BACKGROUND,
  INK_BODY,
  INK_HEADING,
  usageSteps,
} from "../constants";
import { CalloutCard } from "./callout-card";
import { SectionIntro } from "./section-intro";

/** Phần hai: bốn bước dùng prompt và những điều cần biết trước */
export function PromptUsageSection() {
  return (
    <section className="px-6 py-20">
      <div className="mx-auto max-w-3xl space-y-12">
        <SectionIntro eyebrow="Phần hai" title="Dùng trong bốn bước" />

        <ol className="space-y-7">
          {usageSteps.map((usageStep, index) => (
            <li key={usageStep.title} className="flex items-start gap-4">
              <span
                className={cn(
                  "mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full font-mono text-xs font-semibold text-white",
                  ACCENT_BACKGROUND,
                )}
              >
                {index + 1}
              </span>
              <div className="space-y-1.5">
                <p className={cn("font-semibold", INK_HEADING)}>
                  {usageStep.title}
                </p>
                <p className={cn("leading-relaxed", INK_BODY)}>
                  {usageStep.description}
                </p>
              </div>
            </li>
          ))}
        </ol>

        <CalloutCard tone="yellow" label="Nói cho minh bạch">
          <p>
            Prompt viết sẵn cho <b className={INK_HEADING}>Next.js</b> và có chỉ
            dẫn cho Vue/Nuxt, Svelte, Astro, HTML tĩnh. Stack khác agent vẫn làm
            được, nhưng có thể phải sửa thêm vài lượt.
          </p>
          <p>
            Trang chủ càng dài càng tốn lượt: một trang đầy đủ ra khoảng 80 đến
            120 khối. Agent cũng cần mở được trình duyệt để tự kiểm tra kết quả.
          </p>
          <p>Agent không tự commit. Bạn xem lại rồi tự quyết.</p>
        </CalloutCard>
      </div>
    </section>
  );
}
