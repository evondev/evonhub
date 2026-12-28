import { cn } from "@/shared/utils";
import {
  ACCENT_TEXT,
  HAIRLINE,
  INK_BODY,
  INK_HEADING,
  SERIF_FONT,
} from "../constants";
import { BuildStateCardItem } from "../types";
import { BuildStatePreview } from "./build-state-preview";

interface BuildStateCardProps {
  item: BuildStateCardItem;
  stepNumber: number;
}

/** Thẻ một trạng thái: hình minh hoạ, tên trạng thái trong code, giải thích */
export function BuildStateCard({ item, stepNumber }: BuildStateCardProps) {
  return (
    <article
      className={cn("space-y-4 rounded-2xl border bg-white p-6", HAIRLINE)}
    >
      <BuildStatePreview state={item.state} />

      <div className="space-y-2">
        <p
          className={cn(
            "font-mono text-[11px] uppercase tracking-[0.18em]",
            ACCENT_TEXT,
          )}
        >
          {stepNumber} · {item.state}
        </p>
        <h3 className={cn("text-xl", SERIF_FONT, INK_HEADING)}>{item.title}</h3>
        <p className={cn("text-[15px] leading-relaxed", INK_BODY)}>
          {item.description}
        </p>
      </div>
    </article>
  );
}
