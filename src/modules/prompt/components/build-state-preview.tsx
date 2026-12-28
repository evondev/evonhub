import { cn } from "@/shared/utils";
import {
  CORNER_HANDLE_POSITIONS,
  HAIRLINE,
  INK_BODY,
  INK_HEADING,
  PAGE_BACKGROUND,
} from "../constants";
import { BuildStateName } from "../types";
import { AgentCursor } from "./agent-cursor";

interface BuildStatePreviewProps {
  state: BuildStateName;
}

/**
 * Hình tĩnh vẽ lại một khối ở một trạng thái, bằng đúng màu và chi tiết prompt
 * quy định (marquee nét đứt xanh, bốn tay nắm, khung xương, viền loé).
 */
export function BuildStatePreview({ state }: BuildStatePreviewProps) {
  return (
    <div
      className={cn(
        "relative h-36 overflow-hidden rounded-xl border",
        PAGE_BACKGROUND,
        HAIRLINE,
      )}
      aria-hidden
    >
      <div className="absolute inset-x-6 top-11 h-16">
        {state === "empty" && (
          <div className="size-full rounded-lg border border-dashed border-[#D8CCBE]" />
        )}

        {state === "mark" && (
          <>
            <div className="absolute left-0 top-0 h-full w-[68%] border border-dashed border-[#2563eb] bg-[#2563eb]/5" />
            <span className="absolute left-[68%] top-full mt-1 -translate-x-full rounded bg-[#2563eb] px-1.5 py-0.5 font-mono text-[10px] text-white">
              212 × 64
            </span>
            <AgentCursor
              name="grid"
              color="orange"
              className="left-[68%] top-[85%] -translate-x-[2px]"
            />
          </>
        )}

        {state === "rough" && (
          <>
            <span className="absolute -top-7 left-0 max-w-full truncate rounded-md bg-[#1A1815] px-2 py-1 font-mono text-[10px] text-white">
              {'<h2 className="font-display text-3xl">Khóa học</h2>'}
            </span>
            <div className="relative size-full border border-[#2563eb]">
              {CORNER_HANDLE_POSITIONS.map((handlePosition) => (
                <span
                  key={handlePosition}
                  className={cn(
                    "absolute size-[7px] border border-[#2563eb] bg-white",
                    handlePosition,
                  )}
                />
              ))}
              <div className="space-y-2 p-3">
                <div className="h-2.5 w-[85%] rounded bg-[#E7E0D6]" />
                <div className="h-2.5 w-[65%] rounded bg-[#E7E0D6]" />
                <div className="h-2.5 w-[40%] rounded bg-[#E7E0D6]" />
              </div>
            </div>
            <AgentCursor
              name="hook"
              color="violet"
              className="left-[58%] top-[55%]"
            />
          </>
        )}

        {state === "done" && (
          <div className="size-full space-y-1.5 rounded-lg bg-white px-3 py-2.5 shadow-[0_0_0_3px_rgba(37,99,235,0.2)]">
            <p
              className={cn(
                "text-[15px] font-semibold leading-tight",
                INK_HEADING,
              )}
            >
              Khóa học
            </p>
            <p className={cn("text-xs leading-snug", INK_BODY)}>
              Thực hành từ Figma sang code, từng bước.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
