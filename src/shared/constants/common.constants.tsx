import {
  Activity,
  BookOpen,
  Clapperboard,
  ClipboardList,
  Compass,
  Home,
  Languages,
  LayoutGrid,
  LibraryBig,
  Mic,
  MessageCircleQuestion,
  MessageSquare,
  MessageSquareHeart,
  MessagesSquare,
  Star,
  Tags,
  Trophy,
  Users,
} from "lucide-react";
import { BadgeTone, MenuLinkItemProps, StatusBadgeVariant } from "../types";

export const ADMIN_HOME_PATH = "/admin";

// Trang chủ trong app sau đăng nhập. "/" để dành cho landing page
export const DASHBOARD_PATH = "/dashboard";

export const CHAT_PATH = "/chat";

// Tạm tắt Trò chuyện: ẩn khỏi menu, /chat trả 404, layout thôi hỏi phòng chat.
// Bật lại thì đổi thành true
export const IS_CHAT_ENABLED = false;

// Evonhub chỉ còn khóa miễn phí: tắt mọi thứ dính tới mua bán (trang đơn hàng,
// hướng dẫn mua, mã giảm giá, nút mua, giá tiền, tạo đơn, email nhắc đơn).
// Webhook SePay vẫn chạy để đơn cũ lỡ chuyển tiền vẫn được mở khóa.
// Bật lại bán thì đổi thành true
export const IS_PAYMENT_ENABLED = false;

// Danh sách khóa (/explore), video (/videos, /video/*), trang chi tiết khóa cho
// mọi người, đăng ký khóa miễn phí, phần giới thiệu khóa trên dashboard. Tắt thì
// chỉ người đã có khóa mới thấy khóa của mình và server chặn đăng ký khóa mới
export const IS_CATALOG_ENABLED = true;

// Evonhub ngừng phát triển phần cộng đồng: ẩn bảng xếp hạng (cả trang nhà, panel
// "Tuần này" trên dashboard) và Evon nói tiếng Anh. Mở lại thì đổi thành true
export const IS_COMMUNITY_ENABLED = false;

// Trang giới thiệu: tắt thì "/" chuyển sang dashboard và ẩn /101.
// Mở lại landing thì đổi thành true
export const IS_LANDING_ENABLED = false;

// Banner chữ chạy báo Evonhub sắp ngưng khóa của Evondev, hiện đầu mọi trang
// (trừ trang học). Đang tạm ẩn; hiện lại thì đổi thành true
export const IS_SUNSET_BANNER_ENABLED = false;

// Nút "Góp ý" trên header và hộp góp ý. Đang tắt (2027-01-01, thay bằng hộp chúc
// mừng năm mới); bật lại thì đổi thành true
export const IS_FEEDBACK_ENABLED = false;

// Trang luyện nói tiếng Anh, mở ở tab mới từ sidebar
export const SPEAK_NOW_URL = "https://speaknowenglish.org";

// Màu thương hiệu của Speak Now English, tô mục của nó trên sidebar
export const SPEAK_NOW_COLOR = "#FA5D18";

// Trang chi tiết khóa học: /course/[slug]
export const COURSE_DETAILS_PATH_PREFIX = "/course/";

export enum CommonStatus {
  Pending = "pending",
  Approved = "approved",
  Rejected = "rejected",
}

const chatMenuLink: MenuLinkItemProps = {
  title: "Trò chuyện",
  mobileTitle: "Chat",
  icon: <MessagesSquare />,
  url: CHAT_PATH,
  section: "community",
};

// Danh sách khóa và video: ẩn khi Evonhub ngừng giới thiệu khóa
const catalogMenuLinks: MenuLinkItemProps[] = [
  {
    title: "Danh sách khóa học",
    mobileTitle: "Khóa học",
    icon: <Compass />,
    url: "/explore",
  },
  {
    title: "Video",
    icon: <Clapperboard />,
    url: "/videos",
    // Trang xem một video là /video/<slug>, không bắt đầu bằng /videos
    activePathPrefix: "/video/",
    isHideMobileForManager: true,
  },
];

// Xếp hạng và Evon nói tiếng Anh: ẩn khi tắt phần cộng đồng
const communityMenuLinks: MenuLinkItemProps[] = [
  {
    title: "Xếp hạng",
    icon: <Trophy />,
    url: "/leaderboard",
    section: "community",
    // Admin, expert không lên bảng: thanh dưới của họ chừa chỗ cho Quản lý
    isHideMobileForManager: true,
  },
  {
    title: "Evon nói tiếng Anh",
    icon: <Mic />,
    url: "/evon-english",
    section: "community",
    // Thanh dưới đã đủ 6 mục, thêm nữa thì nhãn bị cắt hết
    isHideOnMobile: true,
  },
];

export const menuLinks: MenuLinkItemProps[] = [
  {
    title: "Dashboard",
    icon: <Home />,
    url: DASHBOARD_PATH,
  },
  {
    title: "Khu vực học tập",
    mobileTitle: "Học tập",
    icon: <BookOpen />,
    url: "/study",
  },
  ...(IS_CATALOG_ENABLED ? catalogMenuLinks : []),
  ...(IS_COMMUNITY_ENABLED ? communityMenuLinks : []),
  ...(IS_CHAT_ENABLED ? [chatMenuLink] : []),
  {
    title: "Học tiếng Anh",
    icon: <Languages />,
    url: SPEAK_NOW_URL,
    isExternal: true,
    section: "external",
    accentColor: SPEAK_NOW_COLOR,
    // Thanh dưới đã đủ 6 mục, thêm nữa thì nhãn bị cắt hết
    isHideOnMobile: true,
  },
  // {
  //   title: "Săn mã giảm giá",
  //   icon: <IconGift />,
  //   url: "/coupons",
  //   isHot: true,
  //   isHideForAdmin: true,
  // },
  {
    title: "Quản lý",
    icon: <LayoutGrid />,
    url: ADMIN_HOME_PATH,
    activePathPrefix: "/admin/",
    isExpert: true,
  },
];

// Thanh tab đầu khu quản lý. Vào /admin thì admin mở tab đầu, chuyên gia mở tab
// đầu tiên họ xem được
export const adminNavLinks: MenuLinkItemProps[] = [
  {
    title: "Hoạt động",
    icon: <Activity />,
    url: "/admin/activity/manage",
    isAdmin: true,
  },
  {
    title: "Khóa học",
    icon: <LibraryBig />,
    url: "/admin/course/manage",
    isExpert: true,
    isHiddenInNav: true,
  },
  {
    title: "Phỏng vấn",
    icon: <MessageCircleQuestion />,
    url: "/admin/interview/manage",
    isAdmin: true,
  },
  {
    title: "Đơn hàng",
    icon: <ClipboardList />,
    url: "/admin/order/manage",
    isExpert: true,
  },
  {
    title: "Góp ý",
    icon: <MessageSquareHeart />,
    url: "/admin/feedback/manage",
    isAdmin: true,
  },
  {
    title: "Danh mục",
    icon: <Tags />,
    url: "/admin/category/manage",
    isAdmin: true,
    isHiddenInNav: true,
  },
  {
    title: "Đánh giá",
    icon: <Star />,
    url: "/admin/rating/manage",
    isExpert: true,
    isHiddenInNav: true,
  },
  {
    title: "Bình luận",
    icon: <MessageSquare />,
    url: "/admin/comment/manage",
    isExpert: true,
    isHiddenInNav: true,
  },
  {
    title: "Thành viên",
    icon: <Users />,
    url: "/admin/user/manage",
    isAdmin: true,
    isHiddenInNav: true,
  },
  // {
  //   title: "Coupon",
  //   icon: <IconCoupon />,
  //   url: "/admin/coupon/manage",
  //   isAdmin: true,
  // },
];

export const commonStatus: Record<
  CommonStatus,
  {
    text: string;
    className: string;
  }
> = {
  [CommonStatus.Pending]: {
    text: "Chờ duyệt",
    className: "bg-orange-500 bg-opacity-10 text-orange-500",
  },
  [CommonStatus.Approved]: {
    text: "Đã duyệt",
    className: "bg-green-500 bg-opacity-10 text-green-500",
  },
  [CommonStatus.Rejected]: {
    text: "Bị từ chối",
    className: "bg-red-500 bg-opacity-10 text-red-500",
  },
};

export const commonStatuses: Record<
  string,
  {
    variant: StatusBadgeVariant;
    title: string;
  }
> = {
  active: {
    variant: "success",
    title: "Hoạt động",
  },
  inactive: {
    variant: "warning",
    title: "Chờ duyệt",
  },
};

export const ITEMS_PER_PAGE = 10;

/** Rê vào bao lâu thì tooltip hiện: đủ để lướt qua không bật, ngắn hơn hẳn title của trình duyệt */
export const TOOLTIP_DELAY_MS = 400;
export const MAXIUM_DISCOUNT = 500_000;
export const MAX_RECIPIENTS = 100; // Giới hạn 100 email / request của Resend batch API
export const SEND_EMAIL_DELAY_MS = 1000; // Resend giới hạn 2 request / giây

// Chưa có khóa nào mở bán thì mời theo dõi kênh này (dashboard, khu vực học tập)
export const COMING_SOON_CHANNEL_URL = "https://fb.com/tuan.trananh.0509";

export const COMING_SOON_CHANNEL_LABEL = "Theo dõi Evondev";

export const BADGE_TONE_CLASSES: Record<BadgeTone, string> = {
  success:
    "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400",
  // Hổ phách ở nền tối dùng orange-400: amber-400 trôi sang vàng, đọc ra màu khác
  warning:
    "bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-orange-400",
  neutral: "bg-zinc-100 text-zinc-600 dark:bg-white/10 dark:text-zinc-300",
  error: "bg-red-50 text-red-700 dark:bg-red-500/15 dark:text-red-400",
};
