import { COURSE_YOUTUBE_PLAYLISTS } from "@/modules/course/constants/course-youtube.constants";
import { SectionHeading } from "./section-heading";
import { YoutubeCourseCard } from "./youtube-course-card";

/**
 * Đầu dashboard: các khóa đã lên YouTube miễn phí. Ai cũng thấy, kể cả khách
 * và người chưa mua, vì chỉ dẫn ra playlist chứ không mở khóa trên Evonhub
 */
export function YoutubeCourseSection() {
  if (COURSE_YOUTUBE_PLAYLISTS.length === 0) return null;

  return (
    <section className="flex flex-col gap-4">
      <SectionHeading
        title="Khóa học miễn phí trên YouTube"
        subtitle="Ai cũng học được, không cần đăng ký hay mua khóa."
      />
      <div className="grid gap-3 sm:grid-cols-2">
        {COURSE_YOUTUBE_PLAYLISTS.map((playlist) => (
          <YoutubeCourseCard key={playlist.courseSlug} playlist={playlist} />
        ))}
      </div>
    </section>
  );
}
