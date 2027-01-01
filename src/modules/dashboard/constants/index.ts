import { GraduationCap, Rocket, Sparkles } from "lucide-react";
import { commonPath } from "@/constants";
import {
  ClosedNoticeContent,
  PartnerLink,
  PreviewCourseProgress,
  PreviewCourseSeed,
  PreviewStateLink,
  RoadmapStepConfig,
} from "../types";

// ----- Evonhub ngừng giới thiệu khóa (IS_CATALOG_ENABLED tắt) -----
const MOVED_COURSES_NOTE =
  "Các khóa học của Evondev sẽ được upload dần lên Udemy (FREE) và YouTube để các bạn tiện học hơn.";

// Khách chưa đăng nhập
export const CLOSED_GUEST_NOTICE: ClosedNoticeContent = {
  title: "Evonhub không nhận học viên mới",
  description: `${MOVED_COURSES_NOTE} Nếu bạn đã có khóa trên Evonhub, đăng nhập để học tiếp nhé.`,
  action: { label: "Đăng nhập", href: commonPath.LOGIN },
};

// Đã đăng nhập nhưng chưa có khóa nào
export const CLOSED_NO_COURSE_NOTICE: ClosedNoticeContent = {
  title: "Evonhub không nhận đăng ký khóa mới",
  description: MOVED_COURSES_NOTE,
};

// Có khóa nhưng đã học xong hết: dashboard không còn khóa đang học để hiện
export const CLOSED_ALL_DONE_NOTICE: ClosedNoticeContent = {
  title: "Bạn đã học xong các khóa của mình",
  description: "Muốn ôn lại bài thì vào Khu vực học tập nhé.",
  action: { label: "Vào khu vực học tập", href: "/study" },
};

export const partnerLinks: PartnerLink[] = [
  { name: "Mayashare", url: "https://vncreatorpreneur.com/" },
  { name: "Evondev", url: "https://evon.dev/" },
  { name: "TheKP3", url: "https://kp3.agency/" },
];

// Lộ trình cho người mới. Khóa cũ đã gỡ, khóa mới chưa có nên để trống: khối
// lộ trình tự ẩn. Có khóa mới thì thêm bước ở đây, khóa chưa public thì ghi
// launchLabel để hiện là "Ra mắt …".
export const ROADMAP_STEPS: RoadmapStepConfig[] = [];

// Ít hơn số bước này thì không gọi là lộ trình, khối tự ẩn
export const ROADMAP_MIN_STEP_COUNT = 2;

export const ROADMAP_SUBTITLE =
  "Từ để AI viết code, tới hiểu nó và đưa nó chạy thật";

// Đoạn code minh hoạ ở khối đầu trang: AI viết, dòng 3 dính SQL injection
export const IN_PROGRESS_COURSE_LIMIT = 4;

// Khung chờ khối "Khóa đang học": đoán học viên có thêm ngần này khóa đang học
export const IN_PROGRESS_SKELETON_ROW_COUNT = 2;

// Lấy đủ khóa của học viên để đếm đúng số khóa đang học và đã xong
export const LEARNER_COURSE_FETCH_LIMIT = 50;

// Danh sách khóa đã public: dùng cho số liệu ở khối đầu trang, lộ trình, khối khóa học
export const CATALOG_COURSE_LIMIT = 20;

// Khối Khóa học: một khóa lớn và tối đa ngần này khóa trong danh sách bên cạnh
export const CATALOG_LIST_LIMIT = 4;

// Khối "Video ngắn": điện thoại cuộn ngang đủ 6 thẻ, máy tính hiện 3 hay 4
export const DASHBOARD_VIDEO_LIMIT = 6;

// Khối "Video mới" ở đầu dashboard: hai video mới nhất, cùng lưới 2 cột với
// khối khóa trên YouTube bên dưới
export const LATEST_VIDEO_LIMIT = 2;

export const VIDEO_RAIL_SUBTITLE =
  "Mỗi video một chủ đề, có video xem miễn phí";

// Khung chờ của hàng video: đủ 2×2 ở sm, một hàng ở lg, 2xl
export const VIDEO_RAIL_SKELETON_COUNT = 4;

// Khối "Học viên nói gì": chỉ đánh giá 5 sao, lấy ngần này cái mới nhất
export const TESTIMONIAL_FETCH_LIMIT = 12;

export const TESTIMONIAL_RATING = 5;

// Khoá luôn có cảm nhận trong khối dù đánh giá đã cũ, đứng đầu hàng
export const TESTIMONIAL_PINNED_COURSE_SLUGS: string[] = [
  "minh-hoa-vector-bang-adobe-illustrator-cung-rachelizmarvel",
];

// Ít hơn ngần này thì một dải không đủ phủ bề ngang, đứng yên cho cuộn tay
export const TESTIMONIAL_MARQUEE_MIN_COUNT = 6;

// Từ ngần này trở lên thì chia hai dải chạy ngược chiều
export const TESTIMONIAL_TWO_ROW_MIN_COUNT = 12;

// Số ô trong hàng số liệu ở khối đầu trang của khách (lưới 3 cột)
export const HERO_STAT_SKELETON_COUNT = 3;

export const STAR_POSITIONS: number[] = [1, 2, 3, 4, 5];

// ----- Chỉ dùng cho trang xem trước ở dev (/dashboard-preview) -----
// Khóa mới dự kiến, dữ liệu giả hoàn toàn: tên, giá, ảnh Unsplash
export const PREVIEW_FIRST_NAME = "Tuấn";

export const PREVIEW_COURSES: PreviewCourseSeed[] = [
  {
    slug: "preview-ai-cho-nguoi-moi",
    title: "AI cho người mới: dùng ChatGPT, Claude để học code nhanh hơn",
    desc: "Biết hỏi AI đúng cách, đọc hiểu câu trả lời và tự kiểm lại.",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&q=80&auto=format&fit=crop",
    price: 0,
    salePrice: 0,
    free: true,
    rating: [5, 5, 4],
    views: 12_480,
    studyCount: 3_120,
  },
  {
    slug: "preview-vibe-coding",
    title:
      "Vibe Coding thực chiến: dựng app với AI từ ý tưởng tới bản chạy được",
    desc: "Dựng một app hoàn chỉnh bằng AI, ít video, làm theo là ra sản phẩm.",
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80&auto=format&fit=crop",
    price: 99_000,
    salePrice: 299_000,
    free: false,
    rating: [5, 5, 5, 5],
    views: 38_216,
    studyCount: 9_554,
  },
  {
    slug: "preview-typescript",
    title: "TypeScript thực chiến cho người đã biết JavaScript",
    desc: "Kiểu dữ liệu chặt, ít lỗi lúc chạy.",
    image: "",
    price: 199_000,
    salePrice: 0,
    free: false,
    rating: [],
    views: 0,
    studyCount: 0,
  },
];

export const PREVIEW_ROADMAP_STEPS: RoadmapStepConfig[] = [
  {
    slug: "preview-ai-cho-nguoi-moi",
    shortTitle: "AI cho người mới",
    outcome: "Hỏi AI đúng cách, tự kiểm lại câu trả lời",
    icon: GraduationCap,
  },
  {
    slug: "preview-vibe-coding",
    shortTitle: "Vibe Coding thực chiến",
    outcome: "Dựng một app hoàn chỉnh bằng AI",
    icon: Sparkles,
  },
  {
    slug: "preview-len-production",
    shortTitle: "Lên production",
    outcome: "Sản phẩm chạy thật, sập thì biết vì sao",
    icon: Rocket,
    launchLabel: "12/2026",
  },
];

export const PREVIEW_COURSE_PROGRESS: PreviewCourseProgress[] = [
  { slug: "preview-ai-cho-nguoi-moi", current: 18, total: 18 },
  {
    slug: "preview-vibe-coding",
    current: 13,
    total: 42,
    // Bài đầu tiên của khóa: trang xem trước không có localStorage bài học dở
    lessonTitle: "Bài 1 · Cài công cụ và tạo dự án đầu tiên với AI",
    lessonDuration: 9,
  },
  { slug: "preview-typescript", current: 0, total: 36 },
];

export const PREVIEW_STATE_LINKS: PreviewStateLink[] = [
  { state: "nguoi-moi", label: "Người mới" },
  { state: "hoc-vien", label: "Học viên" },
  { state: "tuan-moi", label: "Tuần mới" },
  { state: "chuoi-ngay-hoc", label: "Panel" },
  { state: "khach", label: "Khách" },
  { state: "chua-co-khoa", label: "Chưa mua" },
  { state: "dang-tai", label: "Đang tải" },
  { state: "dang-tai-khach", label: "Tải (khách)" },
  { state: "loi", label: "Lỗi" },
];

// Banner chữ chạy chúc mừng năm mới 2027 ở đầu dashboard. Ẩn thì đổi thành false
export const IS_NEW_YEAR_BANNER_ENABLED = true;

// Khối "Video mới" và "Khóa học miễn phí trên YouTube" ở đầu dashboard. Đang ẩn
// (2027-01-01); hiện lại thì đổi thành true
export const IS_LATEST_VIDEO_SECTION_ENABLED = false;

export const IS_YOUTUBE_COURSE_SECTION_ENABLED = false;
