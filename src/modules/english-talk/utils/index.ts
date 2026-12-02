import type { EnglishTalkVideo } from "../types";

const xmlEntities: Record<string, string> = {
  "&amp;": "&",
  "&lt;": "<",
  "&gt;": ">",
  "&quot;": '"',
  "&#39;": "'",
  "&apos;": "'",
};

function decodeXmlEntities(text: string): string {
  return text
    .replace(/&#(\d+);/g, (_match, code: string) =>
      String.fromCodePoint(Number(code)),
    )
    .replace(/&(amp|lt|gt|quot|#39|apos);/g, (entity) => xmlEntities[entity]);
}

function readTag(entryXml: string, tagPattern: RegExp): string {
  return entryXml.match(tagPattern)?.[1]?.trim() || "";
}

/** Đọc RSS kênh YouTube thành danh sách video, mới nhất trước như feed trả về */
export function parseEnglishTalkFeed(feedXml: string): EnglishTalkVideo[] {
  const entries = feedXml.match(/<entry>[\s\S]*?<\/entry>/g) || [];

  return entries
    .map((entryXml) => ({
      id: readTag(entryXml, /<yt:videoId>([\w-]{11})<\/yt:videoId>/),
      title: decodeXmlEntities(readTag(entryXml, /<title>([\s\S]*?)<\/title>/)),
      publishedAt: readTag(entryXml, /<published>([^<]+)<\/published>/),
      viewCount: Number(
        readTag(entryXml, /<media:statistics views="(\d+)"/) || 0,
      ),
    }))
    .filter((video) => Boolean(video.id));
}

/**
 * "1 thg 12, 2026 · 28 lượt xem". Ghim múi giờ VN: thẻ render cả ở server lẫn
 * trình duyệt, để mặc định thì hai bên có thể ra hai ngày khác nhau
 */
export function formatEnglishTalkMeta(video: EnglishTalkVideo): string {
  const publishedDate = new Date(video.publishedAt).toLocaleDateString(
    "vi-VN",
    {
      day: "numeric",
      month: "short",
      year: "numeric",
      timeZone: "Asia/Ho_Chi_Minh",
    },
  );
  const viewText = `${video.viewCount.toLocaleString("vi-VN")} lượt xem`;

  return `${publishedDate} · ${viewText}`;
}
