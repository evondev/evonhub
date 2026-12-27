import { z } from "zod";
import { FEEDBACK_TEXT_MAX_LENGTH } from "../constants";

// Chỉ cần trả lời một trong bốn câu. Lỗi gắn vào câu đứng đầu form
export const feedbackFormSchema = z
  .object({
    keepsLearningOnYoutube: z.boolean().optional(),
    regretsClosing: z.boolean().optional(),
    wantsAiYoutube: z.boolean().optional(),
    closingMessage: z
      .string()
      .trim()
      .max(FEEDBACK_TEXT_MAX_LENGTH, {
        message: `Tối đa ${FEEDBACK_TEXT_MAX_LENGTH} ký tự`,
      }),
  })
  .refine(
    (values) =>
      typeof values.keepsLearningOnYoutube === "boolean" ||
      typeof values.regretsClosing === "boolean" ||
      typeof values.wantsAiYoutube === "boolean" ||
      Boolean(values.closingMessage),
    {
      message: "Hãy trả lời ít nhất một câu nhé",
      path: ["keepsLearningOnYoutube"],
    },
  );
