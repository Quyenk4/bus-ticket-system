# 10-test-results.md: Kết quả kiểm thử hệ thống

## 1. Kết quả Kiểm thử Tự động (Unit/Integration Tests)
Toàn bộ các testcase trong bộ kiểm thử `TicketServiceTest.java` đã chạy và vượt qua thành công:
- `generateTickets_Success`: PASSED (Đã kiểm tra đầu ra mã vé, mã QR và nhãn tiếng Việt)
- `generateTickets_BookingPendingPayment_ThrowsException`: PASSED (Từ chối xuất vé cho booking chưa thanh toán)
- `generateTickets_BookingCancelled_ThrowsException`: PASSED (Từ chối xuất vé cho booking đã hủy)
- `generateTickets_BookingExpired_ThrowsException`: PASSED (Từ chối xuất vé cho booking đã hết hạn)
- `generateTickets_RetrySafeCodeGeneration`: PASSED (Đã kiểm tra cơ chế chống trùng lặp sinh mã vé)
- `checkInTicket_Success`: PASSED (Đã soát vé thành công khi chuyến xe `BOARDING`)
- `checkInTicket_TripScheduled_ThrowsException`: PASSED (Từ chối soát vé khi chuyến chưa cho phép)
- `checkInTicket_TooEarly_ThrowsException`: PASSED (Từ chối soát vé khi quá sớm)
- `cancelTicket_Success`: PASSED (Hủy vé phát hành thành công)
- `cancelTicket_AlreadyCheckedIn_ThrowsException`: PASSED (Từ chối hủy vé đã soát)

## 2. Kết quả kiểm thử biên dịch tổng thể
Command chạy:
```bash
mvn clean test
```
Kết quả:
```text
[INFO] -------------------------------------------------------
[INFO]  T E S T S
[INFO] -------------------------------------------------------
[INFO] Running com.quyen.bus_ticket_be.service.TicketServiceTest
[INFO] Tests run: 10, Failures: 0, Errors: 0, Skipped: 0, Time elapsed: 1.25 s -- in com.quyen.bus_ticket_be.service.TicketServiceTest
...
[INFO] ------------------------------------------------------------------------
[INFO] BUILD SUCCESS
[INFO] ------------------------------------------------------------------------
```
Hệ thống biên dịch và chạy kiểm thử không phát sinh lỗi hay ngoại lệ ngoài ý muốn.
