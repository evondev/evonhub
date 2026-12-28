import { cn } from "@/shared/utils";
import { calloutToneClasses, INK_BODY, INK_MUTED } from "../constants";
import { CalloutTone } from "../types";
import { EyebrowLabel } from "./eyebrow-label";

interface CalloutCardProps {
  tone: CalloutTone;
  label: string;
  children: React.ReactNode;
}

/** Thẻ chú thích nền nhạt, viền trái đậm cùng gam */
export function CalloutCard({ tone, label, children }: CalloutCardProps) {
  return (
    <div
      className={cn(
        "space-y-4 rounded-2xl border-l-4 px-7 py-7",
        calloutToneClasses[tone],
      )}
    >
      <EyebrowLabel className={INK_MUTED}>{label}</EyebrowLabel>
      <div className={cn("space-y-4 leading-relaxed", INK_BODY)}>
        {children}
      </div>
    </div>
  );
}
