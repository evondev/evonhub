import { IS_PAYMENT_ENABLED } from "@/shared/constants/common.constants";

/** Dòng nhắc dưới nút trong thẻ mua video chưa xem được */
export function getVideoBuyNote(isComingSoon: boolean): string {
  if (isComingSoon)
    return "Video đang được hoàn thiện, quay lại sau để xem nhé.";

  if (!IS_PAYMENT_ENABLED) return "Video này chưa mở, quay lại sau nhé.";

  return "Mua một lần, xem lại video và nội dung đi kèm bất cứ lúc nào.";
}

/** Dòng báo trong thân trang video chưa xem được */
export function getVideoLockedNote(isComingSoon: boolean): string {
  if (isComingSoon) return "Video sắp ra mắt, nội dung đang được chuẩn bị.";

  if (!IS_PAYMENT_ENABLED) return "Video này chưa mở để xem.";

  return "Mua video để xem toàn bộ video và nội dung đi kèm.";
}
