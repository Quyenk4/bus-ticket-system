# Kịch bản kiểm thử Blackbox (Blackbox Test Cases)

Tài liệu này định nghĩa các kịch bản kiểm thử hộp đen (Blackbox Test Cases) để kiểm tra toàn bộ các luồng nghiệp vụ của tính năng Quản lý Tuyến đường (BT-ROUTE-001).

---

## TC-01: Tạo Tuyến đường thành công (Create Route Success)
- **Người thực hiện**: `ADMIN`
- **Hành động (Action)**: Gửi request `POST /api/v1/routes` với dữ liệu hợp lệ:
  - `code`: `SG-DL`
  - `name`: `Sài Gòn - Đà Lạt`
  - `departureStationId`: UUID của bến xe Miền Đông (đang hoạt động)
  - `arrivalStationId`: UUID của bến xe Đà Lạt (đang hoạt động)
  - `distanceKm`: `310.0`
  - `estimatedDurationMinutes`: `420`
- **Kỳ vọng (Expectation)**: HTTP 201 Created. Response chứa `ApiResponse.success` cùng thông tin tuyến đường được làm phẳng (departureStationName, arrivalStationName, v.v.). Bản ghi mới được lưu vào database với `active = true` và `deletedAt = null`.

---

## TC-02: Tạo Tuyến đường thất bại do trùng mã tuyến (Duplicate Route Code)
- **Người thực hiện**: `ADMIN`
- **Hành động (Action)**: Gửi request `POST /api/v1/routes` với `code` đã tồn tại trên hệ thống (ví dụ: `SG-DL`).
- **Kỳ vọng (Expectation)**: HTTP 400 Bad Request. Hệ thống trả về `ApiResponse.error` với thông báo lỗi rõ ràng hoặc mã lỗi `DUPLICATE_CODE`. Dữ liệu mới không được lưu.

---

## TC-03: Tạo Tuyến đường thất bại do mã không đúng regex (Invalid Route Code Regex)
- **Người thực hiện**: `ADMIN`
- **Hành động (Action)**: Gửi request `POST /api/v1/routes` với `code` không tuân thủ regex `^[A-Z0-9-]+$` (ví dụ: `SG DL`, `sg-dl`, `SG_DL`, `SG-DL#`).
- **Kỳ vọng (Expectation)**: HTTP 400 Bad Request. Lỗi validation DTO hoặc nghiệp vụ trả về thông báo mã tuyến đường không đúng định dạng. Dữ liệu không được lưu.

---

## TC-04: Tạo Tuyến đường thất bại do trạm khởi hành và kết thúc trùng nhau (Same Stations)
- **Người thực hiện**: `ADMIN`
- **Hành động (Action)**: Gửi request `POST /api/v1/routes` với `departureStationId` trùng khớp với `arrivalStationId`.
- **Kỳ vọng (Expectation)**: HTTP 400 Bad Request. Hệ thống trả về mã lỗi nghiệp vụ `INVALID_STATION_RELATION` và từ chối xử lý.

---

## TC-05: Tạo Tuyến đường thất bại do bến xe tạm ngưng hoạt động (Inactive Station)
- **Người thực hiện**: `ADMIN`
- **Hành động (Action)**: Gửi request `POST /api/v1/routes` trong đó `departureStationId` hoặc `arrivalStationId` thuộc về bến xe có trạng thái `active = false`.
- **Kỳ vọng (Expectation)**: HTTP 400 Bad Request. Hệ thống ném ra mã lỗi nghiệp vụ `STATION_INACTIVE` ("Bến xe đang tạm ngưng hoạt động, không thể tạo hoặc cập nhật tuyến đường").

---

## TC-06: Cập nhật Tuyến đường thành công (Update Route Success)
- **Người thực hiện**: `ADMIN`
- **Hành động (Action)**: Gửi request `PUT /api/v1/routes/{id}` với thông tin cập nhật hợp lệ:
  - Thay đổi `distanceKm` thành `315.0`
  - Thay đổi `estimatedDurationMinutes` thành `430`
- **Kỳ vọng (Expectation)**: HTTP 200 OK. Response chứa thông tin cập nhật mới nhất. Dữ liệu được cập nhật thành công dưới database.

---

## TC-07: Vô hiệu hóa Tuyến đường (Soft Delete Route)
- **Người thực hiện**: `ADMIN`
- **Hành động (Action)**: Gửi request `PATCH /api/v1/routes/{id}/status?active=false`.
- **Kỳ vọng (Expectation)**: HTTP 200 OK. Trạng thái tuyến đường chuyển thành `active = false`, trường `deletedAt` được cập nhật với thời gian hiện tại. Khi lấy danh sách với tham số `active=true`, tuyến đường này sẽ không được hiển thị.

---

## TC-08: Kích hoạt lại Tuyến đường (Reactivate Route)
- **Người thực hiện**: `ADMIN`
- **Hành động (Action)**: Gửi request `PATCH /api/v1/routes/{id}/status?active=true` trên tuyến đường đang bị vô hiệu hóa.
- **Kỳ vọng (Expectation)**: HTTP 200 OK. Trạng thái tuyến đường chuyển thành `active = true`, trường `deletedAt` được thiết lập thành `null`.

---

## TC-09: Phân trang và lọc Tuyến đường (List/Search/Filter Routes)
- **Người thực hiện**: `ADMIN` hoặc `STAFF`
- **Hành động (Action)**: Gửi request `GET /api/v1/routes?page=0&size=5&keyword=DL&active=true`.
- **Kỳ vọng (Expectation)**: HTTP 200 OK. Trả về đối tượng phân trang Spring Data Page phẳng gồm danh sách tối đa 5 tuyến đường đang hoạt động và chứa từ khóa "DL" trong mã tuyến, tên tuyến hoặc tên bến xe khởi hành/kết thúc. Không xảy ra lỗi cảnh báo HHH000104 của Hibernate.

---

## TC-10: Khách hàng/Tài xế bị chặn truy cập (Customer/Driver Denied Access)
- **Người thực hiện**: `CUSTOMER` hoặc `DRIVER`
- **Hành động (Action)**: Gửi bất kỳ request nào đến `/api/v1/routes/**`.
- **Kỳ vọng (Expectation)**: HTTP 403 Forbidden. Yêu cầu bị chặn bởi bộ lọc bảo mật.

---

## TC-11: Nhân viên chỉ có quyền xem (Staff View-Only Access)
- **Người thực hiện**: `STAFF`
- **Hành động (Action 1)**: Gửi request `GET /api/v1/routes`.
- **Kỳ vọng (Expectation 1)**: HTTP 200 OK. Trả về danh sách tuyến đường bình thường.
- **Hành động (Action 2)**: Gửi request `POST /api/v1/routes` hoặc `PUT /api/v1/routes/{id}` hoặc `PATCH /api/v1/routes/{id}/status?active=false`.
- **Kỳ vọng (Expectation 2)**: HTTP 403 Forbidden. Nhân viên bị chặn thực hiện các hành động ghi hoặc thay đổi trạng thái dữ liệu.
