import Link from "next/link";
import { ReactNode } from "react";
import type { VideoListItem } from "../types";
import { buildVideoPublicHref } from "../utils/course-manage.utils";

interface VideoLinkProps {
  video: VideoListItem;
  className: string;
  children: ReactNode;
}

/**
 * Lối vào một video: có link YouTube thì mở thẳng YouTube ở tab mới, không thì
 * (bài là Google Drive, dữ liệu xem trước) xem trên trang video của Evonhub
 */
export function VideoLink({ video, className, children }: VideoLinkProps) {
  if (video.youtubeUrl) {
    return (
      <a
        href={video.youtubeUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
      >
        {children}
        <span className="sr-only">(xem trên YouTube, mở tab mới)</span>
      </a>
    );
  }

  return (
    <Link href={buildVideoPublicHref(video.slug)} className={className}>
      {children}
    </Link>
  );
}
