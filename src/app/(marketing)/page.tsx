import { LandingPage } from "@/modules/landing/pages/landing-page";
import {
  DASHBOARD_PATH,
  IS_CATALOG_ENABLED,
} from "@/shared/constants/common.constants";
import { redirect } from "next/navigation";

// Trang tĩnh, làm mới số liệu mỗi giờ: không phụ thuộc người đang xem
export const revalidate = 3600;

export default function HomePage() {
  // Ngừng giới thiệu khóa thì không còn landing: chuyển tạm (307) sang
  // dashboard, trình duyệt không nhớ nên bật lại landing là chạy ngay
  if (!IS_CATALOG_ENABLED) redirect(DASHBOARD_PATH);

  return <LandingPage />;
}
