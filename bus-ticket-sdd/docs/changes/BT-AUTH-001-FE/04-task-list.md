# 📝 Task List: BT-AUTH-001-FE

Danh sách các đầu việc cần thực hiện để hoàn thành module Frontend Authentication.

---

## 1. Hạ tầng & Context (Infrastructure)

- [ ] **Auth Service**
    - [ ] Cấu hình Axios Client với base URL.
    - [ ] Viết hàm `login(email, password)`.
    - [ ] Viết hàm `register(data)`.
    - [ ] Viết hàm `getMe()`.
- [ ] **Auth Context**
    - [ ] Tạo `AuthContext` và `AuthProvider`.
    - [ ] Implement logic `login` và `logout` trong context.
    - [ ] Xử lý persistence (tải token từ localStorage khi khởi tạo).
- [ ] **Interceptors**
    - [ ] Request Interceptor: Đính kèm Bearer token.
    - [ ] Response Interceptor: Xử lý lỗi 401 và chuyển hướng logout.

## 2. Định tuyến & Bảo mật (Routing)

- [ ] **Routes Configuration**
    - [ ] Cấu hình hệ thống route phân tầng (Public/Private).
- [ ] **Protected Routes**
    - [ ] Viết component `ProtectedRoute`.
    - [ ] Triển khai logic kiểm tra Role và redirect tương ứng.
- [ ] **Logout Logic**
    - [ ] Gắn hàm logout vào các nút đăng xuất trên giao diện.

## 3. Giao diện người dùng (UI Components)

- [ ] **Customer Web UI**
    - [ ] Implement trang Đăng nhập (LoginPage).
    - [ ] Implement trang Đăng ký (RegisterPage).
- [ ] **Internal Web UI**
    - [ ] Implement trang Đăng nhập nội bộ.
- [ ] **Testing Layouts**
    - [ ] Tạo trang Dashboard trống cho `/customer` và `/internal` để test redirect.

## 4. Kiểm thử & Hoàn thiện (Testing)

- [ ] Chạy các test case trong `08-blackbox-testcases.md`.
- [ ] Kiểm tra tính nhất quán với `DESIGN_GUIDE.md`.
- [ ] Kiểm tra hiển thị Tiếng Việt trên toàn bộ giao diện auth.
