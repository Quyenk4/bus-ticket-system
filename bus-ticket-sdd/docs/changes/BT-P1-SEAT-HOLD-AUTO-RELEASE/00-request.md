# 📝 Request - BT-P1-SEAT-HOLD-AUTO-RELEASE
## Tự động giải phóng đơn hàng quá hạn và ghế đang giữ (Auto-Release Held Seats Scheduler)

---

### 1. Nguồn yêu cầu (Request Source)
*   **Mã số**: `BT-P1-SEAT-HOLD-AUTO-RELEASE`
*   **Người yêu cầu**: Khách hàng / Hệ thống Kiểm định Kiến trúc
*   **Độ ưu tiên**: 🔴 **P1 (High)**

---

### 2. Mô tả vấn đề (Problem Statement)
Khi khách hàng chọn giữ ghế trực tuyến và chuyển hướng sang cổng thanh toán VNPay nhưng sau đó bỏ dở (abandoned checkout), các ghế này vẫn ở trạng thái `HOLDING` vô thời hạn trong cơ sở dữ liệu.
*   **Vấn đề**: Việc giam lỏng tài nguyên ghế này khiến nhà xe mất đi doanh thu tiềm năng từ các khách hàng khác, làm tê liệt hệ thống bán vé sau một thời gian ngắn vận hành.

---

### 3. Yêu cầu chi tiết (Detailed Requirements)
1.  Kích hoạt tính năng lập lịch tự động (`@EnableScheduling`) trong Spring Boot.
2.  Bổ sung phương thức truy vấn `findExpiredBookings` trong `BookingRepository` để quét các đơn đặt vé ở trạng thái `PENDING_PAYMENT` có thời điểm hết hạn (`expiresAt`) trước thời điểm hiện tại.
3.  Xây dựng tác vụ nền `BookingCleanupScheduler` chạy chu kỳ **mỗi 1 phút**:
    *   Quét và thu hồi các đơn hàng quá hạn chưa thanh toán.
    *   Cập nhật trạng thái Booking từ `PENDING_PAYMENT` sang `EXPIRED`.
    *   Giải phóng trạng thái ghế `TripSeat` từ `HOLDING` về lại `AVAILABLE`.
    *   Tuyệt đối không đụng chạm đến các đơn hàng đã thanh toán (`PAID`) hoặc các ghế đã đặt (`BOOKED`).
4.  Đảm bảo tính **idempotent**: Lệnh chạy nhiều lần phải an toàn tuyệt đối, không gây sai lệch dữ liệu.
5.  Ghi nhật ký hệ thống chi tiết (mã đơn hàng, số ghế được giải phóng thành công).
6.  Xây dựng đầy đủ bộ kiểm thử tự động kiểm soát chất lượng.
