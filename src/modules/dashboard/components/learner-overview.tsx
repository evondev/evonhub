import { getUserById } from "@/lib/actions/user.action";
import { fetchCourses } from "@/modules/course/actions";
import {
  WeekProgressPanel,
  WeekProgressSkeleton,
} from "@/modules/leaderboard/components";
import { isLeaderboardParticipant } from "@/modules/leaderboard/utils";
import { fetchUserCoursesContinue } from "@/modules/user/actions";
import {
  IS_CATALOG_ENABLED,
  IS_COMMUNITY_ENABLED,
} from "@/shared/constants/common.constants";
import { CourseStatus } from "@/shared/constants/course.constants";
import { UserRole } from "@/shared/constants/user.constants";
import { UserItemData } from "@/shared/types/user.types";
import { currentUser } from "@clerk/nextjs/server";
import { Suspense } from "react";
import { CATALOG_COURSE_LIMIT, LEARNER_COURSE_FETCH_LIMIT } from "../constants";
import { DashboardCourseProgress } from "../types";
import { getFirstName } from "../utils";
import { ClosedDashboard } from "./closed-dashboard";
import { DashboardVideoSection } from "./dashboard-video-section";
import { LearnerDashboard } from "./learner-dashboard";
import { LearnerErrorDashboard } from "./learner-error-dashboard";
import { OutsiderDashboard } from "./outsider-dashboard";
import { VideoRailSkeleton } from "./video-rail-skeleton";

interface LearnerOverviewProps {
  clerkUserId: string;
}

export async function LearnerOverview({ clerkUserId }: LearnerOverviewProps) {
  // user null: chưa có hồ sơ trong DB (webhook Clerk chưa đồng bộ, hay gặp ở
  // local). undefined: truy vấn lỗi.
  const [user, continueData, catalogResult, clerkUser] = await Promise.all([
    getUserById({ userId: clerkUserId }) as Promise<
      UserItemData | null | undefined
    >,
    fetchUserCoursesContinue({
      userId: clerkUserId,
      limit: LEARNER_COURSE_FETCH_LIMIT,
    }),
    // Ngừng giới thiệu khóa: không cần danh sách khóa public
    IS_CATALOG_ENABLED
      ? fetchCourses({
          status: CourseStatus.Approved,
          limit: CATALOG_COURSE_LIMIT,
          isAll: false,
        })
      : Promise.resolve([]),
    currentUser(),
  ]);
  const catalogCourses = catalogResult || [];
  const firstName = getFirstName(
    user?.name || clerkUser?.fullName || "",
    clerkUser?.firstName,
  );

  if (user === null) {
    if (!IS_CATALOG_ENABLED) return <ClosedDashboard firstName={firstName} />;

    return (
      <OutsiderDashboard
        firstName={firstName}
        catalogCourses={catalogCourses}
      />
    );
  }

  if (!user || !continueData) {
    return <LearnerErrorDashboard />;
  }

  // Expert không được ghi phút học nên không có panel "Tuần này". Admin cũng
  // không được ghi phút nhưng vẫn thấy panel để xem UI như người học.
  // Tắt phần cộng đồng thì không còn bảng xếp hạng, panel cũng ẩn
  const canSeeLeaderboard =
    IS_COMMUNITY_ENABLED &&
    (isLeaderboardParticipant(user.role) || user.role === UserRole.Admin);
  const weekProgress = canSeeLeaderboard ? (
    <Suspense fallback={<WeekProgressSkeleton />}>
      <WeekProgressPanel userId={String(user._id)} />
    </Suspense>
  ) : undefined;

  if (continueData.courses.length === 0) {
    // Người học chưa có khóa thì chưa cần panel này; admin thường không mua
    // khóa nên vẫn cho thấy
    const isAdmin = user.role === UserRole.Admin;

    if (!IS_CATALOG_ENABLED) {
      return (
        <ClosedDashboard
          firstName={firstName}
          weekProgress={isAdmin ? weekProgress : undefined}
        />
      );
    }

    return (
      <OutsiderDashboard
        firstName={firstName}
        catalogCourses={catalogCourses}
        weekProgress={isAdmin ? weekProgress : undefined}
      />
    );
  }

  // Tiến độ đã tính gộp trong fetchUserCoursesContinue, cùng thứ tự với courses
  const coursesProgress: DashboardCourseProgress[] = continueData.courses.map(
    (course, index) => {
      const courseProgress = continueData.progresses[index];

      return {
        course,
        lesson: continueData.lessons[index] ?? undefined,
        progress: Math.min(courseProgress.progress, 100),
        current: courseProgress.current,
        total: courseProgress.total,
      };
    },
  );

  return (
    <LearnerDashboard
      coursesProgress={coursesProgress}
      catalogCourses={catalogCourses}
      firstName={firstName}
      weekProgress={weekProgress}
      videoSection={
        // Video là nội dung Evondev, ẩn cùng danh sách khóa
        IS_CATALOG_ENABLED ? (
          <Suspense fallback={<VideoRailSkeleton />}>
            <DashboardVideoSection />
          </Suspense>
        ) : undefined
      }
    />
  );
}
