# Kế Hoạch Triển Khai (Implementation Plan)

## 1. API Integration Layer
Tạo file `src/api/routeApi.js` cung cấp đầy đủ các phương thức kết nối backend:
- `getAllRoutes(params)`: truyền các tham số phân trang `page` (0-based) và lọc.
- `getRouteById(id)`: lấy thông tin chi tiết.
- `createRoute(data)`: tạo mới tuyến.
- `updateRoute(id, data)`: cập nhật thông tin.
- `updateRouteStatus(id, active)`: cập nhật trạng thái hoạt động độc lập qua request PATCH.

## 2. Route Management Page
- Thiết lập `RouteManagementPage.jsx` làm trang quản lý trung tâm.
- Tạo các thẻ thống kê tổng quan (Tổng số tuyến, Tuyến đang hoạt động, Khoảng cách trung bình) bằng cách tải toàn bộ danh sách tuyến (`size: 1000`) để tính toán chính xác hệ thống.
- Tích hợp bộ lọc tìm kiếm và dropdowns lọc theo Bến đi, Bến đến (nạp động từ `stationApi`), Trạng thái hoạt động.
- Map phân trang giữa UI (1-based) và API (0-based): `page: pagination.page - 1`.
- Tự động reset trang về `1` nếu dữ liệu trả về rỗng nhưng hệ thống có tổng số bản ghi lớn hơn `0`.

## 3. Route Detail Page
- Xây dựng `RouteDetailPage.jsx` tại route `/internal/admin/routes/:id`.
- Bố trí giao diện 2 cột đối xứng biểu diễn hai đầu bến xe (Bến đi - Bến đến) với thông tin chi tiết đầy đủ của mỗi bến.
- Trình bày trực quan khoảng cách di chuyển và thời gian di chuyển dự kiến (định dạng giờ/phút tiếng Việt chuẩn).
- Tích hợp nút hành động sửa đổi thông tin trực tiếp từ trang chi tiết (mở modal chỉnh sửa).

## 4. Modal Form & Validation
- Phát triển `RouteFormModal.jsx` với các kiểm tra validation nghiêm ngặt:
  - Bắt buộc nhập đầy đủ: Mã tuyến, Tên tuyến, Bến đi, Bến đến, Khoảng cách (km), Thời gian (phút).
  - Tự động chuyển đổi Mã tuyến thành CHỮ IN HOA khi gõ.
  - Kiểm tra regex mã tuyến: `^[A-Z0-9-]+$`.
  - Khoảng cách di chuyển phải lớn hơn hoặc bằng `0`.
  - Thời gian di chuyển dự kiến phải lớn hơn `0`.
  - Bến khởi hành và Bến kết thúc bắt buộc phải khác nhau.
  - Dropdown chỉ nạp danh sách các bến xe đang hoạt động (`active = true`).

## 5. Route Configuration & Menu Integration
- Cấu hình route trong `App.jsx` bọc dưới `ProtectedRoute` bảo vệ nghiêm ngặt (chỉ cho phép ADMIN, STAFF).
- Chỉnh sửa `InternalSidebar.jsx` để kích hoạt và hiển thị liên kết "Quản lý tuyến đường" trực quan.
