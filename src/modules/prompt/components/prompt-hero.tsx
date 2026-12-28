import { Button } from "@/components/ui/button";
import { cn } from "@/shared/utils";
import { ArrowDown } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import {
  ACCENT_BACKGROUND,
  ACCENT_TEXT,
  CURSOR_PROMPT_PREVIEW_IMAGE,
  HAIRLINE,
  INK_BODY,
  INK_HEADING,
  INK_MUTED,
  PROMPT_SECTION_ID,
  SERIF_FONT,
} from "../constants";
import { CalloutCard } from "./callout-card";
import { EyebrowLabel } from "./eyebrow-label";

/** Màn đầu: prompt làm gì, đọc trước gì, nút cuộn tới prompt */
export function PromptHero() {
  return (
    <section className="px-6 pb-16 pt-20">
      <div className="mx-auto max-w-3xl space-y-8">
        <EyebrowLabel withRule className={ACCENT_TEXT}>
          Prompt miễn phí · copy dùng ngay
        </EyebrowLabel>

        <h1
          className={cn(
            "text-5xl font-bold leading-[1.08] md:text-6xl",
            SERIF_FONT,
            INK_HEADING,
          )}
        >
          Thả 12 con trỏ
          <br />
          vào trang chủ của bạn
          <span
            className={cn(
              "ml-4 inline-block rounded-md px-3 py-1.5 align-middle font-mono text-xs font-normal tracking-[0.14em] text-white",
              ACCENT_BACKGROUND,
            )}
          >
            /swarm
          </span>
        </h1>

        <p
          className={cn("text-xl italic leading-relaxed", SERIF_FONT, INK_BODY)}
        >
          Một prompt cho agent viết code như Claude Code, Cursor hay Codex: thêm
          route /swarm vào web đang có, nơi 12 con trỏ có tên khoanh vùng, phác
          khung, gõ tiêu đề và dựng lại trang chủ ngay trước mắt người xem.
        </p>

        <div className={cn("border-t", HAIRLINE)} />

        <CalloutCard tone="green" label="Đọc trước khi bắt đầu">
          <p>
            Prompt dài hơn 100 dòng nên không dán vừa một comment YouTube. Mình
            để nguyên văn ở cuối trang, bấm một nút là copy xong.
          </p>
          <p>
            <b className={INK_HEADING}>Trang chủ gốc giữ nguyên.</b> Hiệu ứng
            chỉ chạy ở route mới, không thêm thư viện nào, và agent làm theo
            đúng cấu trúc, quy ước code của dự án bạn.
          </p>
        </CalloutCard>

        <div className="space-y-3 pt-2">
          <Button
            asChild
            size="lg"
            className={cn("text-white hover:opacity-90", ACCENT_BACKGROUND)}
          >
            <Link href={`#${PROMPT_SECTION_ID}`}>
              Lấy prompt
              <ArrowDown aria-hidden className="size-4" />
            </Link>
          </Button>
          <p
            className={cn(
              "font-mono text-[11px] uppercase tracking-[0.14em]",
              INK_MUTED,
            )}
          >
            Không cần đăng ký · không cần email
          </p>
        </div>
      </div>

      <div className="mx-auto mt-16 max-w-4xl">
        <Image
          src={CURSOR_PROMPT_PREVIEW_IMAGE}
          alt="Trang chủ đang được dựng: các con trỏ grid, flex, hook, node khoanh vùng từng khối, một khối đang phác khung kèm dòng JSX phía trên"
          width={1820}
          height={872}
          priority
          sizes="(min-width: 1024px) 56rem, 100vw"
          className={cn("h-auto w-full rounded-2xl border", HAIRLINE)}
        />
      </div>
    </section>
  );
}
