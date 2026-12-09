import { VideoListPage } from "@/modules/course/pages";
import type { VideoListSearchParams } from "@/modules/course/types";
import {
  parseVideoListFilters,
  parseVideoListView,
} from "@/modules/course/utils/video-list.utils";
import { Metadata } from "next";
import { IS_CATALOG_ENABLED } from "@/shared/constants/common.constants";
import { notFound } from "next/navigation";

interface VideoListRouteProps {
  searchParams: VideoListSearchParams;
}

export const metadata: Metadata = {
  title: "Video",
  description: "Video ngắn chia sẻ kiến thức lập trình, có video miễn phí xem ngay không cần đăng nhập.",
};

export default function VideoListRoute({ searchParams }: VideoListRouteProps) {
  // Video là nội dung Evondev, ẩn cùng danh sách khóa
  if (!IS_CATALOG_ENABLED) notFound();

  return (
    <VideoListPage
      filters={parseVideoListFilters(searchParams)}
      view={parseVideoListView(searchParams)}
    />
  );
}
