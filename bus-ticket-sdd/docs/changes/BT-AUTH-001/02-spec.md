# 📦 Specification: BT-AUTH-001 (User Authentication)

---

## 1. Authentication Flow

Hệ thống sử dụng xác thực dựa trên **JWT (Stateless Authentication)**.

1. Người dùng gửi `email/password` tới `/api/v1/auth/login`.
2. Backend xác thực thông tin.
3. Nếu hợp lệ -> Trả về JWT Access Token.
4. Frontend lưu Token (LocalStorage hoặc SessionStorage).
5. Các request sau đó phải gửi Token trong header: `Authorization: Bearer <token>`.
6. Thông tin người dùng hiện tại có thể lấy qua `GET /api/v1/auth/me`.

---

## 2. API Specification

### 📥 Đăng ký (Register)
- **Endpoint**: `POST /api/v1/auth/register`
- **Body**:
```json
{
  "email": "a@example.com",
  "password": "Password123!",
  "fullName": "Nguyen Van A",
  "phone": "0912345678"
}
```
- **Response**: `201 Created` kèm `status: "success"`.

### 📥 Đăng nhập (Login)
- **Endpoint**: `POST /api/v1/auth/login`
- **Body**:
```json
{
  "email": "a@example.com",
  "password": "Password123!"
}
```
- **Response**: `200 OK`
```json
{
  "status": "success",
  "data": {
    "accessToken": "ey...",
    "tokenType": "Bearer",
    "user": {
      "id": "uuid",
      "email": "a@example.com",
      "roles": ["CUSTOMER"]
    }
  }
}
```

### 📥 Lấy thông tin cá nhân (Get Me)
- **Endpoint**: `GET /api/v1/auth/me`
- **Security**: Requires JWT Token.
- **Response**: `200 OK`
```json
{
  "status": "success",
  "data": {
    "id": "uuid",
    "email": "a@example.com",
    "fullName": "Nguyen Van A",
    "phone": "0912345678",
    "roles": ["CUSTOMER"]
  }
}
```

---

## 3. Security Requirements

### Mã hóa mật khẩu
- Sử dụng `BCryptPasswordEncoder` với strength mặc định (10).

### JWT Structure
- **Algorithm**: HS256.
- **Claims**:
  - `sub`: User Email.
  - `iat`: Thời gian phát hành.
  - `exp`: Thời gian hết hạn (VD: 24 giờ).

### Roles (Vai trò)
- `CUSTOMER`: Khách hàng.
- `STAFF`: Nhân viên phòng vé.
- `DRIVER`: Tài xế.
- `ADMIN`: Quản trị viên.

---

## 4. Validation Rules

- **Email**: Đúng định dạng email, không trùng lặp (Identifier chính).
- **Password**: Ít nhất 6 ký tự.
- **Phone**: Đúng định dạng số điện thoại Việt Nam.

---

## 5. Out of Scope (Ngoài phạm vi)
- No refresh token.
- No OAuth (Google, Facebook, etc.).
- No forgot password / email verification.
- No advanced RBAC (Resource-based permission).
