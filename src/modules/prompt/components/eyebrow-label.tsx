import { cn } from "@/shared/utils";

interface EyebrowLabelProps {
  children: React.ReactNode;
  /** Gạch ngang ngắn phía trước, chỉ dùng ở hero */
  withRule?: boolean;
  className?: string;
}

/** Nhãn mono chữ hoa đứng trên tiêu đề hoặc mở đầu callout */
export function EyebrowLabel({
  children,
  withRule,
  className,
}: EyebrowLabelProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em]",
        className,
      )}
    >
      {withRule && <span className="h-px w-10 bg-current" aria-hidden />}
      {children}
    </span>
  );
}
