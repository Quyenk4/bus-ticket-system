# 🛡️ 00 - Safety & Business Integrity (CRITICAL)

Những quy tắc này là lớp bảo vệ cuối cùng để đảm bảo hệ thống không bao giờ sai lệch dữ liệu hoặc gây thất thoát doanh thu.

### 1. 💺 Seat Holding & Ownership Logic
- **Timeout Enforcement:** Trạng thái `HOLDING` bắt buộc phải đi kèm trường `expires_at` (mặc định 10 phút tính từ lúc bắt đầu giữ). Hệ thống phải tự động chuyển ghế về `AVAILABLE` ngay khi hết hạn mà chưa thanh toán thành công.
- **Identity Binding:** Trạng thái `HOLDING` phải được gắn chặt với `user_id` (nếu đã đăng nhập) hoặc `session_id` (nếu là khách vãng lai). 
- **Exclusive Access:** Chỉ duy nhất chủ sở hữu (người đang giữ ghế) mới có quyền thực hiện tiếp bước Thanh toán hoặc yêu cầu Hủy giữ ghế. Mọi yêu cầu từ User khác tác động lên ghế đang ở trạng thái `HOLDING` phải bị từ chối (Reject) ngay tại tầng Service.
- **State Flow Integrity:** Tuyệt đối không cho phép cập nhật trạng thái `BOOKED` mà bỏ qua bước `HOLDING`. Quy trình bắt buộc: `AVAILABLE` -> `HOLDING` -> `BOOKED`.

### 2. ⚡ Concurrency & Locking Mechanism
- **Atomic Operations:** Mọi thao tác thay đổi trạng thái ghế phải được thực hiện trong một `@Transactional` để đảm bảo tính nguyên tử (tất cả thành công hoặc tất cả thất bại).
- **Race Condition Guard:** Để chống lại việc 2 người cùng nhấn một ghế tại cùng một mili giây, hệ thống phải áp dụng:
  - **Optimistic Locking:** Sử dụng trường `@Version` (Hibernate) để kiểm tra phiên bản dữ liệu trước khi update.
  - **Pessimistic Locking:** Trong các trường hợp cần thiết, sử dụng `SELECT ... FOR UPDATE` để khóa dòng dữ liệu tại tầng Database.

### 💳 3. Payment Integrity & Idempotency
- **VNPay Callback Security:** Trạng thái `BOOKED` chỉ được thiết lập SAU KHI verify chữ ký (Signature) thành công và nhận được mã phản hồi giao dịch thành công từ VNPay IPN/Callback.
- **Idempotency Handling:** Backend phải xử lý Idempotent cho Callback từ VNPay. Nếu một đơn hàng (Booking) đã ở trạng thái cuối (`BOOKED` hoặc `CANCELLED`), hệ thống phải bỏ qua mọi request lặp lại từ phía cổng thanh toán để tránh lỗi double booking.
- **Detailed Audit Log:** Bắt buộc ghi nhật ký chi tiết bao gồm: Toàn bộ Request/Response từ VNPay, mã giao dịch, và trạng thái ghế TRƯỚC và SAU khi cập nhật.

### 🗄️ 4. Database Hard-Constraints
- **Physical Guard:** Thiết lập Unique Constraint cho cặp `(trip_id, seat_number)` tại tầng Database. Đây là lớp phòng thủ cuối cùng để ngăn chặn việc đặt trùng ghế ngay cả khi code logic có sai sót.