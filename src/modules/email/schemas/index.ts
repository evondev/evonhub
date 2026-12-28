import { z } from "zod";

export const sendEmailSchema = z.object({
  // Bỏ trống được: khi đó chỉ gửi test
  recipient: z
    .string()
    .trim()
    .refine((value) => !value || z.string().email().safeParse(value).success, {
      message: "Email người nhận không hợp lệ",
    }),
  title: z.string({
    message: "Tiêu đề không được để trống",
  }),
  content: z.string({
    message: "Tiêu đề không được để trống",
  }),
});
