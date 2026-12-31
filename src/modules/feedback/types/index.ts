import { Document, Schema } from "mongoose";

export interface FeedbackModelProps extends Document {
  user: Schema.Types.ObjectId;
  /** Khoá học người dùng muốn có */
  courseWish: string;
  /** Tính năng người dùng muốn có */
  featureWish: string;
  /** Nghĩ sao về các khoá học AI / vibe coding */
  aiCourseOpinion: string;
  /** Muốn cải thiện tiếng Anh giao tiếp không; bỏ trống là không trả lời */
  wantsEnglish?: boolean;
  /** Đợt khảo sát đóng web: vẫn học khoá của Evon trên YouTube không */
  keepsLearningOnYoutube?: boolean;
  /** Đợt khảo sát đóng web: có tiếc khi nền tảng đóng không */
  regretsClosing?: boolean;
  /** Đợt khảo sát đóng web: có quan tâm nội dung AI trên YouTube không */
  wantsAiYoutube?: boolean;
  /** Đợt khảo sát đóng web: lời nhắn gửi Evon */
  closingMessage: string;
  /** Đợt hỏi nội dung YouTube: muốn học gì, góp ý gì cho kênh */
  youtubeWish: string;
  createdAt: Date;
}

/** Đợt hỏi nội dung YouTube: một ô tự gõ */
export interface FeedbackFormValues {
  youtubeWish: string;
}

export interface FeedbackChoiceOption {
  value: boolean;
  /** Chữ trên nút chọn trong form */
  label: string;
  /** Chữ hiện ở trang admin */
  adminLabel: string;
}

export interface CreateFeedbackResult {
  isSuccess: boolean;
  message?: string;
}

export interface MyFeedbackStatus {
  hasSubmitted: boolean;
}

export interface FetchFeedbacksParams {
  search?: string;
  page?: number;
  limit?: number;
}

/** Một góp ý từ server, user đã populate (null khi tài khoản đã bị xoá) */
export interface FeedbackItemData {
  _id: string;
  user?: {
    name?: string;
    username?: string;
    email?: string;
    avatar?: string;
  } | null;
  courseWish: string;
  featureWish: string;
  aiCourseOpinion?: string;
  wantsEnglish?: boolean;
  keepsLearningOnYoutube?: boolean;
  regretsClosing?: boolean;
  wantsAiYoutube?: boolean;
  closingMessage?: string;
  youtubeWish?: string;
  createdAt: string;
}

export interface FetchFeedbacksResult {
  feedbacks: FeedbackItemData[];
  total: number;
}

export interface DeleteFeedbackResult {
  isSuccess: boolean;
}

/** Một dòng đã dựng sẵn để hiển thị ở trang admin */
export interface FeedbackRow {
  id: string;
  userName: string;
  userAvatar?: string;
  userProfileHref: string;
  /** Link trang soạn email điền sẵn email người gửi; rỗng khi không có email */
  emailComposeHref: string;
  courseWish: string;
  featureWish: string;
  aiCourseOpinion: string;
  /** Câu trả lời tiếng Anh giao tiếp đã dịch ra chữ, rỗng khi không trả lời */
  englishAnswer: string;
  /** Ba câu đợt đóng web đã dịch ra chữ, rỗng khi không trả lời */
  keepsLearningAnswer: string;
  regretsClosingAnswer: string;
  aiYoutubeAnswer: string;
  closingMessage: string;
  youtubeWish: string;
  createdAt: string;
}

export interface FeedbackManageFilters {
  search: string;
  page: number;
}

export interface FeedbackManageResult {
  feedbacks: FeedbackRow[];
  total: number;
}
