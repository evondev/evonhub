import { fetchVideos } from "@/modules/course/actions";
import { VideoCard } from "@/modules/course/components";
import { VIDEO_LIST_PATH } from "@/modules/course/constants/video-list.constants";
import { IS_CATALOG_ENABLED } from "@/shared/constants/common.constants";
import { LATEST_VIDEO_LIMIT } from "../constants";
import { SectionHeading } from "./section-heading";

/**
 * Đầu dashboard: hai video mới nhất cho mọi người, bấm vào xem thẳng trên
 * YouTube. Đọc lỗi hay chưa có video thì bỏ hẳn khối, không để một ô báo lỗi
 * đứng đầu trang
 */
export async function LatestVideoSection() {
  // Tắt danh sách khóa thì trang video cũng 404, không dẫn vào
  if (!IS_CATALOG_ENABLED) return null;

  const videos = await fetchVideos({
    search: "",
    isFree: false,
    categorySlug: "",
    limit: LATEST_VIDEO_LIMIT,
  });

  if (!videos || videos.length === 0) return null;

  return (
    <section className="flex min-w-0 flex-col gap-4">
      <SectionHeading
        title="Video mới"
        linkText="Xem tất cả video"
        linkHref={VIDEO_LIST_PATH}
      />
      <ul className="grid gap-3 sm:grid-cols-2">
        {videos.map((video) => (
          <li key={video._id} className="grid">
            <VideoCard
              video={video}
              isPriority
              sizes="(min-width: 640px) 50vw, 100vw"
              shouldOpenOnYoutube
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
