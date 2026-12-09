# Evonhub ngừng phát triển: ẩn trang chủ, ẩn mọi khóa, banner thông báo

Evonhub sắp ngừng phát triển. Các khóa của **Evondev** sẽ sớm ngưng trên Evonhub, chuyển dần lên Udemy (FREE)
và YouTube. Khóa của **Rachelizmarvel** vẫn học bình thường cho người đã có khóa.

Kết quả mong muốn:
- Vào `/` thì bị đẩy sang `/dashboard`. Landing không còn ai thấy.
- Dashboard có một banner luôn hiện, chữ chạy ngang, báo tin trên.
- Trên web **không còn khóa nào được giới thiệu**, không còn nút đăng ký khóa. Người đã có khóa đăng nhập
  vào thì vẫn học được khóa của mình như cũ.

**Cách làm:** giống đợt free-only, dùng một cờ `IS_CATALOG_ENABLED = false`. Không xóa code, không xóa dữ
liệu. Muốn mở lại thì bật cờ.

## Trạng thái (2026-12-09)

Giai đoạn 1 đã code xong trên nhánh `feat/sunset`, chưa commit. Bro đã chốt: ẩn luôn video, giữ luyện phỏng
vấn, banner hiện mọi trang. Những câu chưa trả lời thì làm theo mặc định:
- "Nút đăng ký" = nút đăng ký khóa. Tạo tài khoản (Sign up) vẫn mở.
- Banner chưa có link YouTube, Udemy, chỉ có chữ. Cuộn trang thì banner trôi theo.
- Người đã có khóa Evondev vẫn học như cũ, chờ giai đoạn 2.
- Hộp giới thiệu video "Có AI rồi..." đã tắt.
- Bổ sung sau: ẩn luôn bảng xếp hạng (`/leaderboard`, trang nhà `/house/...`, panel "Tuần này" trên
  dashboard) và Evon nói tiếng Anh (`/evon-english`), cùng cờ `IS_CATALOG_ENABLED`.

Làm khác plan:
- Link khóa trong luồng hoạt động (`activity/utils`) không sửa: trang đó chỉ admin xem, admin vẫn mở được mọi
  khóa.
- `/course/<khóa chưa có>` hiện trang "Không tìm thấy" (có `noindex`) nhưng mã HTTP là 200, vì trang stream
  qua Suspense. Các khóa bị ẩn trước giờ cũng vậy.
- Người đã mua video trả phí cũng không xem lại được video đó nữa (cả `/videos` lẫn `/video/<slug>` đều 404).

## Hiện trạng (đã rà code)

- `/` là `src/app/(marketing)/page.tsx`, render `LandingPage`. Chưa có redirect nào.
- Dashboard (`src/modules/dashboard/`) chia hai kiểu:
  - `OutsiderDashboard` (khách, hoặc đã đăng nhập mà chưa có khóa): hero có số liệu, lộ trình, danh sách
    khóa, cảm nhận học viên. Toàn là giới thiệu khóa.
  - `LearnerDashboard` (đã có khóa): hero "học tiếp", các khóa đang học, video ngắn, rồi **cũng** có lộ
    trình, danh sách khóa, cảm nhận.
  - Cả hai gọi `fetchCourses` lấy catalog trong `learner-overview.tsx` và `outsider-overview.tsx`.
- Nút "Hốt ngay" ở trang chi tiết khóa (`course-buy-button.tsx`) gọi `handleEnrollFree`
  (`src/modules/course/actions/index.ts:290`), thêm khóa thẳng vào `user.courses`.
- Header là `fixed top-0`, sidebar `fixed inset-y-4`. Một banner dính trên cùng màn hình sẽ phải dời cả
  hai, nên plan này đặt banner trong vùng nội dung (xem mục 3).
- Tailwind đã có keyframe `marquee` (dùng cho dải cảm nhận học viên), dùng lại được.
- Phân biệt khóa Evondev và khóa Rachel: theo `course.author` (ref `User`). Giai đoạn 1 **chưa cần** phân
  biệt, vì ẩn hết khóa với mọi người.

## Giai đoạn 1: làm ngay

### 1. Cờ và chữ thông báo

- [ ] `src/shared/constants/common.constants.tsx`: thêm `IS_CATALOG_ENABLED = false`, có comment như
  `IS_PAYMENT_ENABLED`.
- [ ] `src/modules/announcement/constants/index.ts`: thêm chữ banner (và link YouTube, Udemy nếu bro gửi):

  > Nền tảng Evonhub sẽ sớm ngưng hoạt động các khóa học của Evondev. Các khóa học sẽ được upload dần lên
  > Udemy (FREE) và YouTube để các bạn tiện học hơn.

### 2. Ẩn trang chủ

- [ ] `src/app/(marketing)/page.tsx`: cờ tắt thì `redirect(DASHBOARD_PATH)`. `redirect()` của Next trả 307
  (tạm thời), trình duyệt không nhớ, sau này bật lại landing là chạy ngay.
- [ ] Không cần sửa các link `href="/"` (logo trang khóa tài khoản, nút "Về trang chủ" ở 404): đi qua `/`
  rồi cũng tới dashboard. Muốn gọn thì đổi sang `DASHBOARD_PATH`.

### 3. Banner chữ chạy ở dashboard

- [ ] Component mới `src/modules/announcement/components/sunset-banner.tsx`, export qua `index.ts`.
  - Không có nút tắt: luôn hiện.
  - Chữ chạy ngang bằng animation `marquee` có sẵn. Nhân đôi đoạn chữ để chạy liền không bị hở.
  - `motion-reduce`: đứng yên, chữ xuống dòng bình thường. Đoạn chữ thứ hai có `aria-hidden` để trình đọc
    màn hình chỉ đọc một lần.
  - Có icon loa từ `lucide-react` (`Megaphone`), màu nhấn kiểu cảnh báo nhẹ, hợp cả sáng lẫn tối.
  - Có link YouTube, Udemy (mở tab mới) nếu bro có link.
- [ ] Đặt ở đâu (đề xuất): trong `src/app/(dashboard)/layout.tsx`, đầu `<section>`, trên `{children}`. Tức
  là mọi trang trong app đều thấy, **trừ trang học bài** (đang xem video thì không chen chữ chạy).
  - Nằm trong vùng nội dung nên không đụng header và sidebar đang `fixed`. Cuộn xuống thì banner cuộn đi.
  - Nếu bro muốn banner dính trên cùng màn hình cả khi cuộn: phải dời header, sidebar, `Main` xuống bằng
    chiều cao banner. Làm được nhưng đụng nhiều chỗ hơn.
  - Nếu bro chỉ muốn ở trang `/dashboard`: đặt trong `DashboardPage` thay vì layout.
- [ ] Hộp `FeatureAnnouncementDialog` (đang giới thiệu video "Có AI rồi...") vẫn giữ, hay tắt luôn cho đỡ
  hai thông báo cùng lúc. Đề xuất: tắt.

### 4. Dashboard: bỏ hết phần giới thiệu khóa

Khi cờ tắt:
- [ ] `learner-overview.tsx`, `outsider-overview.tsx`: không gọi `fetchCourses` cho catalog nữa.
- [ ] `LearnerDashboard`: giữ hero học tiếp, các khóa đang học, panel "Tuần này". Bỏ lộ trình, danh sách
  khóa, cảm nhận học viên. Khối video ngắn tuỳ câu hỏi ở cuối.
- [ ] Người chưa có khóa (khách, hoặc đã đăng nhập mà chưa có khóa): thay `OutsiderDashboard` bằng một màn
  trống đơn giản, ví dụ "Evonhub không nhận học viên mới. Đã có khóa thì đăng nhập để học tiếp" + nút đăng
  nhập (khách) + link YouTube, Udemy. Không hiện khóa nào.
- [ ] Người có khóa nhưng đã học xong hết: dashboard chỉ còn banner và panel. Cần thêm một link "Vào khu vực
  học tập" (`/study`) để vẫn học lại được.

### 5. Ẩn các trang và lối dẫn tới khóa

| Chỗ | Khi cờ tắt |
|---|---|
| `/explore` | `notFound()` |
| Sidebar và thanh dưới mobile: "Danh sách khóa học" | Bỏ khỏi `menuLinks` (lọc theo cờ, giống mục chat) |
| `/course/[slug]` | Ai chưa có khóa (và không phải admin hay tác giả khóa) thì `notFound()`. Có khóa thì giữ, nút là "Vào học" |
| Link "Tất cả khóa học" ở đầu trang chi tiết khóa (`course-details-header.tsx`) | Trỏ về `/study` |
| `/101` (trang "Khóa học Coaching Online 101") | `notFound()` |
| Link tới `/course/...` trong luồng hoạt động (`activity/utils`) | Người xem chưa có khóa bấm vào sẽ ra 404. Bỏ link, chỉ để chữ |

Không đụng: `/study`, trang học bài, bình luận, đánh giá, bảng xếp hạng, trang cá nhân. Đây là phần học
viên đang dùng.

### 6. Chặn ở server

- [ ] `handleEnrollFree`: cờ tắt thì trả lỗi "Evonhub không nhận đăng ký khóa mới" ngay đầu hàm. Ẩn nút
  thôi chưa đủ, vì server action vẫn gọi thẳng được.
- [ ] `handleEnrollCourse` đã chặn sẵn từ đợt free-only.
- [ ] Admin vẫn tự thêm khóa cho học viên được (trang quản lý thành viên), để xử lý trường hợp riêng.

### 7. Kiểm tra trước khi push

- [ ] `npm run lint`, `npm run build` qua.
- [ ] Vào `/` (chưa đăng nhập và đã đăng nhập) → về `/dashboard`.
- [ ] Khách: thấy banner + màn trống, không thấy khóa nào.
- [ ] Học viên có khóa Rachel: thấy banner, học tiếp được, `/study` đủ khóa.
- [ ] Gõ tay `/explore`, `/course/<khóa chưa có>` → 404. `/course/<khóa đã có>` → "Vào học".
- [ ] Bật "giảm chuyển động" trong hệ điều hành → chữ banner đứng yên.
- [ ] Giao diện sáng, tối, mobile.

## Giai đoạn 2: bro tự làm, không cần code

Khi khóa Evondev đã lên Udemy, YouTube hết, bro tự ẩn toàn bộ khóa trong trang quản lý khóa. Không làm phần
chặn theo `course.author` nữa. Lúc đó nhớ đổi chữ banner (`SUNSET_BANNER_MESSAGE` trong
`src/modules/announcement/constants/index.ts`) từ "sẽ sớm ngưng" sang "đã ngưng".

## Câu hỏi cho bro

1. **"Không còn nút đăng ký"** là nút đăng ký khóa học, hay cả nút **đăng ký tài khoản** (Sign up)? Nếu cả
   tài khoản: ẩn link Sign up, `/sign-up` đẩy về `/sign-in`, và tắt sign-up trong Clerk dashboard (chỗ này
   bro tự bật).
2. **Video ngắn** (`/videos`, khối video ở dashboard) là nội dung của Evondev. Ẩn luôn hay giữ?
3. **Luyện phỏng vấn** (`/interview`): giữ cho người đã có khóa, hay ẩn?
4. Banner đặt **mọi trang trong app** (đề xuất) hay **chỉ trang `/dashboard`**? Cuộn trang thì banner cuộn
   theo (đề xuất) hay dính trên cùng?
5. Có link kênh YouTube, link Udemy để gắn vào banner không?
6. Trong lúc chờ giai đoạn 2, người đã có khóa Evondev **vẫn học được** như bây giờ, đúng ý bro không?
