# Request: BT-STAFF-001-FE (Frontend Staff Profile Management)

## 1. Bối cảnh (Context)
Tiếp nối thành công của module Backend Staff Profile Management (BT-STAFF-001), hệ thống yêu cầu tích hợp giao diện (Frontend) Quản lý hồ sơ nhân viên để hoàn thiện module. Giao diện này phục vụ nhu cầu tra cứu, thêm mới, cập nhật thông tin nghiệp vụ, đổi trạng thái làm việc, và liên kết tài khoản hệ thống cho đội ngũ nhân sự nội bộ (Nhân viên bán vé, Điều hành, Soát vé, Quản lý).

## 2. Mục tiêu (Goals)
Xây dựng một module UI chuẩn xác, trực quan, chuyên nghiệp theo kiến trúc React + Vite + TailwindCSS hiện tại:
- **Đồng bộ UI/UX**: Tái sử dụng components và layout thống nhất với các module quản trị hiện có (thẻ thống kê, table list, form modal, bộ lọc).
- **Phân quyền (RBAC)**: Đảm bảo ADMIN được toàn quyền (CRUD, liên kết tài khoản, đổi trạng thái), STAFF chỉ có quyền Read-only (xem danh sách, xem chi tiết, ẩn toàn bộ nút chỉnh sửa/xóa/đổi trạng thái/liên kết để có giao diện gọn gàng, sạch sẽ).
- **Tránh trùng lặp tài khoản**: Loại trừ tài khoản đã liên kết với Driver hoặc một hồ sơ nhân viên khác khi liên kết tài khoản cho nhân viên.
- **Tích hợp API**: Tương tác trực tiếp với API Backend để CRUD, đổi trạng thái (`active`), liên kết tài khoản (`link-user`), hủy liên kết tài khoản (`unlink-user`).
- **Data Validation & Performance**: Xác thực số điện thoại và email ở client-side. Cải thiện hiệu năng bằng cách lưu bộ nhớ cache của danh sách người dùng khi mở modal liên kết thay vì gọi API liên tục khi người dùng gõ từ khóa.
- **Responsive Web Design**: Đảm bảo hiển thị hoàn hảo ở kích thước hẹp (như 375px), ẩn bảng (table) và hiển thị danh sách thẻ xếp chồng (mobile stack cards) để tránh tràn dòng và tràn màn hình.

## 3. Phạm vi (Scope)
- **In Scope**:
  - `staffProfileApi.js` call Backend.
  - Trang danh sách (`StaffManagementPage`).
  - Trang chi tiết (`StaffDetailPage`).
  - Modal form (`StaffProfileFormModal`).
  - Modal liên kết tài khoản (`LinkStaffUserModal`) với cache tìm kiếm client-side.
  - Tích hợp thanh điều hướng bên trái (Sidebar) và phân quyền Router.
- **Out of Scope**: 
  - Quản lý chấm công, ca làm việc, bảng lương, KPI nhân sự.
  - Phân quyền động của tài khoản người dùng (nằm trong module User Management).
