import Link from "next/link";
import { CoursePrice } from "./course-price";
import { CourseRating } from "./course-rating";
import type { VideoListItem } from "../types";
import { buildVideoPublicHref } from "../utils/course-manage.utils";
import { formatVideoMeta } from "../utils/video-list.utils";
import { VideoCover } from "./video-cover";

interface VideoCardProps {
  video: VideoListItem;
  /** Thẻ hàng đầu nằm ngay màn đầu: tải ảnh ngay, không đợi cuộn */
  isPriority?: boolean;
  /** Bề rộng ảnh theo lưới chứa thẻ; mặc định là lưới 2-3-4 cột */
  sizes?: string;
  /** Bấm vào mở video trên YouTube ở tab mới; bài không có link YouTube thì vẫn xem trên Evonhub */
  shouldOpenOnYoutube?: boolean;
}

const VIDEO_CARD_CLASS_NAME =
  "group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-border bg-surface outline-none transition-colors hover:border-border-strong focus-visible:border-primary";

/**
 * Ảnh bìa là thứ kéo người xem nên chiếm nửa trên thẻ ở mọi khổ. "Miễn phí" và
 * thời lượng nằm ngay trên ảnh để lướt là thấy
 */
export function VideoCard({
  video,
  isPriority = false,
  sizes = "(min-width: 1600px) 25vw, (min-width: 1280px) 33vw, (min-width: 640px) 50vw, 100vw",
  shouldOpenOnYoutube = false,
}: VideoCardProps) {
  const youtubeUrl = shouldOpenOnYoutube ? video.youtubeUrl : "";
  const cardContent = (
    <>
      <VideoCover
        video={video}
        isPriority={isPriority}
        sizes={sizes}
      />
      <div className="flex min-w-0 flex-1 flex-col gap-1.5 p-4 sm:gap-2 sm:p-5">
        <h3 className="line-clamp-2 text-pretty text-base font-semibold text-foreground">
          {video.title}
        </h3>
        {video.excerpt && (
          <p className="line-clamp-2 text-pretty text-sm text-muted">
            {video.excerpt}
          </p>
        )}
        <p className="text-xs text-muted">{formatVideoMeta(video)}</p>
        <div className="mt-auto flex min-h-5 items-center justify-between gap-2 pt-2.5 sm:pt-3">
          <CoursePrice course={video} />
          <CourseRating ratings={video.rating} shouldShowCount />
        </div>
      </div>
    </>
  );

  if (youtubeUrl) {
    return (
      <a
        href={youtubeUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={VIDEO_CARD_CLASS_NAME}
      >
        {cardContent}
        <span className="sr-only">(xem trên YouTube, mở tab mới)</span>
      </a>
    );
  }

  return (
    <Link
      href={buildVideoPublicHref(video.slug)}
      className={VIDEO_CARD_CLASS_NAME}
    >
      {cardContent}
    </Link>
  );
}
