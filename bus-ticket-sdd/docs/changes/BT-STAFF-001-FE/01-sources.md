# Sources & Assets

## 1. Nền tảng (Platform & Stack)
- **Framework**: React 18
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Routing**: React Router v6
- **Icons**: Lucide React
- **HTTP Client**: Axios (với interceptor auth tích hợp qua `axiosClient.js`)

## 2. Kế thừa kiến trúc (Architecture Inheritance)
- **InternalLayout & InternalSidebar**: Tích hợp routing và Sidebar quản trị hiện có.
- **RBAC (Role-Based Access Control)**:
  - `useAuth()` hook để lấy thông tin vai trò người dùng đăng nhập (`user.roles`).
  - Phân quyền nghiêm ngặt:
    - Route bảo vệ bằng `ProtectedRoute` chỉ cho phép `ADMIN` và `STAFF` truy cập.
    - `ADMIN`: Xem danh sách, xem chi tiết, Thêm mới, Sửa, Đổi trạng thái, Xóa mềm, Liên kết/Hủy liên kết tài khoản.
    - `STAFF`: Chỉ xem danh sách, xem chi tiết (ẩn hoàn toàn các nút thao tác chỉnh sửa/xóa/đổi trạng thái/liên kết tài khoản để đảm bảo giao diện gọn gàng).
- **Pagination Pattern**: UI phân trang 1-indexed nhưng request API 0-indexed.
- **Filter Pattern**: Tự động debounce search input (300ms) để giảm số lượng API calls.
- **Performance Optimization**: Tải danh sách tài khoản một lần khi mở modal liên kết (`LinkStaffUserModal`), sau đó thực hiện lọc client-side khi người dùng gõ tìm kiếm để giảm thiểu tối đa các API call dư thừa.

## 3. Form Validation Standard
- **Regex Số điện thoại VN**: `^(0|\+84)[0-9]{9,10}$`
- **Regex Email**: `^[^\s@]+@[^\s@]+\.[^\s@]+$`
- **Mã nhân sự (staffCode)**: Tự động viết hoa khi gõ. Hệ thống chấp nhận bỏ trống nếu backend hỗ trợ tự động sinh mã nghiệp vụ (theo định dạng `STF-0001`).
- Dữ liệu luôn được `trim()` trước khi đẩy payload lên server.
