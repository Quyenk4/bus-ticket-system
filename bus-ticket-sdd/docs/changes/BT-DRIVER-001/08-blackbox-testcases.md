# 08 - Kiểm Thử Hộp Đen (Blackbox Testcases)

| Test ID | Scenario | Input | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|
| TC-DRV-01 | Tạo tài xế hợp lệ | Truyền Request Payload đầy đủ thông tin chuẩn | HTTP 201 Created, Trả về đối tượng DriverResponse. | Hoạt động chính xác | PASSED |
| TC-DRV-02 | Trùng Số điện thoại | Truyền Request có sđt `0901234567` (đã có trong DB) | HTTP 400 Bad Request, mã `DRIVER_PHONE_ALREADY_EXISTS` | Hoạt động chính xác | PASSED |
| TC-DRV-03 | Trùng thẻ CCCD | Truyền CCCD đã sử dụng cho người khác | HTTP 400 Bad Request, mã `DRIVER_NATIONAL_ID_ALREADY_EXISTS` | Hoạt động chính xác | PASSED |
| TC-DRV-04 | Trùng Số GPLX | Truyền License Number đã tồn tại | HTTP 400 Bad Request, mã `DRIVER_LICENSE_ALREADY_EXISTS` | Hoạt động chính xác | PASSED |
| TC-DRV-05 | Bằng lái hết hạn | `licenseExpiryDate` = "2020-01-01" | HTTP 400 Bad Request, mã `INVALID_LICENSE_EXPIRY_DATE` | Hoạt động chính xác | PASSED |
| TC-DRV-06 | Tìm kiếm Keyword | GET `/drivers?keyword=Trần Quốc Hùng` | Chỉ trả về tài xế Hùng | Trả đúng dữ liệu | PASSED |
| TC-DRV-07 | Lọc theo Active | GET `/drivers?active=false` | Danh sách các tài xế đã tạm ngưng | Trả đúng danh sách | PASSED |
| TC-DRV-08 | Lọc theo Available | GET `/drivers?available=true` | Các tài xế đang sẵn sàng chờ chuyến | Trả đúng danh sách | PASSED |
| TC-DRV-09 | Đổi Status (Soft Delete) | PATCH `status?active=false` | Tài xế bị gắn `deletedAt` vào Database | Cập nhật chính xác | PASSED |
| TC-DRV-10 | Đổi Availability | PATCH `availability?available=false` | Thuộc tính `available` đổi thành false | Cập nhật chính xác | PASSED |
| TC-DRV-11 | STAFF truy cập cấm | STAFF Call POST, PUT, PATCH | Trả về lỗi 403 Forbidden | Đúng quyền cấm | PASSED |
