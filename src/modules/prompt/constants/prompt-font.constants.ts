import { Fraunces } from "next/font/google";

// Serif cho tiêu đề và câu dẫn của trang prompt (bộ style resource-page-kit).
// Chỉ trang này import nên các trang khác không tải font.
export const frauncesFont = Fraunces({
  subsets: ["latin", "vietnamese"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
});
