# Test Data (Dữ liệu kiểm thử)

## 1. Dữ liệu tài khoản đăng nhập (Pre-seeded Accounts)
Các tài khoản được cấu hình trong hệ thống để thực hiện chạy kiểm thử nghiệp vụ:

| Email | Quyền (Roles) | Mô tả tài khoản nghiệp vụ |
|---|---|---|
| `admin@test.com` | `ADMIN` | Quản trị viên hệ thống. |
| `staff@test.com` | `STAFF` | Nhân viên bán vé (đã liên kết hồ sơ `STF-0001`). |
| `driver@test.com` | `DRIVER` | Tài xế điều khiển phương tiện (đã liên kết hồ sơ `DRV-0001`). |
| `customer@test.com` | `CUSTOMER` | Khách hàng vãng lai. |

## 2. Đầu vào dữ liệu kiểm thử (Test Inputs)

### 2.1. Cập nhật hồ sơ cá nhân
- **Hợp lệ**:
  - `fullName`: `"Nguyễn Hoàng Quân"`, `"Trần Bình Trọng"`
  - `phone`: `"0901234567"`, `"+84987654321"`
- **Không hợp lệ**:
  - `phone`: `"123456"`, `"090abcdefg"` (Sai định dạng regex Việt Nam).
  - `fullName`: `""` (Bị chặn bởi `@NotBlank`).

### 2.2. Thay đổi mật khẩu đăng nhập
- **Hợp lệ**:
  - `currentPassword`: `"password"`
  - `newPassword`: `"new_pass_1234"`
  - `confirmPassword`: `"new_pass_1234"`
- **Không hợp lệ**:
  - `newPassword`: `"abc"` (Độ dài nhỏ hơn 6 ký tự).
  - `newPassword`: Chuỗi ký tự có độ dài 75 ký tự (Vượt quá giới hạn 72 ký tự bảo vệ hàm băm).
  - `confirmPassword`: `"mismatch_pass"` (Không khớp với `newPassword`).
