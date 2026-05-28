# 07-test-plan.md: Kế hoạch kiểm thử chi tiết

## 1. Mục tiêu Kiểm thử
Xác thực tính ổn định, chính xác và an toàn của hệ thống Quản lý Thanh toán (Payment Management):
- Đảm bảo xác nhận thanh toán tại quầy hoạt động chính xác với tiền mặt và chuyển khoản.
- Đảm bảo các ràng buộc bảo vệ Booking và TripSeat được thực thi đầy đủ.
- Đảm bảo việc tìm kiếm lịch sử thanh toán hỗ trợ lọc linh động và sắp xếp mới nhất lên đầu tiên.
- Đảm bảo tính toàn vẹn cơ sở dữ liệu khi xảy ra lỗi (Atomic Transaction).

## 2. Phạm vi Kiểm thử (Testing Scope)
- **Kiểm thử API (Integration Testing)**:
  - Xác nhận thanh toán tại quầy (`POST /api/v1/payments/counter-confirm`).
  - Khởi tạo mock VNPay (`POST /api/v1/payments/vnpay/create`).
  - Tra cứu danh sách thanh toán (`GET /api/v1/payments`).
  - Tra cứu theo mã và theo Booking ID (`GET /api/v1/payments/{id}`, `GET /api/v1/payments/booking/{bookingId}`).
- **Kiểm thử biên và các trường hợp lỗi (Negative Testing)**:
  - Thanh toán cho booking đã hủy/hết hạn/đã thanh toán.
  - Thanh toán sai số tiền so với tổng tiền booking.
  - Sử dụng sai phương thức thanh toán đối với quầy.
  - Thao tác chuyển đổi trạng thái ghế khi trạng thái không phải `HOLDING`.
- **Kiểm thử hồi quy (Regression Testing)**:
  - Chạy toàn bộ các ca kiểm thử tự động của hệ thống đặt vé xe, tuyến đường, xe khách, giá vé để đảm bảo không bị lỗi tác động chéo.

## 3. Môi trường Kiểm thử
- **Cơ sở dữ liệu**: SQL Server 2022 (BusTicketDB).
- **Backend**: Spring Boot 3.x chạy trên Java 17.
- **Client**: Kiểm thử trực tiếp bằng Postman, cURL, hoặc công cụ duyệt API Swagger/OpenAPI.
