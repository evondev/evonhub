import { cn } from "@/shared/utils";
import { Megaphone } from "lucide-react";

// Hai bản chữ giống nhau nối đuôi: animation marquee trôi hết một bản là quay về đầu
const marqueeCopyIndexes: number[] = [0, 1];

interface MarqueeBannerProps {
  message: string;
  /** Số lần lặp chữ trong mỗi nửa dải, đủ để một nửa dài hơn màn hình rộng nhất */
  repeatCount: number;
  className?: string;
}

/**
 * Banner thông báo luôn hiện, không tắt được. Chữ trôi ngang, rê chuột vào thì
 * dừng để đọc. Chỉ bản chữ đầu tiên được đọc cho trình đọc màn hình; ai tắt
 * chuyển động thì chữ đứng yên và xuống dòng
 */
export function MarqueeBanner({
  message,
  repeatCount,
  className,
}: MarqueeBannerProps) {
  const repeatIndexes = Array.from({ length: repeatCount }, (_, index) => index);

  return (
    <aside
      aria-label="Thông báo"
      className={cn(
        "group flex items-center gap-3 rounded-2xl border border-amber-500/30 bg-amber-500/10 px-3 py-2.5 text-amber-900 dark:text-amber-100",
        className,
      )}
    >
      <span className="flex shrink-0 items-center gap-1.5 rounded-full bg-amber-500/15 px-2.5 py-1 text-xs font-semibold">
        <Megaphone className="size-4" aria-hidden />
        <span className="hidden sm:inline">Thông báo</span>
      </span>
      {/* w-0 + flex-1: dải chữ rất dài không được đẩy bề ngang trang ra, chỉ lấp chỗ còn lại */}
      <div className="w-0 min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_16px,black_calc(100%_-_16px),transparent)] motion-reduce:[mask-image:none]">
        <div className="flex w-max animate-marquee [animation-duration:45s] group-hover:[animation-play-state:paused] motion-reduce:w-auto motion-reduce:animate-none">
          {marqueeCopyIndexes.map((copyIndex) => (
            <div
              key={copyIndex}
              className="flex shrink-0 motion-reduce:shrink"
              aria-hidden={copyIndex > 0 || undefined}
            >
              {repeatIndexes.map((repeatIndex) => {
                const isFirstMessage = copyIndex === 0 && repeatIndex === 0;

                return (
                  <p
                    key={repeatIndex}
                    aria-hidden={!isFirstMessage || undefined}
                    className={cn(
                      "whitespace-nowrap pr-16 text-sm font-medium",
                      isFirstMessage &&
                        "motion-reduce:whitespace-normal motion-reduce:pr-0",
                      !isFirstMessage && "motion-reduce:hidden",
                    )}
                  >
                    {message}
                  </p>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
}
