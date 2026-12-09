import { ReactNode } from "react";
import { CLOSED_GUEST_NOTICE, CLOSED_NO_COURSE_NOTICE } from "../constants";
import { ClosedNotice } from "./closed-notice";
import { PartnerFooter } from "./partner-footer";

interface ClosedDashboardProps {
  /** Không truyền là khách; có (kể cả chuỗi rỗng) là người đã đăng nhập */
  firstName?: string;
  /** Panel "Tuần này"; chỉ admin chưa có khóa mới truyền vào */
  weekProgress?: ReactNode;
}

/**
 * Dashboard của người chưa có khóa khi Evonhub ngừng giới thiệu khóa: không
 * hiện khóa nào, chỉ báo không nhận học viên mới
 */
export function ClosedDashboard({
  firstName,
  weekProgress,
}: ClosedDashboardProps) {
  const isGuest = firstName === undefined;

  return (
    <div className="flex flex-col gap-8 sm:gap-10">
      <ClosedNotice
        content={isGuest ? CLOSED_GUEST_NOTICE : CLOSED_NO_COURSE_NOTICE}
      />
      {weekProgress}
      <PartnerFooter />
    </div>
  );
}
