import { ExplorePage } from "@/modules/course/pages/explore-page/explore-page";
import { ExploreSearchParams } from "@/modules/course/types";
import { parseExploreFilters } from "@/modules/course/utils";
import { IS_CATALOG_ENABLED } from "@/shared/constants/common.constants";
import { notFound } from "next/navigation";

interface ExplorePageRootProps {
  searchParams: ExploreSearchParams;
}

export default function ExplorePageRoot({
  searchParams,
}: ExplorePageRootProps) {
  // Ngừng giới thiệu khóa: không còn danh sách khóa
  if (!IS_CATALOG_ENABLED) notFound();

  return <ExplorePage filters={parseExploreFilters(searchParams)} />;
}
