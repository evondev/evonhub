import { redirect } from "next/navigation";
import { COURSE_YOUTUBE_PLAYLISTS } from "../constants/course-youtube.constants";

/** Khóa đã chuyển lên YouTube thì đẩy sang playlist, khóa khác thì không làm gì */
export function redirectIfCourseOnYoutube(courseSlug: string) {
  const youtubePlaylist = COURSE_YOUTUBE_PLAYLISTS.find(
    (playlist) => playlist.courseSlug === courseSlug,
  );

  if (youtubePlaylist) redirect(youtubePlaylist.playlistUrl);
}
