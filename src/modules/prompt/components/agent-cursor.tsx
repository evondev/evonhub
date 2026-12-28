import { cn } from "@/shared/utils";
import { MousePointer2 } from "lucide-react";
import { agentCursorColorClasses } from "../constants";
import { AgentCursorColor } from "../types";

interface AgentCursorProps {
  name: string;
  color: AgentCursorColor;
  /** Vị trí trong khung, ví dụ "left-[62%] top-[58%]" */
  className?: string;
}

/** Một con trỏ agent minh hoạ: mũi tên kèm nhãn tên, đặt tuyệt đối trong khung */
export function AgentCursor({ name, color, className }: AgentCursorProps) {
  const colorClasses = agentCursorColorClasses[color];

  return (
    <span
      className={cn("pointer-events-none absolute flex items-start", className)}
      aria-hidden
    >
      <MousePointer2
        className={cn("size-4 shrink-0 fill-current", colorClasses.arrow)}
        strokeWidth={1.5}
      />
      <span
        className={cn(
          "mt-3 rounded-md px-1.5 py-1 font-mono text-[10px] font-semibold leading-none text-white",
          colorClasses.tag,
        )}
      >
        {name}
      </span>
    </span>
  );
}
