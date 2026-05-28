# 📋 Task List - BT-P0-TICKET-GENERATION-FIX
## Danh sách các đầu việc hoàn thành

*   [x] Khai báo phương thức `Optional<Ticket> findByBookingSeatId(UUID bookingSeatId)` trong `TicketRepository.java`.
*   [x] Thay thế dòng lệnh quét O(N) `ticketRepository.findAll().stream().filter(...)` trong `TicketServiceImpl.java` bằng lệnh tìm kiếm trực tiếp.
*   [x] Giữ nguyên 100% logic nghiệp vụ tạo vé (không đổi định dạng mã vé hay QR code).
*   [x] Bổ sung ca kiểm thử `generateTickets_Idempotent_ReusesExistingTicket` trong `TicketServiceTest.java`.
*   [x] Chạy biên dịch toàn bộ dự án Backend bằng lệnh `mvn clean test` và đạt tỷ lệ vượt qua 100% (76/76 bài test thành công).
