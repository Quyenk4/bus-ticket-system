# 🗺️ Implementation Plan - BT-P1-SEAT-HOLD-AUTO-RELEASE
## Kế hoạch thực thi phát triển tính năng giải phóng ghế quá hạn

---

### 1. Danh sách tệp tin ảnh hưởng (Affected Files)

*   **[BusTicketBeApplication.java](file:///c:/Doan/bus-ticket-be/src/main/java/com/quyen/bus_ticket_be/BusTicketBeApplication.java)**: Kích hoạt `@EnableScheduling`.
*   **[BookingRepository.java](file:///c:/Doan/bus-ticket-be/src/main/java/com/quyen/bus_ticket_be/repository/BookingRepository.java)**: Thêm phương thức truy vấn `findExpiredBookings`.
*   **[BookingCleanupScheduler.java](file:///c:/Doan/bus-ticket-be/src/main/java/com/quyen/bus_ticket_be/scheduler/BookingCleanupScheduler.java)**: Lớp dịch vụ nền thực hiện quét dọn.
*   **[BookingCleanupSchedulerTest.java](file:///c:/Doan/bus-ticket-be/src/test/java/com/quyen/bus_ticket_be/scheduler/BookingCleanupSchedulerTest.java)**: Tệp kiểm thử đơn vị.

---

### 2. Trình tự thực hiện (Execution Steps)

1.  **Bước 1**: Kích hoạt `@EnableScheduling` trong `BusTicketBeApplication.java`.
2.  **Bước 2**: Khai báo `findExpiredBookings` JPQL Query trong `BookingRepository.java`.
3.  **Bước 3**: Viết mã nguồn nghiệp vụ `BookingCleanupScheduler.java` với cơ chế bảo vệ kép.
4.  **Bước 4**: Viết mã kiểm thử `BookingCleanupSchedulerTest.java` bao phủ 3 ca kiểm thử chính.
5.  **Bước 5**: Chạy biên dịch và kiểm thử qua `mvn clean test`.
