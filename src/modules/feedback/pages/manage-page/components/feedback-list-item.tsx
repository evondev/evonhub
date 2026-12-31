import { Button } from "@/components/ui/button";
import { UserAvatar } from "@/shared/components/common";
import { formatFullDateTime, timeAgo } from "@/shared/utils";
import { Mail, Trash2 } from "lucide-react";
import Link from "next/link";
import { FeedbackRow } from "../../../types";
import { FeedbackAnswer } from "./feedback-answer";

interface FeedbackListItemProps {
  feedback: FeedbackRow;
  onDelete: (feedback: FeedbackRow) => void;
}

/**
 * Ai gửi · bao lâu trước · muốn học gì trên YouTube, rồi các câu đợt cũ (đóng web,
 * khoá học, tiếng Anh, AI / vibe coding, tính năng)
 */
export function FeedbackListItem({
  feedback,
  onDelete,
}: FeedbackListItemProps) {
  const avatar = (
    <UserAvatar
      name={feedback.userName}
      avatar={feedback.userAvatar}
      className="size-9"
    />
  );

  return (
    <li className="flex gap-3 border-b border-border px-4 py-4 last:border-0 sm:px-5">
      {feedback.userProfileHref && (
        <Link
          href={feedback.userProfileHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Xem trang cá nhân của ${feedback.userName}`}
          className="h-fit shrink-0 rounded-full transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
        >
          {avatar}
        </Link>
      )}
      {!feedback.userProfileHref && <div className="shrink-0">{avatar}</div>}
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <p className="min-w-0 flex-1 truncate text-sm font-medium text-foreground">
            {feedback.userName}
          </p>
          <time
            dateTime={feedback.createdAt}
            title={formatFullDateTime(feedback.createdAt)}
            className="shrink-0 text-xs tabular-nums text-muted"
          >
            {timeAgo(feedback.createdAt)}
          </time>
          {feedback.emailComposeHref && (
            <Button
              asChild
              variant="ghost"
              size="icon"
              className="-my-2 size-8 shrink-0 rounded-lg hover:text-primary"
            >
              <Link
                href={feedback.emailComposeHref}
                aria-label={`Gửi email cho ${feedback.userName}`}
                title="Gửi email cho người này"
              >
                <Mail className="size-4" />
              </Link>
            </Button>
          )}
          <Button
            variant="ghost"
            size="icon"
            aria-label={`Xoá góp ý của ${feedback.userName}`}
            title="Xoá góp ý"
            onClick={() => onDelete(feedback)}
            className="-my-2 -mr-2 size-8 shrink-0 rounded-lg hover:text-rose-600"
          >
            <Trash2 className="size-4" />
          </Button>
        </div>
        <div className="mt-2 flex flex-col gap-3">
          {feedback.youtubeWish && (
            <FeedbackAnswer
              label="Muốn học gì trên YouTube"
              content={feedback.youtubeWish}
            />
          )}
          {feedback.keepsLearningAnswer && (
            <FeedbackAnswer
              label="Vẫn học khoá trên YouTube"
              content={feedback.keepsLearningAnswer}
            />
          )}
          {feedback.regretsClosingAnswer && (
            <FeedbackAnswer
              label="Tiếc khi nền tảng đóng"
              content={feedback.regretsClosingAnswer}
            />
          )}
          {feedback.aiYoutubeAnswer && (
            <FeedbackAnswer
              label="Nội dung AI trên YouTube"
              content={feedback.aiYoutubeAnswer}
            />
          )}
          {feedback.closingMessage && (
            <FeedbackAnswer
              label="Lời nhắn gửi Evon"
              content={feedback.closingMessage}
            />
          )}
          {feedback.courseWish && (
            <FeedbackAnswer
              label="Khoá học muốn có"
              content={feedback.courseWish}
            />
          )}
          {feedback.englishAnswer && (
            <FeedbackAnswer
              label="Tiếng Anh giao tiếp"
              content={feedback.englishAnswer}
            />
          )}
          {feedback.aiCourseOpinion && (
            <FeedbackAnswer
              label="Về khoá học AI / vibe coding"
              content={feedback.aiCourseOpinion}
            />
          )}
          {feedback.featureWish && (
            <FeedbackAnswer
              label="Tính năng muốn có"
              content={feedback.featureWish}
            />
          )}
        </div>
      </div>
    </li>
  );
}
