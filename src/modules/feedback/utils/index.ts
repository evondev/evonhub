import {
  buildEmailComposePath,
  buildPublicProfilePath,
} from "@/shared/helpers";
import { cn } from "@/shared/utils";
import {
  FEEDBACK_PROMPT_SHOWN_STORAGE_KEY,
  feedbackEnglishOptions,
  keepsLearningOnYoutubeOptions,
  regretsClosingOptions,
  wantsAiYoutubeOptions,
} from "../constants";
import { FeedbackChoiceOption, FeedbackItemData, FeedbackRow } from "../types";

const DELETED_USER_LABEL = "Tài khoản đã xoá";

export function toFeedbackRow(feedback: FeedbackItemData): FeedbackRow {
  return {
    id: feedback._id,
    userName: feedback.user?.name || DELETED_USER_LABEL,
    userAvatar: feedback.user?.avatar,
    userProfileHref: feedback.user?.username
      ? buildPublicProfilePath(encodeURIComponent(feedback.user.username))
      : "",
    emailComposeHref: feedback.user?.email
      ? buildEmailComposePath(feedback.user.email)
      : "",
    courseWish: feedback.courseWish || "",
    featureWish: feedback.featureWish || "",
    aiCourseOpinion: feedback.aiCourseOpinion || "",
    englishAnswer: getFeedbackChoiceAdminLabel(
      feedbackEnglishOptions,
      feedback.wantsEnglish,
    ),
    keepsLearningAnswer: getFeedbackChoiceAdminLabel(
      keepsLearningOnYoutubeOptions,
      feedback.keepsLearningOnYoutube,
    ),
    regretsClosingAnswer: getFeedbackChoiceAdminLabel(
      regretsClosingOptions,
      feedback.regretsClosing,
    ),
    aiYoutubeAnswer: getFeedbackChoiceAdminLabel(
      wantsAiYoutubeOptions,
      feedback.wantsAiYoutube,
    ),
    closingMessage: feedback.closingMessage || "",
    createdAt: feedback.createdAt,
  };
}

/** Phiên này đã tự bật hộp góp ý chưa. Không đọc được storage thì coi như rồi */
export function hasShownFeedbackPrompt(): boolean {
  try {
    return sessionStorage.getItem(FEEDBACK_PROMPT_SHOWN_STORAGE_KEY) === "1";
  } catch {
    return true;
  }
}

export function markFeedbackPromptShown() {
  try {
    sessionStorage.setItem(FEEDBACK_PROMPT_SHOWN_STORAGE_KEY, "1");
  } catch {
    // Storage bị chặn: lần tải sau có thể bật lại, không ảnh hưởng gì khác
  }
}

/** Câu trả lời có/không ra chữ cho admin; không trả lời thì rỗng */
export function getFeedbackChoiceAdminLabel(
  options: FeedbackChoiceOption[],
  answer?: boolean,
): string {
  if (typeof answer !== "boolean") return "";

  const matchedOption = options.find((option) => option.value === answer);

  return matchedOption?.adminLabel || "";
}

/** Nút chọn dạng thẻ: đang chọn thì viền nhấn + ring mờ như ô nhập đang focus */
export function getFeedbackOptionClassName(isSelected: boolean): string {
  return cn(
    "flex h-11 cursor-pointer items-center justify-center gap-1.5 rounded-xl border px-3 text-sm font-medium md:h-10 transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-primary/30",
    isSelected && "border-primary bg-primary/10 text-primary",
    !isSelected && "border-border-strong text-foreground hover:bg-button-hover",
  );
}
