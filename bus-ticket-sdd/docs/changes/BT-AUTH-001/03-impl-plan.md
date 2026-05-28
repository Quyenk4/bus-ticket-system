# 📋 Implementation Plan: BT-AUTH-001

Tài liệu này mô tả chi tiết phương án triển khai module Authentication.

---

## 1. Backend (Spring Boot)

### Entity & Security
- Tạo Entity `User` với các trường: `id`, `email`, `password` (hashed), `full_name`, `phone`, `roles` (Set<String>), `status`, `is_active`.
- Cấu hình Spring Security:
  - Permit all cho các endpoint công khai: `/api/v1/auth/**`, `/api/v1/health`.
  - Áp dụng `JwtAuthenticationFilter` cho các API khác.
  - Sử dụng `UserDetailsService` để tải thông tin user từ DB.

### JWT Integration
- Viết `JwtTokenProvider` để:
  - Generate Token từ User thông tin.
  - Validate Token.
  - Extract Claims (User ID, Roles).

---

## 2. Frontend (React)

### State Management
- Sử dụng `AuthContext` để quản lý trạng thái đăng nhập (`user`, `token`, `isAuthenticated`).
- Tự động nạp Token từ `localStorage` khi khởi động ứng dụng.

### UI Components
- **LoginPage**: Form đăng nhập với validation.
- **RegisterPage**: Form đăng ký cho Khách hàng.
- **ProtectedRoute**: Component bao bọc các route yêu cầu xác thực.

### Axios Interceptor
- Cập nhật `src/services/api.js` để tự động thêm header `Authorization` nếu có token trong `localStorage`.

---

## 3. Database Migration
- Tạo migration script `V2__create_users_table.sql` với ràng buộc duy nhất (Unique) cho `email`.

---

## 4. Rủi ro & Giải pháp (Risks & Mitigation)

- **Rủi ro**: Lộ Secret Key. -> **Giải pháp**: Lưu Secret Key trong biến môi trường, không commit lên Git.
- **Rủi ro**: XSS Attack (lấy trộm token). -> **Giải pháp**: Cân nhắc sử dụng HttpOnly Cookie trong phase sau, hiện tại dùng LocalStorage cho MVP.
