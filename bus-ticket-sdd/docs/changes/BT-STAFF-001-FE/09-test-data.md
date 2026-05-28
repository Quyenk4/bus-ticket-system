# Test Data (Dữ liệu kiểm thử)

## 1. Dữ liệu tài khoản đăng nhập (Pre-seeded Accounts)
Dưới đây là các tài khoản mặc định dùng để kiểm thử phân quyền truy cập (RBAC) trên môi trường local:

| Email | Mật khẩu | Quyền (Roles) | Mục đích kiểm thử |
|---|---|---|---|
| `admin@test.com` | `password` | `ADMIN` | Kiểm thử toàn quyền chỉnh sửa (CRUD, Link, Unlink, Status, Delete). |
| `staff@test.com` | `password` | `STAFF` | Kiểm thử chế độ chỉ đọc (Read-only), ẩn các nút thao tác. |
| `driver@test.com` | `password` | `DRIVER` | Kiểm thử chặn truy cập route quản trị nhân viên. |
| `customer@test.com` | `password` | `CUSTOMER` | Kiểm thử chặn truy cập tuyệt đối. |

## 2. Danh sách tài khoản khả dụng cho liên kết (Available users for link)
Các tài khoản có vai trò `STAFF` trong User Management chưa liên kết với hồ sơ nhân sự nào:
- `staff-seller@test.com` (Quyền: STAFF)
- `staff-ops@test.com` (Quyền: STAFF)
- `staff-checkin@test.com` (Quyền: STAFF)

## 3. Dữ liệu kiểm thử ngoại lệ (Negative Test Inputs)
- **Số điện thoại không hợp lệ**: `12345`, `090abcdefg`, `01234567890` (11 số nhưng không phải đầu số cho phép).
- **Email không hợp lệ**: `banve@`, `banve@test`, `@test.com`.
- **Mã nhân viên sai định dạng**: `NV-0001` (không bắt đầu bằng STF-).
