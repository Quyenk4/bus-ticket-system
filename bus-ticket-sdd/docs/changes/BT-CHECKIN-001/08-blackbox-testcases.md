# 08-blackbox-testcases.md: Kịch bản kiểm thử hộp đen BT-CHECKIN-001

Danh sách 11 ca kiểm thử hộp đen chuẩn thẩm định hệ thống soát vé:

### 1. Ca kiểm thử 1: Đọc thử mã QR hợp lệ (Preview QR Success)
- **Đầu vào**: `POST /api/v1/check-in/preview` với `qrPayload` đúng định dạng.
- **Kỳ vọng**: Trả về `CheckInPreviewResponse` chứa thông tin vé, trạng thái vé giữ nguyên `ISSUED`, không đổi.

### 2. Ca kiểm thử 2: Đọc thử mã QR sai định dạng (Preview QR Failure)
- **Đầu vào**: `qrPayload` là `"DỮ LIỆU SAI ĐỊNH DẠNG"`.
- **Kỳ vọng**: Báo lỗi `INVALID_QR_PAYLOAD` ("Mã QR không hợp lệ"), mã trạng thái HTTP 400.

### 3. Ca kiểm thử 3: Soát vé qua mã QR thành công (Confirm QR Success)
- **Đầu vào**: `POST /api/v1/check-in/confirm` với vé có Chuyến xe đang `BOARDING` hoặc `RUNNING`.
- **Kỳ vọng**: Trả về `CheckInResponse` có `result = SUCCESS`, trạng thái vé đổi thành `CHECKED_IN`, lưu nhật ký soát vé thành công vào DB.

### 4. Ca kiểm thử 4: Soát vé qua mã QR đã check-in trước đó (Confirm QR Already Checked-in)
- **Đầu vào**: Gửi lại mã QR đã check-in ở ca kiểm thử 3.
- **Kỳ vọng**: Hệ thống chặn và trả về lỗi `CHECK_IN_ALREADY_DONE` ("Vé đã được check-in trước đó"), lưu nhật ký thất bại.

### 5. Ca kiểm thử 5: Soát vé đã bị hủy (Confirm QR Cancelled Ticket)
- **Đầu vào**: Gửi mã QR của vé có trạng thái `CANCELLED`.
- **Kỳ vọng**: Hệ thống báo lỗi `CHECK_IN_TICKET_CANCELLED` ("Vé đã bị hủy"), lưu nhật ký thất bại.

### 6. Ca kiểm thử 6: Soát vé cho Chuyến xe chưa cho phép (Confirm QR Trip Scheduled)
- **Đầu vào**: Gửi mã QR của vé có Chuyến xe ở trạng thái `SCHEDULED`.
- **Kỳ vọng**: Báo lỗi `CHECK_IN_TRIP_NOT_ALLOWED` ("Chuyến xe hiện chưa cho phép check-in"), lưu nhật ký thất bại.

### 7. Ca kiểm thử 7: Soát vé thủ công bằng mã vé thành công (Confirm Code Success)
- **Đầu vào**: `POST /api/v1/check-in/confirm-code` với `ticketCode = "TICKET-YYYYMMDD-XXXX"`.
- **Kỳ vọng**: Trạng thái vé đổi thành `CHECKED_IN`, lưu nhật ký soát vé thành công.

### 8. Ca kiểm thử 8: Tài xế soát vé thành công (Driver Auth Authorization)
- **Đầu vào**: Gửi yêu cầu soát vé sử dụng Token của người dùng vai trò `DRIVER`.
- **Kỳ vọng**: Soát vé thành công, nhật ký lưu lại thông tin tài xế và trường `checkedInByRole = "DRIVER"`.

### 9. Ca kiểm thử 9: Tài xế bị chặn xem nhật ký soát vé hệ thống (Driver Logs Blocked)
- **Đầu vào**: `GET /api/v1/check-in/logs` sử dụng Token của vai trò `DRIVER`.
- **Kỳ vọng**: Trả về mã HTTP 403 Forbidden.

### 10. Ca kiểm thử 10: Nhân viên quầy và Admin xem nhật ký soát vé (Staff Logs Success)
- **Đầu vào**: `GET /api/v1/check-in/logs` sử dụng Token của `STAFF` hoặc `ADMIN`.
- **Kỳ vọng**: Trả về danh sách nhật ký phân trang, sắp xếp giảm dần theo thời gian check-in.

### 11. Ca kiểm thử 11: Phòng chống tranh chấp soát vé đồng thời (Pessimistic Lock Integration)
- **Đầu vào**: Gửi hai yêu cầu xác nhận check-in cùng một mã vé cùng lúc (Simultaneous).
- **Kỳ vọng**: Chỉ có duy nhất một yêu cầu xử lý thành công trả về `SUCCESS`, yêu cầu còn lại bị chặn và trả về `CHECK_IN_ALREADY_DONE`.
