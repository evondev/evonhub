import { z } from "zod";
import { FEEDBACK_TEXT_MAX_LENGTH } from "../constants";

export const feedbackFormSchema = z.object({
  youtubeWish: z
    .string()
    .trim()
    .min(1, { message: "Bạn viết vài chữ rồi gửi nhé" })
    .max(FEEDBACK_TEXT_MAX_LENGTH, {
      message: `Tối đa ${FEEDBACK_TEXT_MAX_LENGTH} ký tự`,
    }),
});
