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

/** Quay mỗi ngày một video: lấy lại feed mỗi giờ là đủ mới */
export const ENGLISH_TALK_REVALIDATE_SECONDS = 3600;

/** Số thẻ đầu tải ảnh ngay, không đợi cuộn */
export const ENGLISH_TALK_PRIORITY_COUNT = 3;
