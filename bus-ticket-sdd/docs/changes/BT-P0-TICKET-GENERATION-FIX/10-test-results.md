# 📊 Test Results - BT-P0-TICKET-GENERATION-FIX
## Nhật ký và kết quả chạy kiểm thử tự động

---

### 1. Tóm tắt kết quả (Summary)
*   **Tổng số bài kiểm thử thực thi**: 76
*   **Số bài vượt qua (Passed)**: 76
*   **Số bài thất bại (Failed)**: 0
*   **Số bài gặp lỗi (Errors)**: 0
*   **Trạng thái Build**: 🟢 **BUILD SUCCESS**

---

### 2. Chi tiết thực thi phân hệ Ticket (com.quyen.bus_ticket_be.service.TicketServiceTest)
Tất cả 11 bài kiểm thử tự động trong phân hệ quản lý vé bao gồm bài kiểm thử Idempotency mới (`generateTickets_Idempotent_ReusesExistingTicket`) đều chạy thành công xuất sắc:

```
[INFO] Running com.quyen.bus_ticket_be.service.TicketServiceTest
[INFO] Tests run: 11, Failures: 0, Errors: 0, Skipped: 0, Time elapsed: 0.264 s -- in com.quyen.bus_ticket_be.service.TicketServiceTest
```

#### Các kịch bản kiểm thử đã được chạy:
1.  `generateTickets_Success`: Kiểm tra phát hành vé thành công khi đơn hàng đã thanh toán.
2.  `generateTickets_BookingPendingPayment_ThrowsException`: Chặn phát hành vé khi chưa thanh toán.
3.  `generateTickets_BookingCancelled_ThrowsException`: Chặn phát hành vé khi đơn đã hủy.
4.  `generateTickets_BookingExpired_ThrowsException`: Chặn phát hành vé khi đơn đã hết hạn.
5.  `generateTickets_RetrySafeCodeGeneration`: Kiểm tra sinh mã vé an toàn khi trùng mã ngẫu nhiên.
6.  `generateTickets_Idempotent_ReusesExistingTicket` (Mới): Xác thực khi gọi phát sinh vé lần hai cho cùng một ghế đơn đặt vé, hệ thống tái sử dụng vé cũ và không gọi hàm `save()` để lưu trùng.
7.  `checkInTicket_Success`: Kiểm tra soát vé thành công.
8.  `checkInTicket_TripScheduled_ThrowsException`: Chặn soát vé khi xe chưa đón khách.
9.  `checkInTicket_TooEarly_ThrowsException`: Chặn soát vé quá sớm (trước giờ chạy hơn 120 phút).
10. `cancelTicket_Success`: Nhân viên hủy vé thành công.
11. `cancelTicket_AlreadyCheckedIn_ThrowsException`: Chặn nhân viên hủy vé khi khách đã check-in.
