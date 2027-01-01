"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { PartyPopper, Sparkles } from "lucide-react";
import { useFeatureAnnouncement } from "../hooks/use-feature-announcement";

interface FeatureAnnouncementDialogProps {
  isEnabled: boolean;
}

/**
 * Hộp chúc mừng năm mới 2027, kèm tin Evonhub ra mắt khóa học mới trong năm.
 * Bật một lần cho mỗi người sau khi đăng nhập
 */
export function FeatureAnnouncementDialog({
  isEnabled,
}: FeatureAnnouncementDialogProps) {
  const { isOpen, setIsOpen } = useFeatureAnnouncement({ isEnabled });

  function handleClose() {
    setIsOpen(false);
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="w-[calc(100%-2rem)] max-w-md gap-0 rounded-2xl border-border bg-surface p-6 sm:rounded-2xl dark:border-border dark:bg-surface">
        <DialogHeader className="items-center text-center">
          <span className="flex size-14 items-center justify-center rounded-full bg-amber-500/15 text-amber-600 dark:text-amber-400">
            <PartyPopper className="size-7" aria-hidden />
          </span>
          <DialogTitle className="mt-4 text-pretty text-xl font-semibold text-foreground">
            Chúc mừng năm mới 2027!
          </DialogTitle>
          <DialogDescription className="mt-2 text-pretty text-sm/6 text-muted">
            Cảm ơn bạn đã đồng hành cùng Evonhub suốt thời gian qua. Chúc bạn
            một năm mới thật nhiều sức khỏe, học gì cũng vào và code gì cũng
            chạy!
          </DialogDescription>
        </DialogHeader>
        <div className="mt-5 flex gap-3 rounded-xl border border-primary/20 bg-primary/5 p-4">
          <Sparkles
            className="mt-0.5 size-5 shrink-0 text-primary"
            aria-hidden
          />
          <p className="text-pretty text-sm/6 text-foreground">
            Trong năm 2027, Evonhub sẽ ra mắt{" "}
            <span className="font-semibold">các khóa học mới</span>. Cùng đón
            chờ nhé!
          </p>
        </div>
        <Button
          variant="primary"
          size="lg"
          onClick={handleClose}
          className="mt-5 w-full font-semibold"
        >
          Cùng đón chờ
        </Button>
      </DialogContent>
    </Dialog>
  );
}
