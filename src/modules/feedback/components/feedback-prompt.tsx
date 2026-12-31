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
import { cn } from "@/shared/utils";
import { MessageSquareHeart } from "lucide-react";
import { useFeedbackPrompt } from "../hooks/use-feedback-prompt";
import { FeedbackForm } from "./feedback-form";

interface FeedbackPromptProps {
  className?: string;
}

/**
 * Nút "Góp ý" trên header kèm hộp hỏi muốn học gì trên YouTube. Chưa trả lời đợt này thì
 * hộp tự bật khi vào web, gửi rồi chỉ mở lại bằng nút.
 */
export function FeedbackPrompt({ className }: FeedbackPromptProps) {
  const { isOpen, setIsOpen, handleSubmitted } = useFeedbackPrompt();

  // Mặc định Radix đưa focus vào ô nhập, trên điện thoại bàn phím bật lên che
  // mất câu hỏi. Đưa focus vào khung hộp: Tab vẫn đi tiếp vào form như thường
  function handleOpenAutoFocus(event: Event) {
    event.preventDefault();

    if (event.currentTarget instanceof HTMLElement) {
      event.currentTarget.focus();
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        {/* Nền tím nhạt, chữ tím: nổi hơn các nút xám trên header nhưng không
            át nút chính của trang */}
        <Button
          size="sm"
          title="Bạn muốn học gì trên kênh YouTube của mình?"
          className={cn(
            "shrink-0 border border-primary/20 bg-primary/10 font-semibold text-primary hover:bg-primary/15 max-sm:w-9 max-sm:px-0",
            className,
          )}
        >
          <MessageSquareHeart className="size-4 shrink-0" />
          <span className="max-sm:sr-only">Góp ý</span>
        </Button>
      </DialogTrigger>
      {/* Neo đỉnh, không căn giữa dọc. Bấm ra ngoài không đóng, tránh mất chữ
          đang gõ */}
      <DialogContent
        onInteractOutside={(event) => event.preventDefault()}
        onOpenAutoFocus={handleOpenAutoFocus}
        className="top-16 max-h-[calc(100dvh-5rem)] w-[calc(100%-2rem)] translate-y-0 overflow-y-auto focus:outline-none gap-0 rounded-2xl border-border bg-surface p-6 sm:top-[8vh] sm:max-h-[84vh] sm:rounded-2xl dark:border-border dark:bg-surface"
      >
        <DialogHeader className="pr-10 text-left">
          <DialogTitle className="text-lg font-semibold text-foreground">
            Bạn muốn học gì trên YouTube?
          </DialogTitle>
          <DialogDescription className="mt-2 text-pretty text-sm/6 text-muted">
            Mình đang xây dựng lại nội dung trên kênh YouTube. Bạn muốn học chủ
            đề gì, hay có góp ý gì cho kênh, cứ viết cho mình nhé. Mình đọc hết.
          </DialogDescription>
        </DialogHeader>
        <FeedbackForm
          onSubmitted={handleSubmitted}
          onCancel={() => setIsOpen(false)}
        />
      </DialogContent>
    </Dialog>
  );
}
