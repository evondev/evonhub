# Evonhub chỉ còn khóa miễn phí: ẩn toàn bộ mua bán

Từ 2026-12, Evonhub chỉ có khóa **miễn phí**, không mua bán gì. Các khóa có phí bro đã tự ẩn. Việc còn lại:
ẩn mọi trang và mọi lối dẫn tới thanh toán, chặn tạo đơn ở server, tắt email và cron nhắc đơn.

**Cách làm:** dùng một cờ `IS_PAYMENT_ENABLED = false`, giống cách `IS_CHAT_ENABLED` đang ẩn trang chat.
Không xóa code, không xóa dữ liệu đơn hàng. Sau này muốn bán lại thì bật cờ lên là xong.

## Trạng thái (2026-12-04)

Code đã làm xong trên nhánh `feat/free-only`, chưa commit. Mục 1–5 đã xong, chỉ còn mục 6 (bro tự làm).
Có hai chỗ làm khác plan:
- **Trang preview** (`/my-orders-preview`, `/order-preview`, `/order-manage-preview`) vốn đã 404 ngoài
  production nên không sửa.
- **Không viết script huỷ đơn mới.** Webhook chỉ mở khóa cho đơn còn `PENDING`, nên huỷ đơn ngay thì ai
  chuyển tiền muộn sẽ mất tiền. Thay vào đó: đợi 24h (không còn đơn mới nào được tạo), rồi chạy script có
  sẵn `scripts/expire-stale-orders.mjs`. Script đã được bổ sung phần in các đơn chuyển thiếu tiền, để
  xử lý tay.
- Form sửa khóa: không ẩn cả phần mà giữ lại ô "Khóa học miễn phí", để admin còn đổi khóa cũ sang free.

## Hiện trạng (đã rà code)

- **Nhận khóa free không đi qua đơn hàng.** `handleEnrollFree` (`src/modules/course/actions/index.ts:285`)
  thêm khóa thẳng vào `user.courses`. Nên ẩn hết trang đơn hàng thì khóa free vẫn chạy bình thường.
- **Chữ trên landing đang sai.** `src/modules/landing/constants/index.ts` vẫn ghi "bấm đăng ký là có đơn 0đ,
  đơn được duyệt thì khóa vào Khu vực học tập". Thực tế bấm là có khóa ngay.
- **Có 2 kiểu thanh toán:** SePay (quét QR, webhook tự duyệt) và Manual (khóa của chuyên gia, khách chuyển
  thẳng cho chuyên gia). Cả hai cùng tạo đơn qua `handleEnrollCourse` (dòng 346).
- **Video trả phí** cũng dùng chung luồng mua (`video-buy-card.tsx`, `video-locked-view.tsx`).

## Những chỗ cần đụng

### 1. Cờ chung

- [x] Thêm `IS_PAYMENT_ENABLED = false` vào `src/shared/constants/common.constants.tsx`, cạnh `IS_CHAT_ENABLED`.

### 2. Trang người dùng: trả 404 khi cờ tắt

Mỗi `page.tsx` thêm `if (!IS_PAYMENT_ENABLED) notFound();` giống `chat/page.tsx`.

| Route | Là gì |
|---|---|
| `/how-to-buy` | Hướng dẫn mua khóa |
| `/coupons` | Săn mã giảm giá (menu đã comment, nhưng route vẫn vào được) |
| `/my-orders` | Đơn hàng của tôi |
| `/order/[orderId]` | Chi tiết đơn, QR thanh toán |
| `/my-orders-preview`, `/order-preview`, `/order-manage-preview` | Trang preview giao diện |

### 3. Lối dẫn tới thanh toán trong giao diện

- [x] **Header:** bỏ mục "Đơn hàng của tôi" (`src/shared/components/common/header.tsx:26`, `:131`).
- [x] **Landing:**
  - bỏ section `LandingPurchaseSteps` (có nút dẫn tới `/how-to-buy`)
  - bỏ link "Hướng dẫn mua khóa" ở footer (`landing/constants/index.ts:299`)
  - viết lại các card/FAQ nhắc tới khóa trả phí, QR, chuyển khoản, đơn 0đ (dòng ~160–275). Chữ mới chỉ nói
    "miễn phí, bấm đăng ký là học ngay". Không nhắc tới giá, mua hay gói.
- [x] **Trang chi tiết khóa học:** khóa có giá thì `CourseBuyButton` đang hiện nút mua ("Liên hệ" hoặc chữ admin
  đặt). Khi cờ tắt, đổi thành nút disabled "Chưa mở đăng ký". Ẩn giá và ô mã giảm giá (`course-buy-price.tsx`,
  `course-buy-card.tsx`, `course-buy-bar.tsx`). Phòng khi một khóa có phí lỡ hiện lại.
- [x] **Trang video trả phí:** `VideoBuyCard` và dòng "Mua video để xem..." xử lý giống trên.
- [x] **Thẻ khóa học, thẻ video** (`course-price.tsx`, `video-card.tsx`): khi cờ tắt thì không hiện số tiền.
- [x] **Hook `use-course-purchase.ts`:** bỏ phần đọc `?appliedCoupon=` và gọi `handleCheckCoupon` khi cờ tắt.

### 4. Chặn ở server (quan trọng nhất)

Ẩn nút thôi thì chưa đủ, vì server action vẫn gọi thẳng được.

- [x] `handleEnrollCourse`: cờ tắt thì trả về `{ error: "Evonhub hiện chỉ có khóa miễn phí" }` ngay đầu hàm,
  trước khi tạo đơn hay gửi email. Chặn được cả SePay lẫn Manual, cả khóa lẫn video.
- [x] `handleCheckCoupon`: cờ tắt thì trả `undefined`.
- [x] `/api/cron/order-reminder`: cờ tắt thì trả `{ success: true, skipped: true }`, không gửi email nhắc.
- [x] **Không đụng** `/api/webhook/sepay`: lỡ ai còn chuyển tiền cho đơn cũ thì vẫn ghi nhận và mở khóa
  cho họ, không để họ mất tiền mà không có khóa.

### 5. Admin

- [x] Giữ trang `/admin/order/manage` để tra lại lịch sử đơn (chỉ admin và chuyên gia thấy).
- [x] Ẩn trang coupon admin (`/admin/coupon/*`) và tab coupon trong nav admin, vì không còn chỗ dùng.
- [x] Phần "Giá" trong form sửa khóa học (`course-pricing-section.tsx`): khi cờ tắt thì ẩn, khóa mới
  mặc định `free: true, price: 0`.

### 6. Dữ liệu và dịch vụ ngoài (bro tự làm, code không làm thay được)

- [ ] Sau khi deploy 24h: chạy `node scripts/expire-stale-orders.mjs` (chạy thử, chỉ in số liệu), rồi chạy
  thêm `--apply` để ghi thật. Đơn chuyển thiếu tiền nào được in ra thì xử lý tay.
- [ ] Tắt lịch gọi `/api/cron/order-reminder` ở nơi đang chạy cron (không nằm trong repo).
- [ ] Xem lại phía SePay: có giữ webhook hay tài khoản nhận tiền không (xem mục 4).
- [ ] Rà lại các khóa của **chuyên gia**: còn khóa nào có giá mà chưa ẩn thì ẩn nốt.

## Thứ tự làm

1. Cờ + chặn server (mục 1, 4). Làm xong là không ai tạo được đơn mới nữa, kể cả khi giao diện còn sót.
2. Trả 404 cho các route (mục 2).
3. Header, landing, trang khóa, trang video (mục 3).
4. Admin (mục 5).
5. Script huỷ đơn pending, tắt cron ngoài (mục 6).
6. `npm run lint`, `npm run build`, chạy dev rồi kiểm tra tay: vào 6 route ở mục 2 đều 404; khóa free
   bấm "Hốt ngay" vẫn có khóa; header không còn "Đơn hàng của tôi"; landing không còn chữ mua, giá, QR.

## Cần bro chốt

| Câu hỏi | Đề xuất | Lý do |
|---|---|---|
| Học viên cũ đã mua muốn xem lại đơn của mình | **Ẩn luôn** `/my-orders` | Khóa đã mua vẫn nằm trong Khu vực học tập. Ai cần hóa đơn thì nhắn admin, admin tra ở trang quản lý |
| Video trả phí | **Ẩn giống khóa có phí** (bro ẩn trong admin hoặc đổi sang free) | Plan này chỉ chặn được nút mua, video vẫn hiện trên danh sách với ổ khóa |
| Webhook SePay | **Giữ** đến khi hết đơn pending cũ rồi mới tắt bên SePay | Tránh trường hợp khách chuyển tiền mà không được mở khóa |
| Xóa hẳn code thanh toán | **Không**, chỉ tắt bằng cờ | Dễ bật lại, ít rủi ro làm vỡ phần khác |
