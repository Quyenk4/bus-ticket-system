# Specification: BT-BUS-001-FE (Frontend Bus Management)

## 1. Giao diện người dùng (UI)

### 1.1 Bus Management Page (Danh sách xe)
- **Đường dẫn**: `/internal/admin/buses`
- **Layout**: Sử dụng `InternalLayout`
- **Chức năng**:
  - Thanh tìm kiếm theo keyword (code, name, licensePlate).
  - Bộ lọc trạng thái (Active, Inactive) và theo loại xe.
  - Bảng dữ liệu: STT, Mã xe, Tên xe, Biển số, Loại xe, Số ghế, Trạng thái, Thao tác.
  - Phân trang (Pagination).
  - Nút "Thêm xe mới" (Chỉ hiển thị với ADMIN).

### 1.2 Bus Detail Page (Chi tiết xe & Sơ đồ ghế)
- **Đường dẫn**: `/internal/admin/buses/:id`
- **Chức năng**:
  - Hiển thị thông tin chung của xe.
  - Vẽ sơ đồ ghế trực quan dựa trên toạ độ `floorNo`, `rowIndex`, `columnIndex`.
  - Nút "Cập nhật" và "Đổi trạng thái" (Chỉ hiển thị với ADMIN).

### 1.3 Form Modal (Thêm/Sửa)
- **Fields**:
  - `code` (Input - Mã xe)
  - `name` (Input - Tên xe)
  - `licensePlate` (Input - Biển số)
  - `busType` (Select: SEAT, SLEEPER, LIMOUSINE)
  - `seatCount` (Input/Number - Tổng số ghế)
- **Validation**: Các trường bắt buộc. Chặn sửa `busType` và `seatCount` nếu đã phát sinh dữ liệu (xử lý phía BE).

## 2. API Integration
File `busApi.js` cung cấp các phương thức CRUD và xem sơ đồ ghế.
