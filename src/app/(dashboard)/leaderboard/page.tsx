import { LeaderboardPage } from "@/modules/leaderboard/pages";
import { parseLeaderboardPeriod } from "@/modules/leaderboard/utils";
import { IS_CATALOG_ENABLED } from "@/shared/constants/common.constants";
import { notFound } from "next/navigation";

interface LeaderboardPageRootProps {
  searchParams: { period?: string };
}

// Khách vẫn xem được bảng; thẻ của bạn chỉ hiện khi đã đăng nhập
export default function LeaderboardPageRoot({
  searchParams,
}: LeaderboardPageRootProps) {
  // Evonhub ngừng phát triển: không còn bảng xếp hạng
  if (!IS_CATALOG_ENABLED) notFound();

  return <LeaderboardPage period={parseLeaderboardPeriod(searchParams.period)} />;
}
