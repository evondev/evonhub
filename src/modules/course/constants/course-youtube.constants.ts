import type { CourseYoutubePlaylist } from "../types";

// Khóa đã lên YouTube miễn phí: bấm vào khóa hay bài học nào của khóa cũng đẩy
// sang playlist, và dashboard liệt kê các khóa này ở đầu trang. Thêm khóa mới
// thì thêm một mục ở đây
export const COURSE_YOUTUBE_PLAYLISTS: CourseYoutubePlaylist[] = [
  {
    courseSlug: "khoa-hoc-typescript-co-ban",
    playlistUrl:
      "https://www.youtube.com/watch?v=moykIEoP0Hw&list=PLOihak1_EMMY",
    title: "TypeScript cơ bản cho người mới",
    description:
      "Nắm vững type, interface, generic để viết JavaScript an toàn hơn.",
    thumbnailUrl: "https://i.ytimg.com/vi/moykIEoP0Hw/maxresdefault.jpg",
  },
  {
    courseSlug: "khoa-hoc-reactjs-chuyen-sau",
    playlistUrl:
      "https://www.youtube.com/watch?v=EV55LY1Q_Dk&list=PLN4fa2jbaZZ4",
    title: "React Master: React chuyên sâu",
    description:
      "Hiểu sâu cách React chạy, tổ chức component và tối ưu hiệu năng.",
    thumbnailUrl: "https://i.ytimg.com/vi/EV55LY1Q_Dk/maxresdefault.jpg",
  },
];
