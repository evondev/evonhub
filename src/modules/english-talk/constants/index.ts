/** Đường dẫn trang "Evon nói tiếng Anh" */
export const ENGLISH_TALK_PATH = "/evon-english";

/** Kênh YouTube Evon Study English (@evonstudyenglish) */
export const ENGLISH_TALK_CHANNEL_ID = "UC9WqY2xZr89l9e2aPwIzYwg";

export const ENGLISH_TALK_CHANNEL_URL =
  "https://www.youtube.com/@evonstudyenglish/videos";

/**
 * RSS công khai của kênh, không cần API key. YouTube chỉ trả 15 video mới nhất,
 * video cũ hơn thì người xem bấm sang kênh
 */
export const ENGLISH_TALK_FEED_URL = `https://www.youtube.com/feeds/videos.xml?channel_id=${ENGLISH_TALK_CHANNEL_ID}`;

/**
 * Lấy lại feed sau 5 phút: đăng video xong vài phút là trang có. Feed RSS nhẹ,
 * gọi thường không tốn gì. Next làm mới kiểu stale-while-revalidate nên lượt xem
 * đầu tiên sau khi hết hạn vẫn thấy bản cũ, lượt kế tiếp mới thấy video mới
 */
export const ENGLISH_TALK_REVALIDATE_SECONDS = 300;

/** Số thẻ đầu tải ảnh ngay, không đợi cuộn */
export const ENGLISH_TALK_PRIORITY_COUNT = 3;
