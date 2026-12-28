"use client";

import { Button } from "@/components/ui/button";
import { Check, Copy } from "lucide-react";
import { useEffect, useState } from "react";

const COPIED_FEEDBACK_MS = 2000;

interface PromptCodeBlockProps {
  /** Nhãn trên thanh đầu khối, ví dụ tên file */
  label: string;
  code: string;
}

/** Khối prompt nền tối, nút COPY đổi thành ĐÃ COPY trong 2 giây */
export function PromptCodeBlock({ label, code }: PromptCodeBlockProps) {
  const [isCopied, setIsCopied] = useState(false);

  useEffect(() => {
    if (!isCopied) return;

    const resetTimer = setTimeout(() => setIsCopied(false), COPIED_FEEDBACK_MS);

    return () => clearTimeout(resetTimer);
  }, [isCopied]);

  async function handleCopy() {
    await navigator.clipboard.writeText(code);
    setIsCopied(true);
  }

  return (
    <div className="overflow-hidden rounded-2xl bg-[#1A1815]">
      <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-3">
        <span className="truncate font-mono text-[11px] uppercase tracking-[0.18em] text-white/45">
          {label}
        </span>
        <Button
          type="button"
          size="sm"
          variant="ghost"
          onClick={handleCopy}
          className="min-w-[7.5rem] shrink-0 border border-white/15 bg-white/5 font-mono text-[11px] tracking-[0.12em] text-white/80 hover:bg-white/10 hover:text-white"
        >
          {isCopied && (
            <Check aria-hidden className="size-3.5 text-[#9BC48A]" />
          )}
          {!isCopied && <Copy aria-hidden className="size-3.5" />}
          <span aria-live="polite">{isCopied ? "ĐÃ COPY" : "COPY"}</span>
        </Button>
      </div>

      <pre
        tabIndex={0}
        className="max-h-[36rem] overflow-y-auto whitespace-pre-wrap break-words px-5 py-5 font-mono text-[13px] leading-relaxed text-[#E8E4DC]"
      >
        {code}
      </pre>
    </div>
  );
}
