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

export function DashboardPage() {
  const { userId } = auth();

  return (
    <div className="flex flex-col gap-8 sm:gap-10">
      {/* Suspense riêng: đọc video không giữ phần còn lại của dashboard chờ */}
      <Suspense fallback={<LatestVideoSkeleton />}>
        <LatestVideoSection />
      </Suspense>
      {/* Nằm ngoài Suspense: không đọc DB nên hiện ngay, không chờ phần dưới */}
      <YoutubeCourseSection />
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
