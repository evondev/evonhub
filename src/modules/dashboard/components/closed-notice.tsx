import { Button } from "@/components/ui/button";
import { GraduationCap } from "lucide-react";
import Link from "next/link";
import { ClosedNoticeContent } from "../types";

interface ClosedNoticeProps {
  content: ClosedNoticeContent;
}

/** Khối thông báo thay cho phần giới thiệu khóa khi Evonhub không nhận học viên mới */
export function ClosedNotice({ content }: ClosedNoticeProps) {
  return (
    <section className="flex flex-col items-center gap-3 rounded-2xl border border-border bg-surface px-4 py-10 text-center">
      <span className="grid size-12 place-items-center rounded-xl bg-foreground/5 text-muted">
        <GraduationCap className="size-6" aria-hidden />
      </span>
      <div>
        <h2 className="text-balance text-base font-semibold text-foreground">
          {content.title}
        </h2>
        <p className="mx-auto mt-1 max-w-[56ch] text-pretty text-sm text-muted">
          {content.description}
        </p>
      </div>
      {content.action && (
        <Button asChild variant="primary">
          <Link href={content.action.href}>{content.action.label}</Link>
        </Button>
      )}
    </section>
  );
}
