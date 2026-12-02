import { Button } from "@/components/ui/button";
import { Mic, TriangleAlert, Youtube } from "lucide-react";
import { ENGLISH_TALK_CHANNEL_URL } from "../constants";

interface EnglishTalkEmptyProps {
  /** true khi không lấy được feed từ YouTube, khác với kênh chưa có video */
  hasError: boolean;
}

/** Cùng khuôn với khối không có kết quả của trang Video */
export function EnglishTalkEmpty({ hasError }: EnglishTalkEmptyProps) {
  return (
    <section className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-border-strong bg-surface px-4 py-12 text-center">
      <span className="grid size-12 place-items-center rounded-xl bg-foreground/5 text-muted">
        {hasError && <TriangleAlert className="size-6" />}
        {!hasError && <Mic className="size-6" />}
      </span>
      <div>
        <h2 className="text-base font-semibold text-foreground">
          {hasError && "Chưa tải được video từ YouTube"}
          {!hasError && "Chưa có video nào"}
        </h2>
        <p className="mt-1 text-sm text-muted">
          {hasError && "Thử tải lại trang sau ít phút, hoặc xem thẳng trên kênh."}
          {!hasError && "Video mới sẽ hiện ở đây."}
        </p>
      </div>
      <Button asChild variant="outline">
        <a
          href={ENGLISH_TALK_CHANNEL_URL}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Youtube className="size-4 shrink-0" />
          Mở kênh YouTube
        </a>
      </Button>
    </section>
  );
}
