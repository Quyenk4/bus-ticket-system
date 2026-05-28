# 09-test-data.md: Dữ liệu mẫu kiểm thử giao diện BT-CHECKIN-001-FE

Danh sách dữ liệu mẫu mô phỏng để quét thử giao diện soát vé:

## 1. Dữ liệu QR Code Payload mẫu
Nhân viên kiểm thử có thể sinh các mã QR từ chuỗi văn bản sau để dán trước ống kính quét thử nghiệm:

### 1.1. Vé hợp lệ (Trip BOARDING)
- **Chuỗi Payload**: `TICKET:TICKET-20260522-0005:BOOK-20260522-0006:T-DNHUE-S29B-006:A04`
- **Kết quả kỳ vọng**: Nạp thông tin Preview thành công, xác nhận check-in báo Xanh lá.

### 1.2. Vé lỗi (Chuyến SCHEDULED)
- **Chuỗi Payload**: `TICKET:TICKET-20260522-0007:BOOK-20260522-0008:T-DNHUE-S29B-007:A05`
- **Kết quả kỳ vọng**: Nhận diện thành công -> Chặn soát vé và hiển thị màn hình báo đỏ: *"Chuyến xe hiện chưa cho phép check-in."*

---

## 2. Nhật ký audit logs mẫu kết xuất trên giao diện
Các bản ghi mẫu dự kiến hiển thị trên trang Lịch sử soát vé (`CheckInLogsPage.jsx`):

| Mã vé | Chuyến xe | Ghế | Người soát | Vai trò | Kết quả | Thông điệp |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `TICKET-20260522-0005` | `T-DNHUE-S29B-006` | `A04` | Nguyễn Văn Tài | `DRIVER` | **Thành công** | Soát vé qua mã QR thành công |
| `TICKET-20260522-0005` | `T-DNHUE-S29B-006` | `A04` | Nguyễn Văn Tài | `DRIVER` | **Thất bại** | Vé đã được check-in trước đó |
| `TICKET-20260522-0007` | `T-DNHUE-S29B-007` | `A05` | Trần Thị Quầy | `STAFF` | **Thất bại** | Chuyến xe hiện chưa cho phép check-in |
