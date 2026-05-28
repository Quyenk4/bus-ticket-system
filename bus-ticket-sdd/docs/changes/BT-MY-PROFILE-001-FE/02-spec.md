# Specification (Đặc tả Giao diện & Ràng buộc)

## 1. Routing & Phân quyền truy cập
- **Đường dẫn**: `/internal/me/profile`
- **Quyền hạn cho phép (Roles Allowed)**: `ADMIN`, `STAFF`, `DRIVER` (Chặn tuyệt đối `CUSTOMER` ở phân hệ nội bộ này).

## 2. API Mapping & Lọc tham số
| API Endpoint | Method | Payloads / Params | Tác dụng giao diện |
|---|---|---|---|
| `/api/v1/me/profile` | `GET` | Không | Tải thông tin hồ sơ của tôi (chỉ gọi 1 lần khi mount). |
| `/api/v1/me/profile` | `PUT` | `{ fullName, phone }` | Cập nhật hồ sơ cơ bản. |
| `/api/v1/me/change-password` | `PATCH` | `{ currentPassword, newPassword, confirmPassword }` | Đổi mật khẩu. |

---

## 3. Đặc tả giao diện chi tiết

### 3.1. Phân loại Badges vai trò (Roles Badges)
Đồng bộ với quản lý người dùng:
- `ADMIN`: Màu tím/chàm (`bg-purple-50 text-purple-700 border-purple-200`)
- `STAFF`: Màu xanh dương (`bg-blue-50 text-blue-700 border-blue-200`)
- `DRIVER`: Màu xanh lá (`bg-emerald-50 text-emerald-700 border-emerald-250`)
- `CUSTOMER`: Màu xám (`bg-gray-50 text-gray-700 border-gray-200`)

### 3.2. Hiển thị Loại hồ sơ nghiệp vụ tiếng Việt (profileType)
- `ADMIN` -> "Quản trị viên"
- `STAFF` -> "Nhân viên"
- `DRIVER` -> "Tài xế"
- `CUSTOMER` -> "Khách hàng"

### 3.3. Ràng buộc các trường Nhập liệu (Form Constraints)
- **Họ và tên**: Bắt buộc, không quá 100 ký tự.
- **Số điện thoại**: Bắt đầu bằng `0` hoặc `+84`, gồm 9-10 số tiếp theo. Kiểm tra regex trực tiếp `^(0|\+84)[0-9]{9,10}$`.
- **Mật khẩu**:
  - Tối thiểu 6 ký tự, tối đa 72 ký tự.
  - Các ô nhập mật khẩu có nút Show/Hide riêng biệt.
  - Tự động điền (Autocomplete): `current-password` và `new-password`.
  - Hỗ trợ phím tắt `Escape` để đóng nhanh.
- **Hồ sơ liên kết rỗng**: Nếu người dùng là ADMIN hoặc không có liên kết hồ sơ nghiệp vụ, hiển thị một thẻ rỗng (empty card) sạch sẽ, tránh hiển thị các bảng rỗng bị vỡ.
- **Trạng thái lỗi tải**: Khi gọi API lấy hồ sơ bị thất bại, hiển thị nút bấm "Thử lại ngay" trực quan để khôi phục thay vì crash màn hình.
