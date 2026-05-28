# 📋 Task List - BT-P1-SEAT-HOLD-AUTO-RELEASE
## Danh sách tiến độ hoàn thành các tác vụ

*   [x] Kích hoạt cấu hình `@EnableScheduling` trong `BusTicketBeApplication.java`.
*   [x] Khai báo phương thức `findExpiredBookings` trong `BookingRepository.java`.
*   [x] Xây dựng lớp lập lịch `BookingCleanupScheduler.java` chu kỳ 1 phút.
*   [x] Tích hợp cơ chế bảo vệ kép (chỉ hủy đơn `PENDING_PAYMENT`, chỉ giải phóng ghế `HOLDING`, bỏ qua `PAID` và `BOOKED`).
*   [x] Tích hợp ghi nhật ký hệ thống rõ ràng thông tin chi tiết.
*   [x] Xây dựng tệp kiểm thử `BookingCleanupSchedulerTest.java` bao phủ 100% logic.
*   [x] Chạy lệnh `mvn clean test` biên dịch và vượt qua 76/76 bài test thành công.
