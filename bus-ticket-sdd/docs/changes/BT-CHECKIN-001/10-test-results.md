# 10-test-results.md: Kết quả kiểm thử BT-CHECKIN-001

## 1. Kết quả Kiểm thử Tự động (Surefire Test Reports)
Chạy bộ kiểm thử tự động kiểm nghiệm phân hệ soát vé:
`mvn test -Dtest=CheckInServiceTest`

### Kết quả ghi nhận:
```text
[INFO] -------------------------------------------------------
[INFO]  T E S T S
[INFO] -------------------------------------------------------
[INFO] Running com.quyen.bus_ticket_be.service.CheckInServiceTest
[INFO] Tests run: 8, Failures: 0, Errors: 0, Skipped: 0, Time elapsed: 7.719 s -- in com.quyen.bus_ticket_be.service.CheckInServiceTest
[INFO] 
[INFO] Results:
[INFO] 
[INFO] Tests run: 8, Failures: 0, Errors: 0, Skipped: 0
[INFO] 
[INFO] ------------------------------------------------------------------------
[INFO] BUILD SUCCESS
[INFO] ------------------------------------------------------------------------
```
- **Tổng số ca kiểm thử**: 8
- **Số ca vượt qua (Pass)**: 8/8 (100% thành công)
- **Số ca lỗi/thất bại**: 0

---

## 2. Kết quả Kiểm thử Tích hợp Thủ công (Manual Integration Results)

### 2.1. Đọc trước thông tin vé thành công
- **Request**: `POST /api/v1/check-in/preview` với QR Payload.
- **HTTP Status**: `200 OK`.
- **Response**: Trả về đúng thông tin vé xe, mã chuyến đi, họ tên khách hàng, số ghế. Trạng thái vé giữ nguyên là `ISSUED`.

### 2.2. Kiểm chứng Pessimistic Locking chống Race Condition
- **Thử nghiệm**: Sử dụng hai luồng đồng thời gọi xác nhận check-in vé `TICKET-20260522-0005`.
- **Kết quả**:
  - Yêu cầu 1 (giành được khóa SELECT FOR UPDATE trước) thành công, cập nhật vé sang `CHECKED_IN`, lưu log `SUCCESS` và trả về mã `200 OK`.
  - Yêu cầu 2 (phải chờ và giành được khóa sau khi yêu cầu 1 hoàn tất giao dịch) phát hiện vé đã được check-in, chặn đứng và trả lỗi `CHECK_IN_ALREADY_DONE` ("Vé đã được check-in trước đó"), lưu log `FAILED` vào cơ sở dữ liệu.
