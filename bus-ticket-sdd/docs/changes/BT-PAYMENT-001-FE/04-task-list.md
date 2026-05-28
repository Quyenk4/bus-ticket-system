# Danh sách công việc triển khai (Implementation Task List)
# Mã Yêu cầu: BT-PAYMENT-001-FE - Quản lý Thanh toán phía Frontend

Dưới đây là danh sách các đầu việc lập trình và kiểm thử cần được hoàn thiện theo đúng trình tự kỹ thuật để đảm bảo tính ổn định và chính xác của tính năng.

---

## 1. Chuẩn bị & Cấu hình cơ sở (Pre-requisites & Core Config)
- [x] Tạo file định nghĩa API client `src/api/paymentApi.js` đầy đủ 5 hàm giao tiếp backend.
- [x] Cập nhật `src/components/internal/InternalSidebar.jsx` thêm mục "Quản lý thanh toán" giữa Booking và Tickets.
- [x] Cấu hình phân quyền Sidebar chỉ hiển thị với vai trò `ADMIN` và `STAFF`.
- [x] Đăng ký Route `/internal/admin/payments` và `/internal/admin/payments/:id` trong `src/App.jsx`.
- [x] Bọc bảo mật Route mới bằng `ProtectedRoute` yêu cầu quyền `['ADMIN', 'STAFF']`.

---

## 2. Phát triển Màn hình danh sách thanh toán (`PaymentListPage.jsx`)
- [x] Tạo khung giao diện Ledger Table theo phong cách thiết kế phẳng hiện đại.
- [x] Xây dựng bộ lọc Applied-Filter đồng bộ các trường (keyword, method, provider, status, date range).
- [x] Triển khai hàm định dạng ngày tháng an toàn: Append giờ `T00:00:00` và `T23:59:59` tránh lệch múi giờ.
- [x] Tích hợp loading skeleton với hiệu ứng `animate-pulse` mô phỏng 5 dòng bảng trống trong quá trình tải API.
- [x] Hoàn thiện phân trang 0-indexed (từ Spring Boot API) sang 1-indexed (ở giao diện hiển thị).
- [x] Tích hợp định dạng tiền tệ VND chuẩn `formatCurrency` không chứa khoảng trắng thừa.

---

## 3. Phát triển Màn hình chi tiết thanh toán (`PaymentDetailPage.jsx`)
- [x] Đọc tham số `:id` giao dịch từ URL.
- [x] Fetch thông tin chi tiết qua API và quản lý trạng thái hiển thị loading spinner.
- [x] Phát triển card banner trạng thái:
  - [x] Xanh lá (`SUCCESS`) đi kèm icon CheckCircle.
  - [x] Đỏ (`FAILED` / `CANCELLED`) đi kèm icon XCircle.
  - [x] Vàng (`PENDING`) đi kèm icon Clock.
- [x] Trình bày thông tin chi tiết giao dịch chuyên nghiệp (Mã giao dịch, Số tiền nổi bật, Phương thức, Đối soát Ref).
- [x] Liên kết thông tin khách hàng và chèn link chuyển hướng sang chi tiết Booking liên đới.

---

## 4. Phát triển Modal & Tích hợp Trang đặt vé (`BookingDetailPage.jsx`)
- [x] Vô hiệu hóa nút thanh toán và hiển thị tooltip `"Booking đã được thanh toán"` nếu booking có trạng thái `PAID`.
- [x] Chặn không cho mở Modal thanh toán dưới mọi hình thức nếu trạng thái booking đã thanh toán.
- [x] Thiết kế modal popup form thanh toán tại quầy chuyên nghiệp.
- [x] Hiện ô nhập mã giao dịch đối soát, chỉ định helper text khuyến nghị nếu phương thức chọn là `BANK_TRANSFER`.
- [x] Cài đặt khóa chống spam double-submit (`submitLoading` early return).
- [x] Bổ sung logic bắt lỗi và ánh xạ exception Việt hóa (`PAYMENT_ALREADY_SUCCESS`, `BOOKING_NOT_PAYABLE`).
- [x] Xử lý cập nhật chuỗi promise: Gọi đồng thời reload booking và reload lịch sử thanh toán trên trang chi tiết booking ngay khi thành công.

---

## 5. Phát triển Lịch sử thanh toán của Booking
- [x] Hiển thị panel danh sách giao dịch ở cột bên phải.
- [x] Viết hàm sort sắp xếp theo `paidAt DESC` và fallback `createdAt DESC`.
- [x] Thiết kế trạng thái rỗng `"Chưa có giao dịch thanh toán"`.

---

## 6. Kiểm định & Đóng gói (Validation & Build)
- [x] Kiểm tra định dạng hiển thị tiền tệ VND đúng ví dụ: `350.000đ`.
- [x] Kiểm tra phản hồi và tải lại trạng thái ghế (`HOLDING` -> `BOOKED`) khi thanh toán CASH.
- [x] Kiểm tra phản hồi và tải lại trạng thái ghế (`HOLDING` -> `BOOKED`) khi thanh toán BANK_TRANSFER.
- [x] Chạy lệnh `npm run build` xác nhận đóng gói thành công không lỗi cú pháp hoặc cảnh báo nghiêm trọng.
