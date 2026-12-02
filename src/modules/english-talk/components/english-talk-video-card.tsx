import type { EnglishTalkVideo } from "../types";
import { formatEnglishTalkMeta } from "../utils";
import { EnglishTalkVideoDialog } from "./english-talk-video-dialog";

interface EnglishTalkVideoCardProps {
  video: EnglishTalkVideo;
  /** Thẻ hàng đầu nằm ngay màn đầu: tải ảnh ngay, không đợi cuộn */
  isPriority?: boolean;
}

/**
 * Thẻ chỉ hiện ảnh bìa, bấm mới mở hộp phát video: cả chục iframe cùng lúc làm
 * trang nặng và chậm, khung nhỏ trên thẻ cũng khó xem
 */
export function EnglishTalkVideoCard({
  video,
  isPriority = false,
}: EnglishTalkVideoCardProps) {
  return (
    <article className="flex min-w-0 flex-col overflow-hidden rounded-2xl border border-border bg-surface">
      <div className="relative aspect-video bg-foreground/5">
        <EnglishTalkVideoDialog video={video} isPriority={isPriority} />
      </div>
      <div className="flex min-w-0 flex-col gap-1.5 p-4 sm:p-5">
        <h3 className="line-clamp-2 text-pretty text-base font-semibold text-foreground">
          {video.title}
        </h3>
        <p className="text-xs text-muted">{formatEnglishTalkMeta(video)}</p>
      </div>
    </article>
  );
}
