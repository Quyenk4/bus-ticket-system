# 08-blackbox-testcases.md: Kịch bản Kiểm thử Hộp đen (Blackbox Testcases)

## 1. Testcase BT-TICKET-TC-01: Soát vé thành công (Check-in Success)
- **Tác nhân**: Tài xế (`DRIVER`) / Nhân viên soát vé
- **Điều kiện tiên quyết**: Vé xe ở trạng thái `ISSUED`. Chuyến xe liên kết ở trạng thái `BOARDING`. Thời gian hiện tại cách giờ chạy dưới 120 phút.
- **Các bước thực hiện**:
  1. Gửi request `PATCH /api/v1/tickets/{id}/check-in` bằng tài khoản quyền `DRIVER`.
- **Kết quả mong đợi**:
  - Mã phản hồi HTTP: `200 OK`.
  - Dữ liệu trả về: Vé xe cập nhật trạng thái `status` thành `CHECKED_IN`, trường `checkedInAt` có giá trị thời gian hiện tại, `statusLabel` trả về "Đã check-in".

## 2. Testcase BT-TICKET-TC-02: Từ chối soát vé do chuyến xe chưa cho phép (Check-in Reject by Trip Status)
- **Tác nhân**: Tài xế (`DRIVER`) / Nhân viên soát vé
- **Điều kiện tiên quyết**: Vé xe ở trạng thái `ISSUED`. Chuyến xe liên kết ở trạng thái `SCHEDULED`.
- **Các bước thực hiện**:
  1. Gửi request `PATCH /api/v1/tickets/{id}/check-in`.
- **Kết quả mong đợi**:
  - Mã phản hồi HTTP: `400 Bad Request`.
  - Mã lỗi trả về: `TICKET_CHECK_IN_NOT_ALLOWED_BY_TRIP_STATUS`.
  - Nội dung thông điệp lỗi: "Chuyến xe hiện chưa cho phép check-in."

## 3. Testcase BT-TICKET-TC-03: Từ chối soát vé do quá sớm (Check-in Reject by Time Safety)
- **Tác nhân**: Tài xế (`DRIVER`) / Nhân viên soát vé
- **Điều kiện tiên quyết**: Vé xe ở trạng thái `ISSUED`. Chuyến xe liên kết ở trạng thái `BOARDING`. Thời gian hiện tại cách giờ khởi hành 130 phút (lớn hơn 120 phút tối đa).
- **Các bước thực hiện**:
  1. Gửi request `PATCH /api/v1/tickets/{id}/check-in`.
- **Kết quả mong đợi**:
  - Mã phản hồi HTTP: `400 Bad Request`.
  - Mã lỗi trả về: `TICKET_CHECK_IN_TOO_EARLY`.
  - Nội dung thông điệp lỗi: "Chỉ cho phép check-in tối đa 120 phút trước khi khởi hành"

## 4. Testcase BT-TICKET-TC-04: Hủy vé xe thành công (Cancel Ticket Success)
- **Tác nhân**: Nhân viên quầy (`STAFF`) / Quản trị viên (`ADMIN`)
- **Điều kiện tiên quyết**: Vé xe ở trạng thái `ISSUED`.
- **Các bước thực hiện**:
  1. Gửi request `PATCH /api/v1/tickets/{id}/cancel` bằng tài khoản quyền `STAFF`.
- **Kết quả mong đợi**:
  - Mã phản hồi HTTP: `200 OK`.
  - Dữ liệu trả về: Vé xe cập nhật trạng thái `status` thành `CANCELLED`, trường `cancelledAt` ghi nhận thời gian hiện tại, `statusLabel` trả về "Đã hủy". Ghế ngồi vẫn ở trạng thái giữ và không giải phóng/hoàn tiền.

## 5. Testcase BT-TICKET-TC-05: Trì hoãn phân quyền trên DRIVER (Security Authorization Block)
- **Tác nhân**: Tài xế (`DRIVER`)
- **Điều kiện tiên quyết**: Hệ thống hoạt động bình thường.
- **Các bước thực hiện**:
  1. Gửi request `GET /api/v1/tickets` bằng tài khoản quyền `DRIVER`.
- **Kết quả mong đợi**:
  - Mã phản hồi HTTP: `403 Forbidden`.
