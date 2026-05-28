# 📥 Request: BT-AUTH-001 (User Authentication)

---

## 1. Yêu cầu Kinh doanh (Business Request)

- **Người yêu cầu**: Product Owner
- **Mục tiêu**: Thiết lập hệ thống xác thực và phân quyền cho người dùng (Khách hàng, Nhân viên, Tài xế, Admin).
- **Mức độ ưu tiên**: Critical

---

## 2. User Stories

- **As a** Khách hàng, **I want to** đăng ký tài khoản **so that** tôi có thể đặt vé trực tuyến.
- **As a** Người dùng, **I want to** đăng nhập **so that** tôi có thể truy cập các tính năng cá nhân và lịch sử đặt vé.
- **As an** Admin/Staff, **I want to** đăng nhập **so that** tôi có thể quản lý hệ thống và chuyến xe.

---

## 3. Tiêu chí nghiệm thu (Acceptance Criteria)

- [ ] Người dùng có thể đăng ký tài khoản mới với vai trò `CUSTOMER`.
- [ ] Người dùng có thể đăng nhập bằng email/password và nhận về JWT token.
- [ ] Token phải chứa thông tin User ID và Roles.
- [ ] Các API bảo mật phải yêu cầu token hợp lệ.
- [ ] Frontend có trang Đăng ký, Đăng nhập và bảo vệ các route cần quyền truy cập.

---

## 4. Ràng buộc (Constraints)

- Mật khẩu phải được mã hóa (BCrypt).
- Token sử dụng chuẩn JWT (HS256).
- Hỗ trợ 4 vai trò: `CUSTOMER`, `STAFF`, `DRIVER`, `ADMIN`.

---

## 5. Ngoài phạm vi (Out of Scope)

- Refresh token.
- Quên mật khẩu / Xác thực email.
- Đăng nhập mạng xã hội (OAuth).
- Quản lý phân quyền chi tiết (Advanced RBAC).
