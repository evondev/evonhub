import { Button } from "@/components/ui/button";
import { Youtube } from "lucide-react";
import { EnglishTalkEmpty, EnglishTalkVideoCard } from "../../components";
import {
  ENGLISH_TALK_CHANNEL_URL,
  ENGLISH_TALK_PRIORITY_COUNT,
} from "../../constants";
import { fetchEnglishTalkVideos } from "../../services";

/** Tên trang nằm trên thanh header, trang chỉ có lời giới thiệu và lưới video */
export async function EnglishTalkPage() {
  const videos = await fetchEnglishTalkVideos();
  const hasVideos = Boolean(videos && videos.length > 0);

  return (
    <div className="flex flex-col gap-4 sm:gap-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-2xl text-pretty text-sm text-muted">
          Mỗi ngày Evon quay một video tự nói tiếng Anh. Sai thì sửa dần, cứ nói
          là tiến bộ.
        </p>
        <Button asChild variant="outline" className="shrink-0 self-start">
          <a
            href={ENGLISH_TALK_CHANNEL_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Youtube className="size-4 shrink-0" />
            Xem tất cả trên YouTube
          </a>
        </Button>
      </div>

      {!hasVideos && <EnglishTalkEmpty hasError={videos === null} />}
      {videos && hasVideos && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 xl:grid-cols-3">
          {videos.map((video, index) => (
            <EnglishTalkVideoCard
              key={video.id}
              video={video}
              isPriority={index < ENGLISH_TALK_PRIORITY_COUNT}
            />
          ))}
        </div>
      )}
    </div>
  );
}
