# Test Data (Dữ liệu đầu vào kiểm thử)

## 1. Dữ liệu tài khoản đăng nhập (Pre-seeded Accounts)
Các tài khoản quản trị và nghiệp vụ được cấu hình trên môi trường local:

| Email | Mật khẩu | Quyền (Roles) | Kết quả kỳ vọng tại Trang Hồ Sơ |
|---|---|---|---|
| `admin@test.com` | `password` | `ADMIN` | Hiển thị loại hồ sơ "Quản trị viên". Thẻ hồ sơ liên kết ghi: "Chưa có hồ sơ nghiệp vụ liên kết". |
| `staff@test.com` | `password` | `STAFF` | Hiển thị loại hồ sơ "Nhân viên". Hiển thị tóm tắt hồ sơ nhân viên nghiệp vụ `STF-0001`. |
| `driver@test.com` | `password` | `DRIVER` | Hiển thị loại hồ sơ "Tài xế". Hiển thị tóm tắt số bằng lái, hạng bằng GPLX tài xế `DRV-0001`. |
| `customer@test.com` | `password` | `CUSTOMER` | Chặn truy cập tuyệt đối ở hệ thống quản lý nội bộ. |

## 2. Đầu vào biểu mẫu kiểm thử (Form Inputs)

### 2.1. Kiểm thử số điện thoại
- **Bộ dữ liệu hợp lệ (Passed)**:
  - `"0909123456"`
  - `"+84909888999"`
- **Bộ dữ liệu không hợp lệ (Failed)**:
  - `"123456"` (Thiếu số lượng chữ số)
  - `"090abcdefg"` (Chứa ký tự chữ cái)
  - `"+84090123456"` (Thừa chữ số)

### 2.2. Kiểm thử mật khẩu
- **Bộ dữ liệu hợp lệ (Passed)**:
  - Mật khẩu hiện tại: `"password"`
  - Mật khẩu mới: `"new_password_strong"`
  - Mật khẩu xác nhận: `"new_password_strong"`
- **Bộ dữ liệu không hợp lệ (Failed)**:
  - Mật khẩu mới: `"abc"` (Ngắn hơn 6 ký tự).
  - Mật khẩu mới: Gồm 75 ký tự (Vượt quá giới hạn băm 72 ký tự).
  - Mật khẩu xác nhận: `"mismatch"` (Không khớp mật khẩu mới).
