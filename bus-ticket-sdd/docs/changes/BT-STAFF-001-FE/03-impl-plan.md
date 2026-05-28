# Implementation Plan (Kế hoạch triển khai)

## Phase 1: API & Client Layer
1. Tạo `src/api/staffProfileApi.js` để định nghĩa tất cả các cuộc gọi API Backend liên quan đến hồ sơ nhân viên (CRUD, Status, Link, Unlink).
2. Tích hợp `axiosClient` kế thừa interceptor tự động gắn JWT Token từ localStorage.

## Phase 2: Core Utility Mappings
1. Tạo `src/utils/staffUtils.js` để định nghĩa các hàm dùng chung để chuyển đổi trạng thái và mã màu CSS của Badges:
   - `getPositionBadgeStyles(position)`: Ticket Seller (Blue), Operator (Purple), Checkin Staff (Green), Manager (Amber/Gold).
   - `getStatusBadgeStyles(active)`: Active (Green), Inactive (Rose/Red).
   - `getLinkedBadgeStyles(userId)`: Linked (Green), Unlinked (Amber/Yellow).

## Phase 3: Forms & Modals Components
1. Tạo `src/pages/internal/staff/components/StaffProfileFormModal.jsx`:
   - Form chứa các trường thông tin: Mã nhân viên (StaffCode - tự động viết hoa), Họ và tên (FullName), Số điện thoại (Phone), Email, Vị trí (Position), Trạng thái.
   - Xác thực số điện thoại Việt Nam và email ở client-side trước khi gửi.
2. Tạo `src/pages/internal/staff/components/LinkStaffUserModal.jsx`:
   - Gọi API tải tài khoản User hoạt động 1 lần duy nhất khi mở modal (`size = 200`), lưu vào bộ nhớ cache của component.
   - Thực hiện tìm kiếm và lọc client-side trên tập tài khoản đã tải nhằm đảm bảo hiệu năng và tránh gọi API liên tục khi người dùng gõ phím.
   - Lọc bỏ tài khoản có vai trò `DRIVER` hoặc đã được liên kết với một `DriverProfile`/`StaffProfile` khác.

## Phase 4: Pages Development
1. Tạo `src/pages/internal/staff/StaffManagementPage.jsx`:
   - Thiết kế 3 thẻ thống kê ở phía trên.
   - Thanh tìm kiếm từ khóa và bộ lọc (Vị trí, Trạng thái hoạt động).
   - Xây dựng giao diện Table hiển thị trên Desktop và Grid thẻ xếp chồng trên di động (Mobile stack cards cho màn hình hẹp như 375px).
   - Phân quyền giao diện: Vai trò `STAFF` chỉ nhìn thấy danh sách và nút xem chi tiết. Ẩn toàn bộ nút Thêm nhân viên, sửa, đổi trạng thái, xóa, liên kết tài khoản.
   - Xử lý phân trang an toàn: Khi xóa nhân viên cuối cùng ở trang hiện tại, tự động chuyển về trang trước đó.
2. Tạo `src/pages/internal/staff/StaffDetailPage.jsx`:
   - Xem chi tiết hồ sơ nghiệp vụ, liên lạc, hệ thống liên kết tài khoản, và tiến trình lịch sử tạo/cập nhật hồ sơ.
   - ADMIN có toàn quyền sửa, xóa, liên kết/hủy liên kết tài khoản. STAFF chỉ xem ở chế độ Read-only.

## Phase 5: Routing & Navigation Integration
1. Đăng ký trang danh sách và trang chi tiết nhân viên vào `src/App.jsx`.
2. Bảo vệ các Route nhân viên bằng `ProtectedRoute` chỉ cho phép `ADMIN` và `STAFF` truy cập. Chặn tuyệt đối `DRIVER` và `CUSTOMER`.
3. Thêm mục điều hướng `"Quản lý nhân viên"` vào Sidebar (`InternalSidebar.jsx`) trong nhóm danh mục, hiển thị chỉ cho các vai trò quản trị (non-driver).
