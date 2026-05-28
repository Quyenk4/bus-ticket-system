# 🧪 Blackbox Test Cases: BT-AUTH-001

---

## 1. Đăng ký (Register)

| ID | Case | Input | Expected Output | Status |
|----|------|-------|-----------------|--------|
| TC-01 | Đăng ký thành công | Valid data | `201 Created`, user được lưu vào DB | |
| TC-02 | Trùng Email | Email đã tồn tại | `500 Internal Server Error` (Message: "Email already exists") | |
| TC-03 | Mật khẩu yếu | Mật khẩu < 6 ký tự | `400 Bad Request`, lỗi validation | |
| TC-04 | Đăng nhập thành công | Correct credentials | `200 OK`, nhận `accessToken` | |
| TC-05 | Sai mật khẩu | Correct email, wrong pass | `401 Unauthorized`, message "Invalid email or password" | |
| TC-06 | User không tồn tại | Non-existing email | `401 Unauthorized`, message "Invalid email or password" | |

---

## 3. Bảo mật & Profile (Security & Profile)

| ID | Case | Action | Expected Output | Status |
|----|------|--------|-----------------|--------|
| TC-07 | Lấy thông tin chính mình | GET `/api/v1/auth/me` with valid token | `200 OK`, trả về user info | |
| TC-08 | /auth/me không token | GET `/api/v1/auth/me` without token | `401 Unauthorized` | |
| TC-09 | Token sai định dạng | Token không hợp lệ | `401 Unauthorized` | |
| TC-10 | Phân quyền | Role CUSTOMER gọi API ADMIN | `403 Forbidden` | |
