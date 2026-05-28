# Sources & Assets

## 1. Nền tảng (Platform & Stack)
- **Framework**: React 18
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Routing**: React Router v6
- **Icons**: Lucide React
- **HTTP Client**: Axios (với interceptor auth tích hợp)

## 2. Kế thừa kiến trúc (Architecture Inheritance)
- **InternalLayout & InternalSidebar**: Tích hợp routing và Sidebar quản trị hiện có.
- **RBAC (Role-Based Access Control)**:
  - `useAuth()` hook để lấy `user.roles`.
  - Disable buttons và chèn tooltip thay vì ẩn element để tăng trải nghiệm cho vai trò STAFF.
- **Pagination Pattern**: UI phân trang 1-indexed nhưng request API 0-indexed.
- **Filter Pattern**: Tự động debounce search input (300ms) để giảm số lượng API calls.

## 3. Form Validation Standard
- **Regex Phone VN**: `^(0|\+84)[0-9]{9,10}$`
- **Regex Email**: `^[^\s@]+@[^\s@]+\.[^\s@]+$`
- Dữ liệu luôn được `trim()` trước khi đẩy payload lên server.
