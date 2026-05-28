# 📊 Test Results - BT-P2-ADMIN-CANCEL-RELEASE-SEAT
## Nhật ký thực thi kiểm thử phân hệ hủy vé Admin giải phóng ghế trống

---

### 1. Tóm tắt kết quả (Summary)
*   **Tổng số bài kiểm thử thực thi**: 79
*   **Số bài vượt qua (Passed)**: 79
*   **Số bài thất bại (Failed)**: 0
*   **Số bài gặp lỗi (Errors)**: 0
*   **Trạng thái Build**: 🟢 **BUILD SUCCESS**

---

### 2. Chi tiết thực thi phân hệ Ticket (com.quyen.bus_ticket_be.service.TicketServiceTest)
Tất cả 13 bài kiểm thử tự động trong phân hệ quản lý vé bao gồm bài kiểm thử hủy vé Admin mới đều chạy thành công xuất sắc:

```
[INFO] Running com.quyen.bus_ticket_be.service.TicketServiceTest
[INFO] Tests run: 13, Failures: 0, Errors: 0, Skipped: 0, Time elapsed: 0.721 s -- in com.quyen.bus_ticket_be.service.TicketServiceTest
```

#### Các bài kiểm thử nghiệp vụ hủy vé Admin đã chạy:
1.  `cancelTicket_Success`: Admin hủy vé thành công, giải phóng ghế `TripSeat` từ `BOOKED` về `AVAILABLE`, đồng thời cập nhật Booking trạng thái `PAID` thành `CANCELLED` (do hủy hết vé).
2.  `cancelTicket_AlreadyCheckedIn_ThrowsException`: Chặn Admin hủy vé khi khách đã check-in lên xe.
3.  `cancelTicket_TripCompleted_ThrowsException` (Mới): Chốt chặn Admin hủy vé đối với các chuyến xe đã chạy xong `COMPLETED`.
4.  `cancelTicket_PartialCancellation_UpdatesBookingToPartiallyCancelled` (Mới): Admin hủy 1 trong 2 vé trong đơn hàng. Kết quả: ghế được giải phóng thành công, đơn hàng cha được chuyển sang trạng thái hủy một phần `PARTIALLY_CANCELLED`.
