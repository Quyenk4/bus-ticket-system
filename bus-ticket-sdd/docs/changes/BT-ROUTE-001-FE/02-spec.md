# Đặc tả tính năng (Specification) - Quản lý Tuyến đường (Frontend)

## 1. Mục tiêu
Triển khai giao diện quản lý danh sách tuyến đường và chi tiết hành trình giữa các bến xe. Đảm bảo phân quyền chặt chẽ (`ADMIN` toàn quyền CRUD, `STAFF` chỉ có quyền xem thông tin).

## 2. Roles & Permissions
- **ADMIN:**
  - Tạo mới (Create) và cập nhật (Update) thông tin tuyến đường.
  - Vô hiệu hóa / Kích hoạt lại (Active/Inactive) tuyến đường thông qua xác nhận trực quan.
- **STAFF:**
  - Xem danh sách và chi tiết thông tin tuyến đường.
  - Các nút Thêm mới, Chỉnh sửa, và Vô hiệu hóa/Kích hoạt sẽ chuyển sang trạng thái `disabled`, hiển thị tooltip tiếng Việt: *"Bạn không có quyền thực hiện chức năng này"*.
- **DRIVER / CUSTOMER:**
  - Bị chặn hoàn toàn truy cập bằng `ProtectedRoute`, chuyển hướng về trang phù hợp.

## 3. Các Luồng Màn Hình
- **/internal/admin/routes:** Trang quản lý chính. Gồm:
  - Thống kê (Tổng số tuyến, Số tuyến hoạt động, Khoảng cách trung bình).
  - Tìm kiếm theo tên/mã, lọc nâng cao theo bến khởi hành, bến kết thúc, trạng thái.
  - Bảng danh sách với phân trang Spring Boot 0-based.
- **/internal/admin/routes/:id:** Trang chi tiết tuyến đường.
  - Cấu trúc 2 cột đối xứng (Bến khởi hành bên trái, Bến kết thúc bên phải).
  - Khối thông tin trung tâm hiển thị: Khoảng cách (km) và Thời gian di chuyển (giờ/phút).
  - Tích hợp nút hành động sửa đổi thông tin và đổi trạng thái (ADMIN).
- **Modals:** Form tạo/sửa tuyến đường.
  - Tải động danh sách bến xe có trạng thái `active = true` làm dropdown chọn.

## 4. API Endpoints
Sử dụng `axiosClient` đính kèm Authorization token:
- Tuyến đường:
  - `GET /routes` (Danh sách phân trang & bộ lọc)
  - `GET /routes/{id}` (Chi tiết tuyến)
  - `POST /routes` (Tạo tuyến đường mới)
  - `PUT /routes/{id}` (Cập nhật thông tin tuyến)
  - `PATCH /routes/{id}/status` (Thay đổi trạng thái)
- Bến xe (nạp lựa chọn):
  - `GET /stations` (Lấy danh sách bến xe hoạt động)
