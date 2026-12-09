/**
 * Slug của video đang giới thiệu trong hộp thông báo. Đổi video thì đổi luôn
 * `FEATURE_ANNOUNCEMENT_ID` để người đã xem đợt trước thấy hộp thêm một lần
 */
export const ANNOUNCED_VIDEO_SLUG = "co-ai-roi-co-can-hoc-code";

/** Chờ trang hiện xong rồi mới bật hộp, không chặn ngay cú nhìn đầu */
export const FEATURE_ANNOUNCEMENT_DELAY_MS = 800;

/** Tiền tố khoá localStorage ghi "đã xem" theo đợt và theo người, dự phòng khi ghi DB lỗi */
export const FEATURE_ANNOUNCEMENT_STORAGE_KEY_PREFIX =
  "feature-announcement-seen";

/** Chữ chạy trên banner báo Evonhub ngưng các khóa của Evondev */
export const SUNSET_BANNER_MESSAGE =
  "Nền tảng Evonhub sẽ sớm ngưng hoạt động các khóa học của Evondev. Các khóa học sẽ được upload dần lên Udemy (FREE) và YouTube để các bạn tiện học hơn.";

/**
 * Số lần lặp chữ trong mỗi nửa dải: một nửa phải dài hơn bề ngang màn hình rộng
 * nhất, không thì giữa hai vòng chạy bị hở
 */
export const SUNSET_BANNER_REPEAT_COUNT = 2;
