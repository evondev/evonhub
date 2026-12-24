import { VIDEO_RAIL_SKELETON_COUNT } from "../constants";
import { getVideoRailItemClassName } from "../utils";
import { SkeletonBar } from "./skeleton-bar";
import { VideoCardSkeleton } from "./video-card-skeleton";

/** Cùng khung với khối "Video ngắn": tiêu đề và một hàng thẻ video */
export function VideoRailSkeleton() {
  return (
    <section aria-busy="true" className="flex min-w-0 flex-col gap-4">
      <div className="flex items-end justify-between gap-3">
        <div className="space-y-2">
          <SkeletonBar className="h-5 w-32" />
          <SkeletonBar className="h-3.5 w-56" />
        </div>
        <SkeletonBar className="h-3.5 w-24" />
      </div>
      <ul className="-mx-4 flex gap-3 overflow-hidden px-4 sm:mx-0 sm:grid sm:grid-cols-2 sm:px-0 xl:grid-cols-3 2xl:grid-cols-4">
        {Array.from({ length: VIDEO_RAIL_SKELETON_COUNT }, (_, index) => (
          <li key={index} className={getVideoRailItemClassName(index)}>
            <VideoCardSkeleton />
          </li>
        ))}
      </ul>
      <span className="sr-only" role="status">
        Đang tải video
      </span>
    </section>
  );
}
