# Đặc tả tính năng (Specification) - Quản lý Bến xe (Frontend)

## 1. Mục tiêu
Triển khai giao diện quản lý danh sách bến xe, điểm đón, điểm trả cho hệ thống nội bộ. Cho phép `ADMIN` có toàn quyền (CRUD) và `STAFF` chỉ có quyền xem.

## 2. Roles & Permissions
- **ADMIN:**
  - Create, Read, Update Bến xe/Điểm đón/Điểm trả.
  - Active/Inactive Bến xe/Điểm đón/Điểm trả.
- **STAFF:**
  - Read danh sách và chi tiết.
  - Các button tương tác sửa đổi dữ liệu sẽ hiển thị ở trạng thái `disabled`, hover hiện tooltip *"Bạn không có quyền thực hiện chức năng này"*.
- **DRIVER / CUSTOMER:**
  - Bị từ chối truy cập (Access Denied / Redirect).

## 3. Các Luồng Màn Hình
- **/internal/admin/stations:** Danh sách bến xe, bảng dữ liệu, ô tìm kiếm/lọc, phân trang.
- **/internal/admin/stations/:id:** Trang chi tiết một bến xe. Có sử dụng Tab/Card để chuyển đổi xem danh sách các Điểm đón và Điểm trả.
- **Modals:** Modal form dùng cho việc tạo/sửa Bến xe và Điểm đón/trả.

## 4. API Endpoints
Sử dụng `axiosClient` hiện có (tích hợp kèm Bearer token).
- Station: `GET /stations`, `GET /stations/{id}`, `POST /stations`, `PUT /stations/{id}`, `PATCH /stations/{id}/status`
- Pickup Point: `GET /stations/{id}/pickup-points`, `POST /stations/{id}/pickup-points`, `PUT /pickup-points/{id}`, `PATCH /pickup-points/{id}/status`
- Dropoff Point: `GET /stations/{id}/dropoff-points`, `POST /stations/{id}/dropoff-points`, `PUT /dropoff-points/{id}`, `PATCH /dropoff-points/{id}/status`
