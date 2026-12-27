import { FeedbackChoiceOption } from "../types";

/** Mỗi ô nhập tối đa bấy nhiêu ký tự, client lẫn server cùng chặn */
export const FEEDBACK_TEXT_MAX_LENGTH = 1000;

/** Một người gửi tối đa bấy nhiêu góp ý trong 24 giờ, chặn spam */
export const FEEDBACK_DAILY_LIMIT = 5;

/** Trang admin xin tối đa bấy nhiêu dòng một trang */
export const MAX_FEEDBACKS_PER_PAGE = 50;

/** Tìm người theo từ khoá: lấy tối đa bấy nhiêu user khớp để lọc góp ý */
export const FEEDBACK_SEARCH_USER_LIMIT = 200;

export const FEEDBACK_SKELETON_ROW_COUNT = 5;

/**
 * Tự bật hộp góp ý khi vào web (bật lại 2026-12-27 cho đợt khảo sát đóng web).
 * Nút "Góp ý" trên header luôn mở được. Tắt thì đổi thành false
 */
export const IS_FEEDBACK_AUTO_PROMPT_ENABLED = true;

/**
 * Ngày bắt đầu đợt khảo sát đang chạy. Chỉ góp ý gửi từ ngày này mới tính là
 * "đã trả lời", người góp ý đợt trước vẫn được hỏi đợt mới. Đợt mới thì đổi ngày
 */
export const FEEDBACK_SURVEY_STARTED_AT = new Date("2026-12-27T00:00:00+07:00");

/** Chờ trang hiện xong rồi mới bật hộp, không chặn ngay cú nhìn đầu */
export const FEEDBACK_PROMPT_DELAY_MS = 1500;

/**
 * Đã tự bật hộp trong phiên này (tab này) chưa. Đóng mà chưa gửi thì lần truy
 * cập sau (tab mới) mới bật lại, tải lại trang cùng tab thì không
 */
export const FEEDBACK_PROMPT_SHOWN_STORAGE_KEY = "feedback-prompt-shown";

export const FEEDBACK_MANAGE_DEFAULT_FILTERS = {
  search: "",
  page: 1,
};

/** Đợt khảo sát cũ, giữ để trang admin đọc góp ý cũ */
export const feedbackEnglishOptions: FeedbackChoiceOption[] = [
  { value: true, label: "Có, mình muốn", adminLabel: "Muốn cải thiện" },
  { value: false, label: "Chưa cần", adminLabel: "Chưa cần" },
];

export const keepsLearningOnYoutubeOptions: FeedbackChoiceOption[] = [
  {
    value: true,
    label: "Có, mình vẫn học",
    adminLabel: "Vẫn học trên YouTube",
  },
  { value: false, label: "Chắc là không", adminLabel: "Chắc là không" },
];

export const regretsClosingOptions: FeedbackChoiceOption[] = [
  { value: true, label: "Có, tiếc lắm", adminLabel: "Tiếc" },
  { value: false, label: "Không tiếc", adminLabel: "Không tiếc" },
];

export const wantsAiYoutubeOptions: FeedbackChoiceOption[] = [
  { value: true, label: "Có, quan tâm", adminLabel: "Quan tâm" },
  { value: false, label: "Chưa quan tâm", adminLabel: "Chưa quan tâm" },
];
