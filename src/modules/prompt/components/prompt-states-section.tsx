import { cn } from "@/shared/utils";
import { Check } from "lucide-react";
import {
  ACCENT_TEXT,
  buildStateCards,
  effectDetails,
  HAIRLINE,
  INK_BODY,
  INK_HEADING,
  SERIF_FONT,
} from "../constants";
import { BuildStateCard } from "./build-state-card";
import { SectionIntro } from "./section-intro";

/** Phần một: bốn trạng thái của một khối và các chi tiết làm hiệu ứng trông thật */
export function PromptStatesSection() {
  return (
    <section className="px-6 py-20">
      <div className="mx-auto max-w-3xl space-y-12">
        <SectionIntro
          eyebrow="Phần một"
          title="Mỗi khối đi qua bốn bước"
          description="Agent bọc từng tiêu đề, đoạn văn, thẻ, ảnh của trang chủ thành một khối. Mỗi khối được một con trỏ nhận việc và đi qua bốn trạng thái."
        />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {buildStateCards.map((buildStateCard, index) => (
            <BuildStateCard
              key={buildStateCard.state}
              item={buildStateCard}
              stepNumber={index + 1}
            />
          ))}
        </div>

        <div
          className={cn("space-y-5 rounded-2xl border bg-white p-7", HAIRLINE)}
        >
          <h3 className={cn("text-xl", SERIF_FONT, INK_HEADING)}>
            Và mấy chi tiết làm nó trông như người thật đang làm
          </h3>
          <ul className="space-y-3">
            {effectDetails.map((effectDetail) => (
              <li key={effectDetail} className="flex items-start gap-3">
                <Check
                  aria-hidden
                  size={16}
                  strokeWidth={2.5}
                  className={cn("mt-1 shrink-0", ACCENT_TEXT)}
                />
                <span className={cn("text-[15px] leading-relaxed", INK_BODY)}>
                  {effectDetail}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
