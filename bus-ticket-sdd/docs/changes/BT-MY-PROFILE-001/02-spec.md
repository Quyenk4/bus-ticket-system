# Specification (Đặc tả API & Quy tắc nghiệp vụ)

## 1. Danh sách các endpoints

Tất cả các endpoints trong phân hệ này đều yêu cầu người dùng phải đăng nhập (`isAuthenticated()`):

### 1.1. Lấy thông tin tài khoản hiện tại
* **Method**: `GET`
* **Endpoint**: `/api/v1/me/profile`
* **Mô tả**: Trả về thông tin cá nhân của người dùng đăng nhập cùng tóm tắt hồ sơ nghiệp vụ liên kết (nếu có).
* **Kết quả trả về**: `ApiResponse<MyProfileResponse>`

### 1.2. Cập nhật thông tin tài khoản cá nhân
* **Method**: `PUT`
* **Endpoint**: `/api/v1/me/profile`
* **Mô tả**: Cập nhật họ tên và số điện thoại, tự động đồng bộ sang hồ sơ nghiệp vụ.
* **Payload đầu vào**: `UpdateMyProfileRequest`
* **Kết quả trả về**: `ApiResponse<MyProfileResponse>`

### 1.3. Tự thay đổi mật khẩu đăng nhập
* **Method**: `PATCH`
* **Endpoint**: `/api/v1/me/change-password`
* **Mô tả**: Cho phép người dùng thay đổi mật khẩu của chính mình.
* **Payload đầu vào**: `ChangePasswordRequest`
* **Kết quả trả về**: `ApiResponse<Void>`

---

## 2. Quy tắc nghiệp vụ chi tiết (Business Rules)

### 2.1. Phân loại và Ưu tiên vai trò (Role Priority)
Khi người dùng có nhiều vai trò, hệ thống sẽ xác định loại hồ sơ (`profileType`) theo thứ tự ưu tiên giảm dần:
```
ADMIN > STAFF > DRIVER > CUSTOMER
```
- Nếu có quyền `ADMIN` -> Trả về `profileType = ADMIN`, không đính kèm thông tin nhân sự/tài xế.
- Nếu có quyền `STAFF` -> Trả về `profileType = STAFF`, đính kèm thông tin `StaffProfile` liên kết (trả về `null` nếu chưa được liên kết).
- Nếu có quyền `DRIVER` -> Trả về `profileType = DRIVER`, đính kèm thông tin `Driver` liên kết (trả về `null` nếu chưa được liên kết).
- Các trường hợp còn lại -> Trả về `profileType = CUSTOMER`.

### 2.2. Null Safety trong liên kết hồ sơ
Nếu vai trò là `STAFF` hoặc `DRIVER` nhưng hồ sơ tương ứng chưa được liên kết (hoặc đã bị xóa mềm), hệ thống **không được** ném lỗi ngoại lệ, mà phải trả về giá trị tóm tắt là `null` một cách an toàn.

### 2.3. Ràng buộc đổi mật khẩu
- Mật khẩu hiện tại phải trùng khớp với cơ sở dữ liệu.
- Mật khẩu mới không được giống với mật khẩu cũ (kiểm tra bằng `passwordEncoder.matches`).
- Mật khẩu mới và mật khẩu xác nhận phải trùng khớp nhau.
- Độ dài mật khẩu mới tối thiểu 6 ký tự, tối đa 72 ký tự. Các chuỗi nhập vào được `trim()` khoảng trắng ở cả hai đầu.
