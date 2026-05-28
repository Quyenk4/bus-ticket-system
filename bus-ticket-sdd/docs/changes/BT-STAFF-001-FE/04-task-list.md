# Task List (Danh sách công việc thực hiện)

## 1. Thiết lập API và Mappings
- [x] Tạo file `src/api/staffProfileApi.js` chứa các axios client request endpoints.
- [x] Tạo file `src/utils/staffUtils.js` để centralized màu sắc badges thống nhất.

## 2. Phát triển UI Components & Modals
- [x] Tạo component `StaffProfileFormModal.jsx` hỗ trợ thêm/sửa, tự động viết hoa mã nhân viên, xác thực Regex SĐT và Email.
- [x] Tạo component `LinkStaffUserModal.jsx` hỗ trợ liên kết tài khoản, thực hiện cache danh sách và tìm kiếm client-side, lọc bỏ tài khoản Driver hoặc Staff khác đã liên kết.

## 3. Phát triển các Trang chính
- [x] Tạo trang `StaffManagementPage.jsx` chứa 3 thẻ thống kê, bộ lọc tìm kiếm, bảng desktop và danh sách thẻ mobile cho màn hình di động <= 375px.
- [x] Tích hợp phân quyền giao diện (Read-only cho STAFF, Full access cho ADMIN).
- [x] Xử lý chuyển hướng phân trang thông minh khi xóa phần tử cuối cùng trên trang hiện tại.
- [x] Tạo trang `StaffDetailPage.jsx` hiển thị thông tin chi tiết hồ sơ nhân sự, trạng thái liên kết tài khoản đăng nhập, và audit logs (createdAt, updatedAt).

## 4. Tích hợp Routing và Layout Sidebar
- [x] Khai báo Route nhân viên trong `src/App.jsx` và bảo vệ bằng `ProtectedRoute` với allowed roles: `['ADMIN', 'STAFF']`.
- [x] Thêm link `"Quản lý nhân viên"` vào sidebar danh mục quản trị trong `InternalSidebar.jsx`.

## 5. Kiểm thử và Kiểm tra Build
- [x] Chạy lệnh `npm run build` để kiểm tra độ tin cậy khi đóng gói ứng dụng.
- [x] Kiểm tra hiển thị responsive trên thiết bị di động (375px) không tràn màn hình và badges wrap chính xác.
- [x] Xác thực phân quyền truy cập: ADMIN có full quyền, STAFF chỉ có chế độ read-only, DRIVER và CUSTOMER hoàn toàn bị chặn.
