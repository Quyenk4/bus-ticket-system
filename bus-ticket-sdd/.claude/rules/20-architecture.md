# 🏗️ 20 - Architecture & Key Process Flows

Quy định cấu hình hệ thống và luồng đi của dữ liệu để đạt hiệu năng tối ưu.

### 🛒 Standard Booking Process Flow:
1. User chọn ghế trên giao diện.
2. Backend kiểm tra và thực hiện giữ ghế (`HOLDING` + `user_id` + `expires_at`).
3. Hệ thống tạo URL thanh toán và Redirect người dùng sang cổng VNPay.
4. User thanh toán -> VNPay gửi Callback kết quả về Backend.
5. Backend xác thực chữ ký và cập nhật trạng thái đơn hàng thành `BOOKED`.

### ⏱️ Scheduled Job (Auto-release)
- **Spring Scheduler:** Hệ thống phải cấu hình `@Scheduled` job chạy định kỳ (ví dụ mỗi 1 phút).
- **Mission:** Quét toàn bộ bảng trạng thái ghế, tìm các bản ghi `HOLDING` đã vượt quá `expires_at` để tự động chuyển về `AVAILABLE` và giải phóng quyền sở hữu ghế.

### ⚡ WebSocket Consistency Rules
- **Broadcast Protocol:** WebSocket chỉ dùng để đẩy (push) thông báo thay đổi trạng thái ghế cho toàn bộ Client đang theo dõi. Không được xử lý bất kỳ logic kiểm tra hay lưu trữ nào tại WebSocket Controller.
- **Transaction-Aware:** Chỉ được phép gửi tin nhắn WebSocket **SAU KHI** Transaction trong Database đã thực hiện `commit` thành công. Tuyệt đối không báo "ghế đã giữ" nếu DB bị rollback.

### 🧱 Module Responsibility:
- **SeatService:** Chịu trách nhiệm về sơ đồ ghế, logic giữ/nhả ghế và kiểm tra va chạm.
- **BookingService:** Chịu trách nhiệm tạo đơn hàng, quản lý thông tin khách hàng và lịch sử đặt vé.
- **PaymentService:** Chịu trách nhiệm tạo mã bảo mật, xây dựng URL thanh toán và xác thực kết quả từ VNPay.