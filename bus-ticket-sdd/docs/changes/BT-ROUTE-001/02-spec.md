# Đặc tả (Specification)

## 1. Mô hình dữ liệu (Data Model)

### Route
*   `id` (UUID, PK, tự sinh)
*   `code` (String, Unique, Required, tối đa 50 ký tự, định dạng `^[A-Z0-9-]+$`)
*   `name` (String, Required)
*   `departureStation` (FK tới Station, ManyToOne, Fetch LAZY, Required)
*   `arrivalStation` (FK tới Station, ManyToOne, Fetch LAZY, Required)
*   `distanceKm` (BigDecimal, Required, >= 0)
*   `estimatedDurationMinutes` (Integer, Required, > 0)
*   `active` (Boolean, mặc định true)
*   `deletedAt` (LocalDateTime, nullable, cho Xóa mềm)
*   `createdAt` (LocalDateTime)
*   `updatedAt` (LocalDateTime)

## 2. Hợp đồng API (API Contract)

Tất cả các endpoint trả về định dạng chuẩn `ApiResponse<T>`.

### Các Endpoint của Tuyến đường (Route Endpoints)
*   **`GET /api/v1/routes`** (Xem danh sách có phân trang, hỗ trợ tìm kiếm bằng từ khóa và lọc theo trạm đi/đến, trạng thái active)
*   **`GET /api/v1/routes/{id}`** (Xem thông tin chi tiết một tuyến đường)
*   **`POST /api/v1/routes`** (Tạo mới một tuyến đường)
*   **`PUT /api/v1/routes/{id}`** (Cập nhật thông tin chi tiết một tuyến đường)
*   **`PATCH /api/v1/routes/{id}/status`** (Thay đổi trạng thái kích hoạt/vô hiệu hóa - Soft Delete)

## 3. Quy tắc Phân quyền (Permission Rules)

*   **ADMIN**: Toàn quyền thực hiện các thao tác CRUD (tạo mới, cập nhật, đổi trạng thái và xem danh sách/chi tiết).
*   **STAFF**: Chỉ được phép xem danh sách và chi tiết (GET), các thao tác thay đổi dữ liệu (POST, PUT, PATCH status) sẽ bị chặn với mã lỗi `403 Forbidden`.
*   **DRIVER / CUSTOMER**: Bị từ chối truy cập toàn bộ các endpoint thuộc module Tuyến đường (HTTP 403 Forbidden).

## 4. Quy tắc Kiểm tra dữ liệu (Validation Rules)

*   **Mã tuyến đường (code)**: Bắt buộc, không quá 50 ký tự, phải là duy nhất trên hệ thống và tuân thủ định dạng Regex `^[A-Z0-9-]+$`.
*   **Tên tuyến đường (name)**: Bắt buộc, không được để trống.
*   **Trạm khởi hành (departureStationId)**: Bắt buộc, bến xe tương ứng phải tồn tại và đang ở trạng thái hoạt động (`active = true`).
*   **Trạm kết thúc (arrivalStationId)**: Bắt buộc, bến xe tương ứng phải tồn tại và đang ở trạng thái hoạt động (`active = true`).
*   **Trùng lặp trạm**: Trạm khởi hành và trạm kết thúc phải khác nhau.
*   **Khoảng cách (distanceKm)**: Bắt buộc, phải lớn hơn hoặc bằng `0.0`.
*   **Thời gian ước tính (estimatedDurationMinutes)**: Bắt buộc, phải lớn hơn `0`.

## 5. Xử lý Lỗi (Error Handling)

Hệ thống sử dụng các mã lỗi nghiệp vụ trong `ErrorCode` như sau:
*   `ROUTE_NOT_FOUND` (HTTP 404): ID tuyến đường không tồn tại.
*   `STATION_NOT_FOUND` (HTTP 404): Bến xe khởi hành hoặc kết thúc không tồn tại.
*   `DUPLICATE_CODE` (HTTP 400): Mã code tuyến đường đã bị trùng lặp.
*   `INVALID_STATION_RELATION` (HTTP 400): Trạm khởi hành trùng với trạm kết thúc.
*   `STATION_INACTIVE` (HTTP 400): Trạm khởi hành hoặc kết thúc đang ở trạng thái tạm ngưng (`active = false`).
*   `ROUTE_CODE_INVALID` (HTTP 400): Mã tuyến đường không đúng định dạng regex `^[A-Z0-9-]+$`.
