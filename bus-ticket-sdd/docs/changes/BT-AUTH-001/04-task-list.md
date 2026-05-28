# ✅ Task List: BT-AUTH-001

---

## Phase 1: Backend Development
- [ ] Thiết kế bảng `users` và chạy migration.
- [ ] Tạo Entity `User` và `UserRepository`.
- [ ] Triển khai `JwtTokenProvider` và `JwtAuthenticationFilter`.
- [ ] Cấu hình `SecurityConfig` (Spring Security).
- [ ] Viết `AuthService` (Logic login/register).
- [ ] Tạo `AuthController` với các endpoint đăng ký, đăng nhập.
- [ ] Viết Unit Test cho `AuthService`.

## Phase 2: Frontend Development
- [ ] Tạo `authService.js` để gọi API Backend.
- [ ] Triển khai `AuthContext` và `AuthReducer`.
- [ ] Thiết kế trang `LoginPage` (Giao diện + Validation).
- [ ] Thiết kế trang `RegisterPage`.
- [ ] Triển khai `ProtectedRoute` component.
- [ ] Tích hợp JWT Token vào Axios Interceptor.

## Phase 3: Integration & Testing
- [ ] Kiểm thử luồng Đăng ký -> Đăng nhập thành công.
- [ ] Kiểm thử truy cập API bảo mật khi không có token.
- [ ] Kiểm thử truy cập API với token không hợp lệ / hết hạn.
- [ ] Kiểm thử phân quyền theo Role (CUSTOMER vs ADMIN).
