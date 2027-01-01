import { MarqueeBanner } from "@/modules/announcement/components";
import {
  NEW_YEAR_BANNER_MESSAGE,
  NEW_YEAR_BANNER_REPEAT_COUNT,
} from "@/modules/announcement/constants";
import { auth } from "@clerk/nextjs/server";
import { Suspense } from "react";
import {
  DashboardSkeleton,
  LatestVideoSection,
  LatestVideoSkeleton,
  LearnerOverview,
  OutsiderOverview,
  YoutubeCourseSection,
} from "../components";
import {
  IS_LATEST_VIDEO_SECTION_ENABLED,
  IS_NEW_YEAR_BANNER_ENABLED,
  IS_YOUTUBE_COURSE_SECTION_ENABLED,
} from "../constants";

export function DashboardPage() {
  const { userId } = auth();

  return (
    <div className="flex flex-col gap-8 sm:gap-10">
      {IS_NEW_YEAR_BANNER_ENABLED && (
        <MarqueeBanner
          message={NEW_YEAR_BANNER_MESSAGE}
          repeatCount={NEW_YEAR_BANNER_REPEAT_COUNT}
        />
      )}
      {/* Suspense riêng: đọc video không giữ phần còn lại của dashboard chờ */}
      {IS_LATEST_VIDEO_SECTION_ENABLED && (
        <Suspense fallback={<LatestVideoSkeleton />}>
          <LatestVideoSection />
        </Suspense>
      )}
      {/* Nằm ngoài Suspense: không đọc DB nên hiện ngay, không chờ phần dưới */}
      {IS_YOUTUBE_COURSE_SECTION_ENABLED && <YoutubeCourseSection />}
      <Suspense fallback={<DashboardSkeleton isSignedIn={!!userId} />}>
        {userId ? (
          <LearnerOverview clerkUserId={userId} />
        ) : (
          <OutsiderOverview />
        )}
      </Suspense>
    </div>
  );
}
