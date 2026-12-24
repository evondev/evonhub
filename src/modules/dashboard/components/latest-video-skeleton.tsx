import { LATEST_VIDEO_LIMIT } from "../constants";
import { SkeletonBar } from "./skeleton-bar";
import { VideoCardSkeleton } from "./video-card-skeleton";

/** Cùng khung với khối "Video mới": tiêu đề và hai thẻ video */
export function LatestVideoSkeleton() {
  return (
    <section aria-busy="true" className="flex min-w-0 flex-col gap-4">
      <div className="flex items-end justify-between gap-3">
        <SkeletonBar className="h-5 w-28" />
        <SkeletonBar className="h-3.5 w-24" />
      </div>
      <ul className="grid gap-3 sm:grid-cols-2">
        {Array.from({ length: LATEST_VIDEO_LIMIT }, (_, index) => (
          <li key={index} className="grid">
            <VideoCardSkeleton />
          </li>
        ))}
      </ul>
      <span className="sr-only" role="status">
        Đang tải video mới
      </span>
    </section>
  );
}
