# 📋 Test Data: BT-AUTH-001

Dữ liệu mẫu cho việc kiểm thử module Authentication.

---

## 1. Dữ liệu Đăng ký

- **Valid Customer**:
  - `email`: `test@customer.com`
  - `password`: `Password123!`
  - `fullName`: `Test Customer`
  - `phone`: `0912345678`

- **Invalid Data**:
  - `email`: `admin@test.com` (Trùng)
  - `email`: `invalid-email` (Sai format)
  - `password`: `123` (Quá ngắn)

---

## 2. Dữ liệu Đăng nhập (Dự kiến sau khi seed)

| Email | Password (Raw) | Role |
|-------|----------------|------|
| `admin@test.com` | `Admin123!` | `ADMIN` |
| `staff@test.com` | `Staff123!` | `STAFF` |
| `driver@test.com` | `Driver123!` | `DRIVER` |
| `customer@test.com` | `Customer123!` | `CUSTOMER` |

---

## 3. JWT Payloads (Mô phỏng)

**Header**:
```json
{
  "alg": "HS256",
  "typ": "JWT"
}
```

**Payload**:
```json
{
  "sub": "customer@test.com",
  "roles": ["CUSTOMER"],
  "iat": 1715694000,
  "exp": 1715780400
}
```
