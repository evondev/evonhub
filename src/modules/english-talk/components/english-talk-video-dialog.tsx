"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { buildYoutubeThumbnailUrl } from "@/shared/utils/video-embed.utils";
import { Play } from "lucide-react";
import Image from "next/image";
import type { EnglishTalkVideo } from "../types";
import { formatEnglishTalkMeta } from "../utils";

interface EnglishTalkVideoDialogProps {
  video: EnglishTalkVideo;
  /** Thẻ hàng đầu nằm ngay màn đầu: tải ảnh ngay, không đợi cuộn */
  isPriority?: boolean;
}

/**
 * Ảnh bìa trên thẻ, bấm thì mở hộp lớn phát video. Iframe YouTube chỉ nạp khi hộp
 * mở và bị gỡ khi đóng, nên đóng hộp là video dừng luôn
 */
export function EnglishTalkVideoDialog({
  video,
  isPriority = false,
}: EnglishTalkVideoDialogProps) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button
          variant="default"
          aria-label={`Phát video: ${video.title}`}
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
      </DialogTrigger>
      {/* Bề ngang giới hạn theo chiều cao màn hình để khung 16:9 cùng tiêu đề luôn
          nằm gọn, không phải cuộn trên màn thấp */}
      <DialogContent className="w-[calc(100%-2rem)] max-w-[min(72rem,calc((100dvh-9rem)*16/9))] gap-0 overflow-hidden rounded-2xl border-border bg-surface p-0 sm:rounded-2xl dark:border-border dark:bg-surface">
        <DialogHeader className="px-5 py-4 pr-12 text-left">
          <DialogTitle className="line-clamp-2 text-pretty text-base font-semibold leading-snug text-foreground">
            {video.title}
          </DialogTitle>
          <DialogDescription className="text-xs text-muted">
            {formatEnglishTalkMeta(video)}
          </DialogDescription>
        </DialogHeader>
        <div className="relative aspect-video bg-black">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0`}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            className="absolute inset-0 size-full"
          />
        </div>
      </DialogContent>
    </Dialog>
  );
}
