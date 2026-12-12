import type { CourseYoutubePlaylist } from "../types";

// Khóa đã lên YouTube miễn phí: bấm vào khóa hay bài học nào của khóa cũng đẩy
// sang playlist. Thêm khóa mới thì thêm một dòng ở đây
export const COURSE_YOUTUBE_PLAYLISTS: CourseYoutubePlaylist[] = [
  {
    courseSlug: "khoa-hoc-typescript-co-ban",
    playlistUrl:
      "https://www.youtube.com/watch?v=moykIEoP0Hw&list=PLOihak1_EMMY",
  },
  {
    courseSlug: "khoa-hoc-reactjs-chuyen-sau",
    playlistUrl:
      "https://www.youtube.com/watch?v=EV55LY1Q_Dk&list=PLN4fa2jbaZZ4",
  },
];
