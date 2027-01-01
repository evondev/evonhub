"use client";
import { Button } from "@/components/ui/button";
import { commonPath } from "@/constants";
import { FeedbackPrompt } from "@/modules/feedback/components";
import { ProductLogo } from "@/shared/components/product-logo";
import {
  DASHBOARD_PATH,
  IS_FEEDBACK_ENABLED,
  IS_PAYMENT_ENABLED,
  menuLinks,
} from "@/shared/constants/common.constants";
import { useLessonDetailsPath } from "@/shared/hooks";
import { cn } from "@/shared/utils";
import { useGlobalStore } from "@/store";
import { useAuth, UserButton } from "@clerk/nextjs";
import {
  CircleUser,
  PanelLeftClose,
  PanelLeftOpen,
  Receipt,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ModeToggle } from "../../../components/ModeToggle";
import Notification from "./notification";

// Đơn hàng chỉ mở từ menu avatar, không nằm trong menuLinks nên ghi tên riêng
const MY_ORDERS_PATH = "/my-orders";
const MY_ORDERS_TITLE = "Đơn hàng của tôi";

// Trang tổng quan, Khóa học, Video, Trò chuyện, Xếp hạng, Evon nói tiếng Anh, Đơn hàng, Quản lý thành viên, Quản lý bình luận không có đầu trang riêng nên tên nằm trên
// thanh header (là <h1>). Các trang khác tự có tiêu đề, ghi thêm ở đây sẽ bị lặp.
const HEADER_TITLE_PATHS = [
  "/",
  "/explore",
  "/videos",
  "/chat",
  "/leaderboard",
  "/evon-english",
  MY_ORDERS_PATH,
  "/admin/user/manage",
  "/admin/comment/manage",
];

export const Header = () => {
  const { userId, isSignedIn } = useAuth();
  const { isLessonPage } = useLessonDetailsPath();
  const { isSidebarCollapsed = false, toggleSidebarCollapsed } =
    useGlobalStore();
  const pathname = usePathname();
  const headerTitle = HEADER_TITLE_PATHS.includes(pathname)
    ? (menuLinks.find((link) => link.url === pathname)?.title ??
      (pathname === MY_ORDERS_PATH ? MY_ORDERS_TITLE : undefined))
    : undefined;
  const isSignedInUser = Boolean(userId && isSignedIn);

  return (
    // Lớp ngoài trong suốt; ::before là dải nền trang phủ từ mép màn hình tới đáy
    // thanh (lề 16px + thanh 64px), để nội dung cuộn lên không lộ ra ở khe phía
    // trên lẫn bốn góc bo của thanh header nổi
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-[left] duration-200 ease-out motion-reduce:transition-none",
        !isLessonPage &&
          "lg:pl-6 lg:pr-4 lg:pt-4 lg:before:absolute lg:before:inset-x-0 lg:before:top-0 lg:before:h-20 lg:before:bg-background",
        !isLessonPage && isSidebarCollapsed && "lg:left-20",
        !isLessonPage && !isSidebarCollapsed && "lg:left-[272px]",
      )}
      id="header"
    >
      <div
        className={cn(
          "relative flex h-16 items-center justify-between gap-3 border-b border-border bg-surface px-4 sm:px-6",
          !isLessonPage && "lg:rounded-2xl lg:border lg:px-4",
        )}
      >
        <div className="flex min-w-0 items-center gap-2">
          {!isLessonPage && (
            <Button
              variant="ghost"
              size="icon"
              aria-label={
                isSidebarCollapsed ? "Mở rộng sidebar" : "Thu gọn sidebar"
              }
              aria-expanded={!isSidebarCollapsed}
              onClick={toggleSidebarCollapsed}
              className="-ml-2 hidden shrink-0 lg:inline-flex"
            >
              {isSidebarCollapsed && <PanelLeftOpen className="size-4" />}
              {!isSidebarCollapsed && <PanelLeftClose className="size-4" />}
            </Button>
          )}
          {/* Từ lg nằm ngay sau nút thu gọn sidebar; dưới lg không có nút đó nên
              đứng sau logo */}
          {isSignedInUser && IS_FEEDBACK_ENABLED && (
            <FeedbackPrompt className="max-lg:order-last" />
          )}
          <Link
            href={DASHBOARD_PATH}
            scroll={false}
            className={cn(
              "flex items-center gap-2.5",
              !isLessonPage && "lg:hidden",
            )}
          >
            <ProductLogo />
            <span className="text-base font-semibold text-foreground">
              EvonHub
            </span>
          </Link>
          {headerTitle && !isLessonPage && (
            // Dưới lg thanh header chỉ có logo: tên trang vẫn là <h1> cho trình
            // đọc màn hình, chỉ ẩn khỏi mắt
            <h1 className="min-w-0 text-base font-semibold text-foreground">
              <span className="sr-only lg:hidden">{headerTitle}</span>
              <span className="hidden truncate lg:block">{headerTitle}</span>
            </h1>
          )}
        </div>
        <div className="flex items-center gap-2">
          <ModeToggle />
          {isSignedInUser && (
            <>
              <Notification />
              <div className="grid size-9 place-items-center">
                {/* Hồ sơ, Đơn hàng chỉ nằm trong menu avatar, sidebar và thanh dưới không lặp lại */}
                <UserButton appearance={{ elements: { avatarBox: "size-8" } }}>
                  <UserButton.MenuItems>
                    <UserButton.Link
                      label="Hồ sơ"
                      labelIcon={<CircleUser className="size-4" />}
                      href="/profile"
                    />
                    {IS_PAYMENT_ENABLED && (
                      <UserButton.Link
                        label={MY_ORDERS_TITLE}
                        labelIcon={<Receipt className="size-4" />}
                        href={MY_ORDERS_PATH}
                      />
                    )}
                  </UserButton.MenuItems>
                </UserButton>
              </div>
            </>
          )}
          {!isSignedInUser && (
            <Button
              asChild
              variant="ghost"
              size="sm"
              className="text-foreground"
            >
              <Link href={commonPath.LOGIN}>Đăng nhập</Link>
            </Button>
          )}
        </div>
      </div>
    </header>
  );
};
