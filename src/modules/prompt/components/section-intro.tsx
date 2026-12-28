import { cn } from "@/shared/utils";
import {
  HAIRLINE,
  INK_BODY,
  INK_HEADING,
  INK_MUTED,
  SERIF_FONT,
} from "../constants";
import { EyebrowLabel } from "./eyebrow-label";

interface SectionIntroProps {
  eyebrow: string;
  title: string;
  description?: string;
}

/** Đầu mỗi section: nhãn nhỏ, tiêu đề serif nghiêng kẹp giữa hai gạch, mô tả */
export function SectionIntro({
  eyebrow,
  title,
  description,
}: SectionIntroProps) {
  return (
    <div className="space-y-5 text-center">
      <EyebrowLabel className={INK_MUTED}>{eyebrow}</EyebrowLabel>

      <div className="flex items-center justify-center gap-6">
        <span
          className={cn("hidden w-16 border-t sm:block", HAIRLINE)}
          aria-hidden
        />
        <h2
          className={cn("text-3xl italic md:text-4xl", SERIF_FONT, INK_HEADING)}
        >
          {title}
        </h2>
        <span
          className={cn("hidden w-16 border-t sm:block", HAIRLINE)}
          aria-hidden
        />
      </div>

      {description && (
        <p className={cn("mx-auto max-w-xl leading-relaxed", INK_BODY)}>
          {description}
        </p>
      )}
    </div>
  );
}
