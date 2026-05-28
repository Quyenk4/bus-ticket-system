# 🔍 Traceability Matrix - BT-P1-SEAT-HOLD-AUTO-RELEASE
## Ma trận truy vết nghiệp vụ giải phóng ghế tự động

---

### 1. Bản đồ ma trận truy vết (Traceability Map)

| Mã yêu cầu | Hồ sơ Spec | Thành phần Code | Tệp tin kiểm thử | Báo cáo nghiệm thu |
| :--- | :--- | :--- | :--- | :--- |
| `BT-P1-SEAT-HOLD-AUTO-RELEASE` | `02-spec.md` | `BusTicketBeApplication.java`<br>`BookingRepository.java`<br>`BookingCleanupScheduler.java` | `BookingCleanupSchedulerTest.java` | `12-report.md` |

---

### 2. Điểm kiểm thử tương ứng (Verification Mapping)

*   **cleanupExpiredBookings_ExpiredPendingBooking_ReleasesSeats()**: Xác thực yêu cầu "Tìm đơn hàng pending quá hạn, giải phóng ghế HOLDING về AVAILABLE và chuyển đơn hàng sang EXPIRED".
*   **cleanupExpiredBookings_PaidBooking_IsIgnored()**: Xác thực yêu cầu bảo vệ "Không đụng chạm đơn hàng PAID hay ghế BOOKED".
*   **cleanupExpiredBookings_NoExpiredBookings_DoesNothing()**: Xác thực xử lý danh sách trống an toàn, tránh lỗi Null hay lỗi lặp vô hiệu.
