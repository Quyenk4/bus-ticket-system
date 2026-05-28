# 09-test-data.md: Dữ liệu mẫu kiểm thử BT-CHECKIN-001

Danh sách dữ liệu mẫu mô phỏng các ca kiểm thử tích hợp:

## 1. Dữ liệu QR Payload
Cấu trúc mẫu chuỗi QR Payload hợp lệ và không hợp lệ:

### 1.1. Mã QR Hợp lệ (Valid Payload)
`TICKET:TICKET-20260522-0005:BOOK-20260522-0006:T-DNHUE-S29B-006:A04`
- **Mã vé trích xuất**: `TICKET-20260522-0005`
- **Mã đặt vé**: `BOOK-20260522-0006`
- **Mã chuyến xe**: `T-DNHUE-S29B-006`
- **Số ghế**: `A04`

### 1.2. Mã QR Sai Tiền tố (Invalid Prefix)
`BADPREFIX:TICKET-20260522-0005:BOOK-20260522-0006`
- **Kết quả**: Lỗi `INVALID_QR_PAYLOAD` ("Mã QR không hợp lệ") do không bắt đầu bằng `"TICKET:"`.

### 1.3. Mã QR Thiếu Đoạn (Missing Segments)
`TICKET:TICKET-20260522-0005`
- **Kết quả**: Lỗi `INVALID_QR_PAYLOAD` vì chuỗi phân tách bằng `:` có ít hơn 2 đoạn, không xác định được đầy đủ cấu trúc.

---

## 2. Trạng thái chuyến xe phục vụ kiểm thử
Các bản ghi Trip phục vụ kiểm nghiệm nghiệp vụ check-in:

| Mã chuyến xe | Trạng thái Chuyến | Kết quả check-in kỳ vọng | Mã lỗi trả về |
| :--- | :--- | :--- | :--- |
| `T-BOARDING-01` | `BOARDING` | **Cho phép check-in** | Không (Success) |
| `T-RUNNING-01` | `RUNNING` | **Cho phép check-in** | Không (Success) |
| `T-SCHEDULED-01`| `SCHEDULED` | **Bị chặn check-in** | `CHECK_IN_TRIP_NOT_ALLOWED` |
| `T-COMPLETED-01`| `COMPLETED` | **Bị chặn check-in** | `CHECK_IN_TRIP_NOT_ALLOWED` |
| `T-CANCELLED-01`| `CANCELLED` | **Bị chặn check-in** | `CHECK_IN_TRIP_NOT_ALLOWED` |
