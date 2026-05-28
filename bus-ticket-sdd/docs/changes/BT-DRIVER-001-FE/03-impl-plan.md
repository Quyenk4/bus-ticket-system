# Implementation Plan

## 1. Thiết lập API Client
Tạo file `src/api/driverApi.js` cấu trúc chuẩn Axios interceptor.
Tuân thủ RESTful pattern, tận dụng Request Params cho Query String và JSON Body cho Payload.

## 2. Phát triển Component Tái sử dụng
- Tạo `DriverStatusBadge.jsx`: Xử lý 2 nhánh badge `active` và `available`.
- Tạo `DriverFormModal.jsx`: Quản lý state cục bộ với React Hooks thay vì React Hook Form (đồng bộ style cũ). Chứa logic validate trước khi submit.
- Tạo `DriverTable.jsx`: Hiển thị Data Grid, xử lý ẩn hiện action buttons và gắn Tooltip khi truy cập bằng tài khoản STAFF.

## 3. Lắp ráp Pages (Container)
- **DriverManagementPage**: 
  - Khai báo state tổng: danh sách `drivers`, `filters`, `pagination`, `stats`.
  - Effect hooks: Gọi `getAllDrivers` tự động khi `filters` thay đổi hoặc search `debouncedKeyword`.
- **DriverDetailPage**: 
  - Chia 3 Section rõ ràng theo Layout: Thông tin cá nhân, Thông tin bằng lái, Trạng thái vận hành.
  - Tích hợp modal sửa thông tin.

## 4. Tích hợp Hệ thống
- Đăng ký Route tại `App.jsx`, bọc bởi `ProtectedRoute`.
- Chèn Icon `IdCard` vào Sidebar `InternalSidebar.jsx`. Cập nhật class Active linh hoạt.
