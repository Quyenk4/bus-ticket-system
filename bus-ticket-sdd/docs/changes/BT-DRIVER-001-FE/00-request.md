# Request: BT-DRIVER-001-FE (Frontend Driver Management)

## 1. Bối cảnh (Context)
Tiếp nối thành công của module Backend Driver Management (BT-DRIVER-001), hệ thống yêu cầu tích hợp giao diện (Frontend) Quản lý tài xế để hoàn thiện module. Giao diện này phục vụ nhu cầu tra cứu, thêm mới, điều phối trạng thái, và kiểm tra thông tin bằng lái của đội ngũ tài xế.

## 2. Mục tiêu (Goals)
Xây dựng một module UI chuẩn xác, trực quan, chuyên nghiệp theo kiến trúc React + Vite + TailwindCSS hiện tại:
- **Đồng bộ UI/UX**: Tái sử dụng components từ các module Station, Route, Bus (card thống kê, table list, form modal, bộ lọc).
- **Phân quyền (RBAC)**: Đảm bảo ADMIN được full quyền, STAFF chỉ có quyền View, ẩn/khóa các nút thao tác có kèm Tooltip giải thích.
- **Tích hợp API**: Tương tác trực tiếp với API Backend để CRUD, đổi trạng thái làm việc (`active`), đổi trạng thái khả dụng (`available`).
- **Data Validation**: Xác thực chuẩn Frontend (VN Phone regex, CCCD, ngày hết hạn tương lai) nhằm giảm tải cho Backend.

## 3. Phạm vi (Scope)
- **In Scope**:
  - `driverApi.js` call Backend.
  - Trang danh sách (`DriverManagementPage`).
  - Trang chi tiết (`DriverDetailPage`).
  - Modal form (`DriverFormModal`).
  - Tích hợp thanh điều hướng bên trái (Sidebar).
- **Out of Scope**: 
  - Đăng nhập/Đăng ký dành riêng cho Tài xế (Đã thuộc module Auth hoặc Portal tài xế sau này).
  - Phân công chuyến xe (Sẽ nằm ở module Trip Assignment).
