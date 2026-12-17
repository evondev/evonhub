import { LeaderboardPage } from "@/modules/leaderboard/pages";
import { parseLeaderboardPeriod } from "@/modules/leaderboard/utils";
import { IS_COMMUNITY_ENABLED } from "@/shared/constants/common.constants";
import { notFound } from "next/navigation";

interface LeaderboardPageRootProps {
  searchParams: { period?: string };
}

// Khách vẫn xem được bảng; thẻ của bạn chỉ hiện khi đã đăng nhập
export default function LeaderboardPageRoot({
  searchParams,
}: LeaderboardPageRootProps) {
  // Tắt phần cộng đồng: không còn bảng xếp hạng
  if (!IS_COMMUNITY_ENABLED) notFound();

  return <LeaderboardPage period={parseLeaderboardPeriod(searchParams.period)} />;
}
