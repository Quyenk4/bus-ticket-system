# Kịch bản kiểm thử Blackbox (Blackbox Test Cases)

## TC-01: Tạo Station thành công (Create Station Success)
- **Hành động (Action)**: Admin gửi POST `/api/v1/stations` với dữ liệu hợp lệ.
- **Kỳ vọng (Expectation)**: HTTP 201 Created. Response chứa thông tin chi tiết của station với ID được gán. Cơ sở dữ liệu (Database) phản ánh bản ghi mới.

## TC-02: Trùng mã Station (Duplicate Station Code)
- **Hành động (Action)**: Admin gửi POST `/api/v1/stations` với một code đã tồn tại.
- **Kỳ vọng (Expectation)**: HTTP 400 Bad Request. Thông báo lỗi chỉ ra mã bị trùng.

## TC-03: Cập nhật Station (Update Station)
- **Hành động (Action)**: Admin gửi PUT `/api/v1/stations/{id}` để sửa đổi name và province.
- **Kỳ vọng (Expectation)**: HTTP 200 OK. Station được cập nhật trong response và cơ sở dữ liệu.

## TC-04: Hủy kích hoạt Station (Xóa mềm) (Deactivate Station (Soft Delete))
- **Hành động (Action)**: Admin gửi DELETE `/api/v1/stations/{id}`.
- **Kỳ vọng (Expectation)**: HTTP 200/204. Trường `active` trở thành false, `deletedAt` được điền dữ liệu. Khi truy vấn `/api/v1/stations` sẽ bỏ qua station này.

## TC-05: Liệt kê/Tìm kiếm/Lọc Station (List/Search/Filter Station)
- **Hành động (Action)**: Admin gửi GET `/api/v1/stations?search=HCM`.
- **Kỳ vọng (Expectation)**: HTTP 200 OK. Trả về danh sách phân trang của các active stations chứa "HCM" trong code, name hoặc province.

## TC-06: Tạo Điểm đón (Create Pickup Point)
- **Hành động (Action)**: Admin gửi POST `/api/v1/stations/{stationId}/pickup-points` với dữ liệu hợp lệ.
- **Kỳ vọng (Expectation)**: HTTP 201 Created. Point thuộc về station được chỉ định.

## TC-07: Tạo Điểm trả (Create Dropoff Point)
- **Hành động (Action)**: Admin gửi POST `/api/v1/stations/{stationId}/dropoff-points` với dữ liệu hợp lệ.
- **Kỳ vọng (Expectation)**: HTTP 201 Created. Point thuộc về station được chỉ định.

## TC-08: Vĩ độ/Kinh độ không hợp lệ (Invalid Latitude/Longitude)
- **Hành động (Action)**: Admin tạo một station với vĩ độ `95.0`.
- **Kỳ vọng (Expectation)**: HTTP 400 Bad Request. Lỗi Kiểm tra dữ liệu (Validation error) trên trường vĩ độ (latitude).

## TC-09: Truy cập không hợp lệ của CUSTOMER/DRIVER (Unauthorized CUSTOMER/DRIVER Access)
- **Hành động (Action)**: Customer/Driver gửi GET `/api/v1/stations`.
- **Kỳ vọng (Expectation)**: HTTP 403 Forbidden.

## TC-10: Truy cập chỉ xem của STAFF (STAFF View-Only Access)
- **Hành động (Action)**: Staff gửi GET `/api/v1/stations`.
- **Kỳ vọng (Expectation)**: HTTP 200 OK.
- **Hành động (Action)**: Staff gửi POST `/api/v1/stations`.
- **Kỳ vọng (Expectation)**: HTTP 403 Forbidden.
