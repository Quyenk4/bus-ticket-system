# 11-traceability.md: Ma trận Truy vết Yêu cầu (Requirement Traceability Matrix)

| Mã Yêu cầu | Nội dung Yêu cầu | Thành phần mã nguồn liên quan | Kịch bản kiểm thử | Trạng thái |
| :--- | :--- | :--- | :--- | :--- |
| BT-TICKET-01 | Định nghĩa trạng thái vé và mã hóa nhãn tiếng Việt | `TicketStatus.java`, `TicketServiceImpl.mapStatusLabel` | `TicketServiceTest.generateTickets_Success` | Hoàn thành |
| BT-TICKET-02 | Ràng buộc Soát vé theo trạng thái Chuyến xe | `TicketServiceImpl.checkInTicket` | `TicketServiceTest.checkInTicket_TripScheduled_ThrowsException` | Hoàn thành |
| BT-TICKET-03 | Kiểm soát thời gian soát vé sớm (120 phút) | `TicketServiceImpl.checkInTicket` | `TicketServiceTest.checkInTicket_TooEarly_ThrowsException` | Hoàn thành |
| BT-TICKET-04 | Hủy vé không giải phóng ghế và hoàn tiền | `TicketServiceImpl.cancelTicket` | `TicketServiceTest.cancelTicket_Success` | Hoàn thành |
| BT-TICKET-05 | Sinh mã vé duy nhất an toàn dưới xung đột tải cao | `TicketServiceImpl.generateUniqueTicketCode` | `TicketServiceTest.generateTickets_RetrySafeCodeGeneration` | Hoàn thành |
| BT-TICKET-06 | Mã hóa QR payload offline đầy đủ tham số | `TicketServiceImpl.generateTicketsForBooking` | `TicketServiceTest.generateTickets_Success` | Hoàn thành |
| BT-TICKET-07 | Tích hợp xuất vé tự động đồng bộ trong Payment | `PaymentServiceImpl.confirmCounterPayment` | Integration manual checks / `TicketServiceTest.generateTickets_Success` | Hoàn thành |
| BT-TICKET-08 | Ràng buộc xuất vé trên trạng thái Booking | `TicketServiceImpl.generateTicketsForBooking` | `TicketServiceTest.generateTickets_BookingPendingPayment_ThrowsException`, v.v. | Hoàn thành |
| BT-TICKET-09 | Phân quyền vai trò an toàn trên REST Controller | `TicketController.java` | `BT-TICKET-TC-05` (Blackbox Security check) | Hoàn thành |
