import { auth } from "@clerk/nextjs/server";
import { Suspense } from "react";
import {
  DashboardSkeleton,
  LearnerOverview,
  OutsiderOverview,
  YoutubeCourseSection,
} from "../components";

export function DashboardPage() {
  const { userId } = auth();

  return (
    <div className="flex flex-col gap-8 sm:gap-10">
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
