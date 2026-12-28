import {
  AgentCursorColor,
  AgentCursorColorClasses,
  BuildStateCardItem,
  CalloutTone,
  UsageStepItem,
} from "../types";

// Trang chia sẻ tài nguyên luôn sáng (bộ style resource-page-kit): màu viết
// thẳng bằng hex, không theo token sáng/tối của app.
export const PAGE_BACKGROUND = "bg-[#FAF5F0]";
export const INK_HEADING = "text-[#221F1C]";
export const INK_BODY = "text-[#4A443E]";
export const INK_MUTED = "text-[#6F665C]";
export const HAIRLINE = "border-[#E4DACE]";
export const ACCENT_TEXT = "text-[#C4461F]";
export const ACCENT_BACKGROUND = "bg-[#C4461F]";

export const calloutToneClasses: Record<CalloutTone, string> = {
  green: "bg-[#E9EFE3] border-l-[#6B8C5A]",
  yellow: "bg-[#FBF1D8] border-l-[#D9A93C]",
  pink: "bg-[#FBE8E3] border-l-[#EF6741]",
  plain: "bg-white border-l-[#E4DACE]",
};

export const CURSOR_PROMPT_FILE_NAME = "landingpage-cursors.md";
export const CURSOR_PROMPT_PATH = `/prompts/${CURSOR_PROMPT_FILE_NAME}`;
export const CURSOR_PROMPT_PAGE_PATH = "/prompts/landingpage-cursors";
export const CURSOR_PROMPT_PREVIEW_IMAGE =
  "/prompts/landingpage-cursors-preview.png";
export const PROMPT_SECTION_ID = "prompt";

export const buildStateCards: BuildStateCardItem[] = [
  {
    state: "empty",
    title: "Trống",
    description:
      "Khối ẩn đi nhưng vẫn giữ chỗ, nên lúc nội dung hiện ra trang không bị xô.",
  },
  {
    state: "mark",
    title: "Khoanh vùng",
    description:
      "Con trỏ bay tới góc trên trái rồi kéo một khung nét đứt kèm kích thước, như đang chọn vùng trong Figma.",
  },
  {
    state: "rough",
    title: "Phác khung",
    description:
      "Khung xanh có bốn tay nắm, bên trong là khung xương xám, phía trên hiện dòng JSX mà khối đó đại diện.",
  },
  {
    state: "done",
    title: "Xong",
    description:
      "Nội dung thật hiện lên, hơi mờ rồi nét dần, viền xanh loé lên một nhịp.",
  },
];

export const effectDetails: string[] = [
  "12 con trỏ có tên (grid, flex, hook, prop…) chia ba màu, nhận việc theo nhóm tối đa bốn con mỗi section.",
  "Con trỏ bay theo đường cong, lúc rảnh thì lượn thành đàn quanh khu đang dựng.",
  "Tiêu đề được gõ từng chữ ngay tại chỗ, không xô dòng, giữ nguyên màu nhấn.",
  "Trang tự cuộn theo, dừng khoảng 1,4 giây sau mỗi section cho người xem kịp nhìn.",
  "Bảng log góc dưới phải ghi con trỏ nào dựng khối nào, có nút Skip và Rebuild.",
  "Tắt JavaScript hay bật giảm chuyển động thì trang hiện đầy đủ ngay, không con trỏ nào.",
];

export const usageSteps: UsageStepItem[] = [
  {
    title: "Copy prompt",
    description: "Bấm COPY ở khối bên dưới, hoặc tải nguyên file .md về máy.",
  },
  {
    title: "Mở agent trong dự án",
    description:
      "Claude Code, Cursor, Codex… mở đúng thư mục dự án có trang chủ bạn muốn làm hiệu ứng.",
  },
  {
    title: "Dán prompt và để agent làm",
    description:
      "Agent tự đọc dự án, liệt kê các section, bọc từng khối, rồi mở trình duyệt kiểm tra lại.",
  },
  {
    title: "Mở /swarm",
    description:
      "Xem 12 con trỏ dựng lại trang chủ. Trang chủ gốc vẫn y như cũ.",
  },
];

/** Serif Fraunces, cần biến --font-fraunces do trang gắn lên phần tử gốc */
export const SERIF_FONT = "font-[family-name:var(--font-fraunces)]";

export const agentCursorColorClasses: Record<
  AgentCursorColor,
  AgentCursorColorClasses
> = {
  orange: { arrow: "text-[#C4461F]", tag: "bg-[#C4461F]" },
  violet: { arrow: "text-[#7C3AED]", tag: "bg-[#7C3AED]" },
  ink: { arrow: "text-[#1A1815]", tag: "bg-[#1A1815]" },
};

/** Vị trí bốn tay nắm vuông ở góc khối đang phác khung */
export const CORNER_HANDLE_POSITIONS: string[] = [
  "-left-[4px] -top-[4px]",
  "-right-[4px] -top-[4px]",
  "-bottom-[4px] -left-[4px]",
  "-bottom-[4px] -right-[4px]",
];
