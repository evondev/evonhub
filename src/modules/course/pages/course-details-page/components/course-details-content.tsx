import { fetchCourseBySlug } from "@/modules/course/actions";
import { incrementCourseViews } from "@/modules/course/services/course-views.service";
import { fetchLessonDetailsOutline } from "@/modules/lesson/actions";
import { fetchRatingsByCourse } from "@/modules/rating/actions";
import { IS_CATALOG_ENABLED } from "@/shared/constants/common.constants";
import { CourseStatus, CourseType } from "@/shared/constants/course.constants";
import { canAccessCourseContent } from "@/shared/libs/auth";
import { notFound, redirect } from "next/navigation";
import { CourseDetailsPageContainer } from "./course-details-page.container";

interface CourseDetailsContentProps {
  slug: string;
}

/** Đọc khóa, mục lục, đánh giá trên server để HTML trả về có sẵn nội dung */
export async function CourseDetailsContent({ slug }: CourseDetailsContentProps) {
  const [course, lectures] = await Promise.all([
    fetchCourseBySlug(slug),
    fetchLessonDetailsOutline(slug),
    incrementCourseViews(slug),
  ]);

  // Video lẻ có trang riêng, tự xét quyền xem: link cũ hoặc gõ tay /course/<slug>
  // vẫn tới đúng chỗ, kể cả video ngừng bán mà người xem đã mua
  if (course?.type === CourseType.Video) redirect(`/video/${slug}`);

  const isHiddenFromSale =
    course?.status === CourseStatus.Rejected ||
    course?.status === CourseStatus.Archived;

  if (!course?._id || isHiddenFromSale) notFound();

  // Ngừng giới thiệu khóa: chỉ người đã có khóa (hoặc quản lý khóa) mới thấy trang
  if (
    !IS_CATALOG_ENABLED &&
    !(await canAccessCourseContent(course._id.toString()))
  )
    notFound();

  const reviews = await fetchRatingsByCourse({
    courseId: course._id.toString(),
  });

  return (
    <CourseDetailsPageContainer
      course={course}
      lectures={lectures || []}
      reviews={reviews || []}
    />
  );
}
