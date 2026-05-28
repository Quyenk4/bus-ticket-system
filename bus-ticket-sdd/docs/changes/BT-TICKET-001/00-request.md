# 00-request.md: Yêu cầu chức năng BT-TICKET-001

## 1. Yêu cầu Nghiệp vụ
Xây dựng nền tảng Quản lý Vé xe điện tử (Ticket Management Foundation) cho hệ thống bán vé xe khách:
- **Vé xe điện tử (Ticket)**: Đại diện cho thẻ lên xe hợp lệ của hành khách được sinh ra tự động ngay sau khi Booking tương ứng đã được thanh toán thành công (`PAID`).
- **Trạng thái Vé (TicketStatus)**:
  - `ISSUED` ("Đã phát hành"): Vé đã được tạo thành công và sẵn sàng để sử dụng.
  - `CHECKED_IN` ("Đã check-in"): Khách hàng đã lên xe, tài xế hoặc phụ xe đã soát vé thành công.
  - `CANCELLED` ("Đã hủy"): Vé đã bị hủy.
- **Quy trình Soát vé (Check-in)**:
  - Chỉ cho phép check-in khi chuyến đi đang ở trạng thái `BOARDING` hoặc `RUNNING`. Từ chối check-in nếu chuyến đi ở trạng thái `SCHEDULED`, `COMPLETED`, hoặc `CANCELLED`.
  - Không cho phép check-in quá sớm (chỉ được phép check-in trong vòng 120 phút trước giờ khởi hành).
- **Quy trình Hủy vé**:
  - Chỉ cho phép hủy vé ở trạng thái mới phát hành (`ISSUED`).
  - Hủy vé KHÔNG tự động hoàn tiền và KHÔNG tự động giải phóng chỗ (Quy trình hoàn tiền nằm trong phạm vi phát triển tương lai).
- **Mã QR vé xe (QR Code)**:
  - Payload dạng chuỗi: `TICKET:{ticketCode}:{bookingCode}:{tripCode}:{seatNumber}` để hỗ trợ kiểm tra soát vé offline.
- **Phân quyền vai trò (Role Authorization)**:
  - Nhân viên soát vé / Tài xế (`DRIVER`): Chỉ được phép xem thông tin vé theo mã code (`GET /api/v1/tickets/code/{code}`) và thực hiện soát vé (`PATCH /api/v1/tickets/{id}/check-in`). Không được phép hủy vé, xem danh sách toàn bộ vé hoặc xem thông tin nhạy cảm khác.
  - Nhân viên quầy (`STAFF`) và Quản trị viên (`ADMIN`): Có toàn quyền quản lý, tìm kiếm, xuất vé thủ công, hủy vé.

## 2. Các Ràng buộc Hệ thống
- **Centralized Labels Mapper**: Chuẩn hóa việc hiển thị trạng thái vé ở tầng hiển thị:
  - `ISSUED` -> "Đã phát hành"
  - `CHECKED_IN` -> "Đã check-in"
  - `CANCELLED` -> "Đã hủy"
- **Transaction Safety**: Đảm bảo việc xuất vé nằm trong cùng phạm vi giao dịch (`@Transactional`) với luồng xác nhận thanh toán (`confirmCounterPayment`). Nếu xuất vé lỗi, giao dịch thanh toán phải rollback để đảm bảo không có trường hợp Booking đã thanh toán mà không xuất được vé.
- **Retry-Safe Generation**: Thuật toán sinh mã vé dạng `TICKET-YYYYMMDD-XXXX` phải đảm bảo an toàn dưới áp lực đồng thời, tự động kiểm tra trùng lặp và thử lại nếu mã đã tồn tại.
- **Default Sorting**: Các API tìm kiếm và danh sách vé phải sắp xếp theo thứ tự ưu tiên: `issuedAt DESC` (Vé phát hành mới nhất), sau đó là `createdAt DESC` (Vé tạo mới nhất).
