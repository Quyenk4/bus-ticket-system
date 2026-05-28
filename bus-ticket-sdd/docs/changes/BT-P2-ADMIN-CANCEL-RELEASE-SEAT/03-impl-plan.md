# 🗺️ Implementation Plan - BT-P2-ADMIN-CANCEL-RELEASE-SEAT
## Kế hoạch triển khai khắc phục nghiệp vụ hủy vé Admin

---

### 1. Danh sách tệp tin thay đổi (Affected Files)

*   **[TicketServiceImpl.java](file:///c:/Doan/bus-ticket-be/src/main/java/com/quyen/bus_ticket_be/service/impl/TicketServiceImpl.java)**: Tích hợp dependency `TripSeatRepository`, nâng cấp logic hủy vé giải phóng ghế và cập nhật Booking.
*   **[TicketServiceTest.java](file:///c:/Doan/bus-ticket-be/src/test/java/com/quyen/bus_ticket_be/service/TicketServiceTest.java)**: Bổ sung mock cho `TripSeatRepository` và 3 ca kiểm thử chi tiết.

---

### 2. Trình tự thực hiện (Execution Steps)

1.  **Bước 1**: Khai báo và tiêm phụ thuộc `TripSeatRepository` vào `TicketServiceImpl.java` thông qua cơ chế tự động của `@RequiredArgsConstructor`.
2.  **Bước 2**: Nâng cấp phương thức `cancelTicket` hỗ trợ:
    *   Chặn hủy vé khi chuyến đi đã kết thúc (`COMPLETED`).
    *   Cập nhật ghế về trống (`AVAILABLE`).
    *   Tính toán trạng thái Booking mới (hủy toàn bộ hay hủy một phần).
3.  **Bước 3**: Cập nhật tệp kiểm thử `TicketServiceTest.java` tương thích với cơ chế lưu trữ mới.
4.  **Bước 4**: Kiểm thử độ ổn định toàn bộ codebase Backend bằng lệnh `mvn clean test`.
