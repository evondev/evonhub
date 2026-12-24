import Skeleton from "@/shared/components/skeleton";
import { SkeletonBar } from "./skeleton-bar";

/** Khung chờ của một thẻ video: ảnh 16:9, hai dòng tiêu đề, dòng giá */
export function VideoCardSkeleton() {
  return (
    <div className="flex min-w-0 flex-col overflow-hidden rounded-2xl border border-border bg-surface">
      <Skeleton className="aspect-video w-full rounded-none" />
      <div className="flex flex-col gap-2 p-4 sm:p-5">
        <SkeletonBar className="h-4 w-11/12" />
        <SkeletonBar className="h-4 w-2/3" />
        <SkeletonBar className="mt-3 h-4 w-20" />
      </div>
    </div>
  );
}
