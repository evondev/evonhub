import { describe, expect, it } from "vitest";
import { parseEnglishTalkFeed } from "./index";

const sampleFeedXml = `<?xml version="1.0" encoding="UTF-8"?>
<feed>
 <title>Evon Study English</title>
 <entry>
  <yt:videoId>j_OW0PlWfz0</yt:videoId>
  <title>Q&amp;A: what&#39;s next</title>
  <published>2026-12-01T15:10:37+00:00</published>
  <media:group>
   <media:community><media:statistics views="28"/></media:community>
  </media:group>
 </entry>
 <entry>
  <yt:videoId>abcdefghijk</yt:videoId>
  <title>Day 2</title>
  <published>2026-12-02T15:10:37+00:00</published>
 </entry>
</feed>`;

describe("parseEnglishTalkFeed", () => {
  it("đọc id, tiêu đề đã giải mã, ngày đăng và lượt xem của từng entry", () => {
    expect(parseEnglishTalkFeed(sampleFeedXml)).toEqual([
      {
        id: "j_OW0PlWfz0",
        title: "Q&A: what's next",
        publishedAt: "2026-12-01T15:10:37+00:00",
        viewCount: 28,
      },
      {
        id: "abcdefghijk",
        title: "Day 2",
        publishedAt: "2026-12-02T15:10:37+00:00",
        viewCount: 0,
      },
    ]);
  });

  it("không có entry thì trả mảng rỗng, không lấy nhầm title của kênh", () => {
    expect(parseEnglishTalkFeed("<feed><title>Kênh</title></feed>")).toEqual([]);
  });
});
