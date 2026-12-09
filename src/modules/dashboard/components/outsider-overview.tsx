import { fetchCourses } from "@/modules/course/actions";
import { IS_CATALOG_ENABLED } from "@/shared/constants/common.constants";
import { CourseStatus } from "@/shared/constants/course.constants";
import { CATALOG_COURSE_LIMIT } from "../constants";
import { ClosedDashboard } from "./closed-dashboard";
import { OutsiderDashboard } from "./outsider-dashboard";

interface OutsiderOverviewProps {
  firstName?: string;
}

export async function OutsiderOverview({ firstName }: OutsiderOverviewProps) {
  if (!IS_CATALOG_ENABLED) return <ClosedDashboard firstName={firstName} />;

  const catalogCourses = await fetchCourses({
    status: CourseStatus.Approved,
    limit: CATALOG_COURSE_LIMIT,
    isAll: false,
  });

  return (
    <OutsiderDashboard
      firstName={firstName}
      catalogCourses={catalogCourses || []}
    />
  );
}
