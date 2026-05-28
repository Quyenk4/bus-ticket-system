# 📑 Sources - BT-P0-TICKET-GENERATION-FIX
## Nguồn tham chiếu và tài liệu liên quan

*   **Mã ticket**: `BT-P0-TICKET-GENERATION-FIX`
*   **Mã nguồn Backend**: `com.quyen.bus_ticket_be.repository.TicketRepository`, `com.quyen.bus_ticket_be.service.impl.TicketServiceImpl`
*   **Yêu cầu người dùng**: Tối ưu hóa việc sinh vé cho đơn đặt vé, loại bỏ việc quét tuyến tính O(N) toàn bộ bảng vé gây quá tải bộ nhớ JVM RAM.