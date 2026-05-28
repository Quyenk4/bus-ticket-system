# 07-test-plan.md: Kế hoạch Kiểm thử Hệ thống

## 1. Phương pháp Kiểm thử
- **Kiểm thử tự động (Unit Test / Mockito)**: Phủ toàn bộ các kịch bản logic trong `TicketServiceImpl` nhằm đảm bảo hoạt động nghiệp vụ độc lập chính xác.
- **Kiểm thử tích hợp (Integration Test)**: Xác minh sự đồng bộ giữa Module Payment và Module Ticket trong cùng một giao dịch (Transaction), đảm bảo tính an toàn rollback.

## 2. Kịch bản Kiểm thử Tự động (Phủ trong TicketServiceTest)
1. **generateTickets_Success**: Trạng thái booking `PAID` hợp lệ, xuất vé thành công. Mã QR đúng định dạng `TICKET:{ticketCode}:{bookingCode}:{tripCode}:{seatNumber}`.
2. **generateTickets_BookingPendingPayment_ThrowsException**: Ném ngoại lệ `TICKET_GENERATION_NOT_ALLOWED` nếu booking ở trạng thái `PENDING_PAYMENT`.
3. **generateTickets_BookingCancelled_ThrowsException**: Ném ngoại lệ `TICKET_GENERATION_NOT_ALLOWED` nếu booking ở trạng thái `CANCELLED`.
4. **generateTickets_BookingExpired_ThrowsException**: Ném ngoại lệ `TICKET_GENERATION_NOT_ALLOWED` nếu booking ở trạng thái `EXPIRED`.
5. **generateTickets_RetrySafeCodeGeneration**: Đảm bảo thuật toán sinh mã hoạt động bình thường kể cả khi bị trùng lặp số thứ tự ban đầu nhờ cơ chế loop thử lại.
6. **checkInTicket_Success**: Soát vé thành công trên chuyến xe `BOARDING` trong khoảng thời gian hợp lệ (dưới 120 phút so với giờ chạy).
7. **checkInTicket_TripScheduled_ThrowsException**: Từ chối check-in vì chuyến đi ở trạng thái `SCHEDULED` (ném `TICKET_CHECK_IN_NOT_ALLOWED_BY_TRIP_STATUS`).
8. **checkInTicket_TooEarly_ThrowsException**: Từ chối check-in nếu thời điểm soát vé quá sớm so với giờ chạy hơn 120 phút (ném `TICKET_CHECK_IN_TOO_EARLY`).
9. **cancelTicket_Success**: Nhân viên hủy vé xe ở trạng thái `ISSUED` thành công, lưu lại mốc thời gian `cancelledAt`, không giải phóng chỗ và không hoàn tiền.
10. **cancelTicket_AlreadyCheckedIn_ThrowsException**: Từ chối hủy vé nếu vé đã check-in thành công.
