import { EnglishTalkPage } from "@/modules/english-talk/pages";
import { Metadata } from "next";
import { IS_COMMUNITY_ENABLED } from "@/shared/constants/common.constants";
import { notFound } from "next/navigation";

export const metadata: Metadata = {
  title: "Evon nói tiếng Anh",
  description: "Video Evon tự nói tiếng Anh mỗi ngày, nhúng từ kênh YouTube Evon Study English.",
};

// Ai cũng xem được, không cần đăng nhập
export default function EnglishTalkRoute() {
  // Tắt phần cộng đồng: ẩn Evon nói tiếng Anh
  if (!IS_COMMUNITY_ENABLED) notFound();

  return <EnglishTalkPage />;
}
