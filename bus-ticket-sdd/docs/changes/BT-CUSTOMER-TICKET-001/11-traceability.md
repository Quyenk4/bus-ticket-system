# 11-traceability.md

## Ma trận truy vết yêu cầu (Requirement Traceability Matrix)
- **Yêu cầu Lịch sử đặt vé** -> Được hiện thực hóa bởi `CustomerTicketListResponse`, `CustomerTicketService.getMyTickets`, `CustomerTicketController.getMyTickets` và `CustomerTicketListPage.jsx`.
- **Yêu cầu Chi tiết vé (e-ticket & QR)** -> Được hiện thực hóa bởi `CustomerTicketDetailResponse`, `CustomerTicketService.getMyTicketDetail`, `CustomerTicketController.getMyTicketDetail` và `CustomerTicketDetailPage.jsx`.
- **Yêu cầu Kiểm tra quyền sở hữu (403)** -> Triển khai tại `CustomerTicketServiceImpl.getMyTicketDetail` thông qua đối chiếu `customerId` và thể hiện qua `CustomerTicketDetailPage.jsx`.
- **Yêu cầu an toàn tài xế** -> Loại bỏ hoàn toàn các thông tin nhạy cảm trong DTO.
