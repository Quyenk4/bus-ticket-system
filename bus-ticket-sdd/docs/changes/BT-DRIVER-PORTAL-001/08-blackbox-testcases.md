# Tài liệu 08 - Functional & Security Test Cases

Danh sách 10 kịch bản kiểm thử hộp đen chi tiết bảo vệ toàn diện nghiệp vụ của Cổng điều hành tài xế:

### TC-01: Lấy danh sách chuyến xe hôm nay của Tài xế (DRIVER)
- **Đầu vào:** Đăng nhập với tài khoản tài xế `driver1@gmail.com` (gắn với mã Driver ID `D1`). Gọi `GET /api/v1/driver-portal/trips/today`.
- **Mong đợi:** Trả về danh sách các chuyến xe hoạt động trong ngày có Driver ID là `D1`. Không hiển thị chuyến xe của tài xế khác. Trạng thái HTTP `200 OK`.

### TC-02: Lấy danh sách chuyến xe sắp tới của Tài xế (DRIVER)
- **Đầu vào:** Đăng nhập với tài khoản `driver1@gmail.com`. Gọi `GET /api/v1/driver-portal/trips/upcoming`.
- **Mong đợi:** Trả về các chuyến xe tương lai có thời gian xuất phát `departureTime > now()`. HTTP `200 OK`.

### TC-03: Xem chi tiết chuyến xe hợp lệ được phân công
- **Đầu vào:** Tài xế `driver1@gmail.com` gọi `GET /api/v1/driver-portal/trips/{tripId}` (trong đó `tripId` là chuyến được gán cho `driver1`).
- **Mong đợi:** Trả về đầy đủ thông tin chuyến xe, bao gồm tên tài xế, biển số xe, số ghế trống, tỷ lệ lấp đầy và các cờ trạng thái `canBoarding`, `canRunning`, `canComplete`. HTTP `200 OK`.

### TC-04: Ngăn chặn tài xế truy cập chi tiết chuyến xe của người khác (IDOR Security check)
- **Đầu vào:** Tài xế `driver1@gmail.com` gọi `GET /api/v1/driver-portal/trips/{otherTripId}` (trong đó `otherTripId` là chuyến của tài xế `driver2`).
- **Mong đợi:** Trả về HTTP `403 Forbidden` cùng thông tin mã lỗi `DRIVER_TRIP_ACCESS_DENIED` và lời nhắn *"Tài xế không có quyền truy cập chuyến xe này"*.

### TC-05: ADMIN / STAFF xem danh sách chuyến xe và chi tiết không bị giới hạn
- **Đầu vào:** Đăng nhập dưới vai trò ADMIN hoặc STAFF. Gọi `GET /api/v1/driver-portal/trips/today` hoặc chi tiết bất kỳ chuyến nào.
- **Mong đợi:** Trả về tất cả chuyến xe mà không cần so khớp Driver ID. HTTP `200 OK`.

### TC-06: Xem danh sách hành khách Manifest hợp lệ
- **Đầu vào:** Tài xế gọi `GET /api/v1/driver-portal/trips/{tripId}/passengers`.
- **Mong đợi:** Trả về danh sách hành khách, danh sách được sắp xếp theo `floorNo ➔ rowIndex ➔ columnIndex`. Chỉ bao gồm vé trạng thái `ISSUED`, `CHECKED_IN`, `CANCELLED`. Loại bỏ hoàn toàn booking ở trạng thái `PENDING_PAYMENT`. HTTP `200 OK`.

### TC-07: Chuyển trạng thái hợp lệ SCHEDULED ➔ BOARDING
- **Đầu vào:** Tài xế gọi `PATCH /api/v1/driver-portal/trips/{tripId}/boarding` khi chuyến xe đang ở trạng thái `SCHEDULED`.
- **Mong đợi:** Trạng thái chuyến xe cập nhật thành `BOARDING`. Nhận được thông báo *"Bắt đầu đón khách lên xe thành công"*. HTTP `200 OK`.

### TC-08: Chuyển trạng thái hợp lệ BOARDING ➔ RUNNING (Khóa tài xế)
- **Đầu vào:** Tài xế gọi `PATCH /api/v1/driver-portal/trips/{tripId}/running` khi chuyến xe ở trạng thái `BOARDING`.
- **Mong đợi:** Trạng thái chuyến xe cập nhật thành `RUNNING`. Đồng thời, tài xế cập nhật `driver.available = false`. Nhận được phản hồi HTTP `200 OK`.

### TC-09: Chuyển trạng thái hợp lệ RUNNING ➔ COMPLETED (Giải phóng tài xế)
- **Đầu vào:** Tài xế gọi `PATCH /api/v1/driver-portal/trips/{tripId}/completed` khi chuyến xe ở trạng thái `RUNNING`.
- **Mong đợi:** Trạng thái chuyến xe cập nhật thành `COMPLETED`. Đồng thời, tài xế được giải phóng `driver.available = true`. Trả về HTTP `200 OK`. Nếu còn hành khách chưa check-in, trả về thông báo kèm cảnh báo: *"Kết thúc hành trình chuyến đi thành công. Lưu ý: có X hành khách chưa check-in."*

### TC-10: Ngăn chặn chuyển đổi trạng thái sai luồng nghiệp vụ
- **Đầu vào:** Tài xế gọi `PATCH /api/v1/driver-portal/trips/{tripId}/running` khi chuyến xe đang ở trạng thái `SCHEDULED` (chưa qua `BOARDING`).
- **Mong đợi:** Trả về HTTP `400 Bad Request` cùng mã lỗi `INVALID_TRIP_STATUS_TRANSITION` và lời nhắn *"Không thể chuyển trạng thái chuyến xe theo luồng hiện tại."*.
