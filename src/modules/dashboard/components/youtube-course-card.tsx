import { CourseYoutubePlaylist } from "@/modules/course/types";
import { ArrowUpRight, Youtube } from "lucide-react";
import Image from "next/image";

interface YoutubeCourseCardProps {
  playlist: CourseYoutubePlaylist;
}

/** Thẻ khóa miễn phí trên YouTube: bấm vào mở playlist ở tab mới */
export function YoutubeCourseCard({ playlist }: YoutubeCourseCardProps) {
  return (
    <a
      href={playlist.playlistUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-border bg-surface outline-none transition-colors hover:border-border-strong focus-visible:ring-2 focus-visible:ring-primary"
    >
      <div className="relative aspect-video w-full overflow-hidden bg-foreground/5">
        <Image
          src={playlist.thumbnailUrl}
          alt=""
          fill
          sizes="(min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
      </div>
      <div className="flex flex-1 flex-col gap-1.5 p-4">
        <span className="text-xs font-medium text-primary-strong">
          Miễn phí trên YouTube
        </span>
        <h3 className="text-pretty text-base font-semibold text-foreground">
          {playlist.title}
        </h3>
        <p className="text-pretty text-sm text-muted">{playlist.description}</p>
        <span className="mt-auto flex items-center gap-1.5 pt-2 text-sm font-medium text-foreground">
          <Youtube className="size-4 text-red-600" aria-hidden />
          Xem playlist
          <ArrowUpRight
            className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none"
            aria-hidden
          />
          <span className="sr-only">(mở tab mới)</span>
        </span>
      </div>
    </a>
  );
}
