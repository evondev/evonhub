"use client";

import { Button } from "@/components/ui/button";
import { buildYoutubeThumbnailUrl } from "@/shared/utils/video-embed.utils";
import { Play } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import type { EnglishTalkVideo } from "../types";
import { formatEnglishTalkMeta } from "../utils";

interface EnglishTalkVideoCardProps {
  video: EnglishTalkVideo;
  /** Thẻ hàng đầu nằm ngay màn đầu: tải ảnh ngay, không đợi cuộn */
  isPriority?: boolean;
}

/**
 * Hiện ảnh bìa trước, bấm mới nạp iframe YouTube: cả chục iframe cùng lúc làm
 * trang nặng và chậm
 */
export function EnglishTalkVideoCard({
  video,
  isPriority = false,
}: EnglishTalkVideoCardProps) {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <article className="flex min-w-0 flex-col overflow-hidden rounded-2xl border border-border bg-surface">
      <div className="relative aspect-video bg-foreground/5">
        {isPlaying && (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0`}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            className="absolute inset-0 size-full"
          />
        )}
        {!isPlaying && (
          <Button
            variant="default"
            aria-label={`Phát video: ${video.title}`}
            onClick={() => setIsPlaying(true)}
            className="group absolute inset-0 size-full rounded-none p-0 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary"
          >
            <Image
              src={buildYoutubeThumbnailUrl(video.id)}
              alt=""
              fill
              priority={isPriority}
              sizes="(min-width: 1280px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover"
            />
            <span className="relative grid size-14 place-items-center rounded-full bg-black/70 text-white transition-transform group-hover:scale-110 motion-reduce:transition-none">
              <Play className="size-6 translate-x-0.5 fill-current" />
            </span>
          </Button>
        )}
      </div>
      <div className="flex min-w-0 flex-col gap-1.5 p-4 sm:p-5">
        <h3 className="line-clamp-2 text-pretty text-base font-semibold text-foreground">
          {video.title}
        </h3>
        <p className="text-xs text-muted">{formatEnglishTalkMeta(video)}</p>
      </div>
    </article>
  );
}
