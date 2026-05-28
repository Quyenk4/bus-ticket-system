# 🧪 Test Plan: BT-AUTH-001

---

## 1. Unit Testing (Backend)
- **AuthServiceTest**:
  - `register_WithValidData_Success()`
  - `register_WithExistingUsername_ThrowsException()`
  - `login_WithValidCredentials_ReturnsToken()`
  - `login_WithInvalidPassword_ThrowsException()`

---

## 2. Integration Testing (API)
- **AuthControllerIT**:
  - `POST /api/v1/auth/register` -> `201 Created`
  - `POST /api/v1/auth/login` -> `200 OK` + JWT
  - Truy cập `GET /api/v1/user/profile` (Protected) -> `401 Unauthorized` (không token).
  - Truy cập `GET /api/v1/user/profile` với token hợp lệ -> `200 OK`.

---

## 3. UI Testing (Frontend)
- Kiểm thử luồng Đăng ký thành công -> Chuyển hướng tới Đăng nhập.
- Kiểm thử Đăng nhập thành công -> Lưu token -> Truy cập trang Dashboard.
- Kiểm thử Đăng xuất -> Xóa token -> Chuyển hướng tới trang Đăng nhập.
- Kiểm thử truy cập trực tiếp URL trang bảo mật khi chưa đăng nhập.

---

## 4. Role-based Testing
- Đăng nhập tài khoản `CUSTOMER` -> Truy cập API Admin -> `403 Forbidden`.
- Đăng nhập tài khoản `ADMIN` -> Truy cập API Admin -> `200 OK`.
