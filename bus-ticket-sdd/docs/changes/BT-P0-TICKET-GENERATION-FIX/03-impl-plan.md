# 🗺️ Implementation Plan - BT-P0-TICKET-GENERATION-FIX
## Kế hoạch triển khai khắc phục sự cố

---

### 1. Danh sách tệp tin thay đổi (Affected Files)

#### Backend Repositories & Services:
*   **[TicketRepository.java](file:///c:/Doan/bus-ticket-be/src/main/java/com/quyen/bus_ticket_be/repository/TicketRepository.java)**: Khai báo phương thức tìm kiếm tối ưu.
*   **[TicketServiceImpl.java](file:///c:/Doan/bus-ticket-be/src/main/java/com/quyen/bus_ticket_be/service/impl/TicketServiceImpl.java)**: Cập nhật hàm gọi dịch vụ.
*   **[TicketServiceTest.java](file:///c:/Doan/bus-ticket-be/src/test/java/com/quyen/bus_ticket_be/service/TicketServiceTest.java)**: Bổ sung ca kiểm thử idempotency.

---

### 2. Kế hoạch từng bước (Step-by-step execution)

1.  **Bước 1: Khai báo Interface**: Thêm `findByBookingSeatId` vào `TicketRepository.java`.
2.  **Bước 2: Thay thế lệnh gọi**: Cập nhật biểu thức kiểm tra trùng lặp trong `TicketServiceImpl.java`.
3.  **Bước 3: Viết ca kiểm thử tự động**: Xây dựng test case `generateTickets_Idempotent_ReusesExistingTicket` trong `TicketServiceTest.java` để giả lập cơ chế phát hành lại vé.
4.  **Bước 4: Chạy kiểm định chất lượng**: Chạy lệnh `mvn clean test` để kiểm tra độ tương thích và tính ổn định.
