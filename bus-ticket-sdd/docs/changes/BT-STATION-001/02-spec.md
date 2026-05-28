# Đặc tả (Specification)

## 1. Mô hình dữ liệu (Data Model)

### Station
*   `id` (UUID hoặc Long, PK)
*   `code` (String, Unique, Required)
*   `name` (String, Required)
*   `address` (String)
*   `province` (String, Required)
*   `latitude` (Double)
*   `longitude` (Double)
*   `active` (Boolean, mặc định true)
*   `deletedAt` (Timestamp, nullable, cho Xóa mềm)
*   `createdAt` (Timestamp)
*   `updatedAt` (Timestamp)

### PickupPoint
*   `id` (UUID hoặc Long, PK)
*   `stationId` (FK tới Station)
*   `name` (String, Required)
*   `address` (String)
*   `latitude` (Double)
*   `longitude` (Double)
*   `displayOrder` (Integer, mặc định 0)
*   `active` (Boolean, mặc định true)
*   `deletedAt` (Timestamp, nullable, cho Xóa mềm)
*   `createdAt` (Timestamp)
*   `updatedAt` (Timestamp)

### DropoffPoint
*   `id` (UUID hoặc Long, PK)
*   `stationId` (FK tới Station)
*   `name` (String, Required)
*   `address` (String)
*   `latitude` (Double)
*   `longitude` (Double)
*   `displayOrder` (Integer, mặc định 0)
*   `active` (Boolean, mặc định true)
*   `deletedAt` (Timestamp, nullable, cho Xóa mềm)
*   `createdAt` (Timestamp)
*   `updatedAt` (Timestamp)

## 2. Hợp đồng API (API Contract)

Tất cả các endpoint trả về `ApiResponse<T>`.

### Các Endpoint của Station (Station Endpoints)
*   `GET /api/v1/stations` (Phân trang (Pagination), Tìm kiếm theo code/name/province)
*   `GET /api/v1/stations/{id}`
*   `POST /api/v1/stations`
*   `PUT /api/v1/stations/{id}`
*   `DELETE /api/v1/stations/{id}` (Xóa mềm - Soft Delete)

### Các Endpoint của Điểm đón (Pickup Point Endpoints)
*   `GET /api/v1/stations/{stationId}/pickup-points`
*   `POST /api/v1/stations/{stationId}/pickup-points`
*   `GET /api/v1/pickup-points/{id}`
*   `PUT /api/v1/pickup-points/{id}`
*   `DELETE /api/v1/pickup-points/{id}` (Xóa mềm - Soft Delete)

### Các Endpoint của Điểm trả (Dropoff Point Endpoints)
*   `GET /api/v1/stations/{stationId}/dropoff-points`
*   `POST /api/v1/stations/{stationId}/dropoff-points`
*   `GET /api/v1/dropoff-points/{id}`
*   `PUT /api/v1/dropoff-points/{id}`
*   `DELETE /api/v1/dropoff-points/{id}` (Xóa mềm - Soft Delete)

## 3. Quy tắc Phân quyền (Permission Rules)

*   **ADMIN**: Toàn quyền truy cập CRUD.
*   **STAFF**: Quyền truy cập chỉ xem (các phương thức `GET`).
*   **DRIVER**: Không có quyền truy cập (HTTP 403).
*   **CUSTOMER**: Không có quyền truy cập (HTTP 403).

## 4. Quy tắc Kiểm tra dữ liệu (Validation Rules)

*   **Mã bến xe (Station Code)**: Bắt buộc (Required), Phải là duy nhất (Unique).
*   **Tên bến xe (Station Name)**: Bắt buộc.
*   **Tỉnh/Thành phố (Province)**: Bắt buộc.
*   **Tên điểm (Point Name)**: Bắt buộc.
*   **Vĩ độ (Latitude)**: Phải nằm trong khoảng từ -90 đến 90.
*   **Kinh độ (Longitude)**: Phải nằm trong khoảng từ -180 đến 180.
*   **Thứ tự hiển thị (Display Order)**: Phải >= 0.

## 5. Xử lý Lỗi (Error Handling)

*   Vi phạm ràng buộc duy nhất (Mã bến xe) -> HTTP 400 kèm thông báo lỗi cụ thể.
*   Lỗi Kiểm tra dữ liệu (Validation) (Tọa độ, thiếu trường bắt buộc) -> HTTP 400.
*   Không tìm thấy (Not Found - ID không hợp lệ) -> HTTP 404.
*   Role không được cấp quyền (Unauthorized Role) -> HTTP 403.

## 6. Hành vi UI (Internal Web) (UI Behavior)

*   **Route**: `/internal/admin/stations`
*   **Giao diện chính (Main View)**: Bảng liệt kê các bến xe với Tìm kiếm/Lọc (search theo code/name/province) và filter (trạng thái active).
*   **Giao diện chi tiết (Detail View)**: Một trang hoặc ngăn kéo (drawer) hiển thị chi tiết Station và các Tab cho "Điểm đón" (Pickup Points) và "Điểm trả" (Dropoff Points).
*   **Biểu mẫu (Forms)**: Các Modal cho các thao tác Create/Edit.
*   **Xóa (Delete)**: Hiển thị hộp thoại xác nhận trước khi hủy kích hoạt (xóa mềm).
*   **Thương hiệu (Branding)**: Tuân thủ phong cách "Quyền Chuyên Bán Vé Xe" và sử dụng tiếng Việt.
