# 02-spec.md: Đặc tả Kỹ thuật BT-CHECKIN-001

## 1. Cấu trúc mã QR Payload (QR Code Payload Format)
Chuỗi mã QR được sinh ra tự động theo cấu trúc định dạng phân tách bằng dấu hai chấm (`:`):
`TICKET:{ticketCode}:{bookingCode}:{tripCode}:{seatNumber}`

Ví dụ:
`TICKET:TICKET-20260522-0005:BOOK-20260522-0006:T-DNHUE-S29B-006:A04`

Giải mã parser:
1. Xác thực bắt buộc: QR Payload không trống và phải bắt đầu bằng `"TICKET:"`.
2. Phân tách bằng dấu `:` tạo mảng chuỗi.
3. Mã vé xe (`ticketCode`) nằm ở vị trí index 1 (chuỗi thứ hai).
4. Nếu sai định dạng -> Báo lỗi `INVALID_QR_PAYLOAD`.

---

## 2. Sơ đồ tuần tự Nghiệp vụ Soát vé (Sequence Diagram)

```mermaid
sequenceDiagram
    actor Staff as STAFF/DRIVER
    participant API as CheckInController
    participant Service as CheckInService
    participant Repo as TicketRepository
    participant DB as Database (Pessimistic Lock)
    participant LogRepo as TicketCheckInLogRepository

    Staff ->> API: POST /api/v1/check-in/confirm (qrPayload)
    API ->> Service: confirmByQrPayload(qrPayload)
    
    Note over Service: Parse ticketCode from QR Payload
    
    Service ->> Repo: findByCodeForUpdate(ticketCode)
    Repo ->> DB: SELECT FOR UPDATE (Pessimistic Write Lock)
    DB -->> Service: Return Ticket with Lock
    
    alt Ticket not found
        Service ->> LogRepo: save Failed Log
        Service -->> API: Throw CHECK_IN_TICKET_NOT_FOUND
        API -->> Staff: Response error 404
    else Ticket found
        Note over Service: Validate ticket status & trip status
        alt Validation fails (Already checked-in / Cancelled / Trip status invalid)
            Service ->> LogRepo: save Failed Log
            Service -->> API: Throw specific AppException (e.g. CHECK_IN_ALREADY_DONE)
            API -->> Staff: Response error 400
        else Validation passes
            Note over Service: Update status to CHECKED_IN & set checkedInAt
            Service ->> Repo: save(ticket)
            Service ->> LogRepo: save Success Log (result = SUCCESS)
            Service -->> API: Return CheckInResponse
            API -->> Staff: Response 200 OK with CheckInResponse
        end
    end
```

---

## 3. Cấu trúc thực thể Nhật ký Soát vé (`TicketCheckInLog`)
Cơ sở dữ liệu lưu lịch sử quét và kiểm tra vé:

| Tên trường | Kiểu dữ liệu | Ràng buộc | Mô tả |
| :--- | :--- | :--- | :--- |
| `id` | `UUID` | Primary Key, Auto Generated | Khóa chính của log |
| `ticket_id` | `UUID` | Foreign Key (lazy load), Nullable | Liên kết đến thực thể Vé (Null nếu vé không tồn tại) |
| `ticket_code` | `VARCHAR(50)` | Nullable | Lưu mã vé (Null nếu lỗi định dạng QR không lấy được mã) |
| `trip_code` | `VARCHAR(50)` | Nullable | Lưu mã chuyến đi hỗ trợ tra cứu chéo nhanh |
| `seat_number` | `VARCHAR(10)` | Nullable | Số ghế ngồi đã check-in |
| `qr_payload` | `VARCHAR(200)` | Nullable | Lưu toàn bộ chuỗi Payload đã quét (Null nếu soát vé bằng mã tay) |
| `result` | `VARCHAR(20)` | Not Null | Trạng thái quét soát: `SUCCESS` hoặc `FAILED` |
| `message` | `VARCHAR(250)` | Nullable | Chi tiết thông tin thành công hoặc nguyên nhân lỗi |
| `checked_in_by_user_id`| `UUID` | Nullable | ID của Staff/Driver thực hiện quét vé |
| `checked_in_by_name` | `VARCHAR(100)` | Nullable | Tên hiển thị của người quét vé |
| `checked_in_by_role` | `VARCHAR(50)` | Nullable | Vai trò của người quét vé (ADMIN / STAFF / DRIVER) |
| `checked_in_at` | `DATETIME` | Not Null | Thời điểm quét vé |
| `created_at` | `DATETIME` | Not Null, Auto Timestamp | Thời điểm tạo bản ghi nhật ký |
