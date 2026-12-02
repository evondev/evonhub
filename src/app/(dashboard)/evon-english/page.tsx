import { EnglishTalkPage } from "@/modules/english-talk/pages";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Evon nói tiếng Anh",
  description: "Video Evon tự nói tiếng Anh mỗi ngày, nhúng từ kênh YouTube Evon Study English.",
};

// Ai cũng xem được, không cần đăng nhập
export default function EnglishTalkRoute() {
  return <EnglishTalkPage />;
}
