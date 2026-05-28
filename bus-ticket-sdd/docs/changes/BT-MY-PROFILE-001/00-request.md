# Request: BT-MY-PROFILE-001 (Backend My Profile & Change Password)

## 1. Bối cảnh (Context)
Để hoàn thiện hệ thống quản lý bán vé xe khách nội bộ và cổng thông tin người dùng, chúng ta cần cung cấp chức năng "Tài khoản của tôi" (My Profile & Change Password). Chức năng này cho phép bất kỳ người dùng nào đang đăng nhập tự quản lý thông tin cá nhân cơ bản và tự thay đổi mật khẩu đăng nhập mà không cần phụ thuộc vào quản trị viên hệ thống.

## 2. Mục tiêu (Goals)
Xây dựng phân hệ API tự phục vụ bảo mật, an toàn và tối ưu:
- **Tự phục vụ (Self-service)**: Áp dụng cho mọi vai trò đăng nhập gồm `ADMIN`, `STAFF`, `DRIVER`, và `CUSTOMER`.
- **Ràng buộc bảo mật tuyệt đối**: 
  - Không cho phép người dùng tự thay đổi vai trò (`roles`), tự kích hoạt/khóa tài khoản (`active`), hoặc tự sửa đổi email làm ảnh hưởng tới danh tính đăng nhập.
  - Ngăn chặn việc sửa đổi thông tin nghiệp vụ nội bộ của Nhân viên (`staffCode`, `position`) hoặc Tài xế (`driverCode`, bằng lái GPLX).
  - Tránh rủi ro DDoS hàm băm thông qua việc giới hạn độ dài mật khẩu mới tối đa 72 ký tự.
  - Chặn trùng lặp mật khẩu: So sánh mật khẩu mới với mật khẩu cũ bằng BCrypt trước khi cập nhật.
- **Đồng bộ tự động (Profile Sync)**: Khi người dùng cập nhật `fullName` hoặc `phone`, nếu đã liên kết với `StaffProfile` hoặc `DriverProfile` tương ứng, hệ thống tự động đồng bộ để tránh không đồng nhất dữ liệu.
- **Null Safety**: Xử lý mượt mà các trường hợp tài khoản mang vai trò `STAFF` hoặc `DRIVER` nhưng chưa được liên kết với hồ sơ nghiệp vụ tương ứng (trả về tóm tắt hồ sơ là `null` thay vì ném lỗi hệ thống).

## 3. Phạm vi (Scope)
- **In Scope**:
  - Định nghĩa các lớp DTO (`MyProfileResponse`, `UpdateMyProfileRequest`, `ChangePasswordRequest`, v.v.).
  - Bổ sung truy vấn và cài đặt `MyProfileService`, `MyProfileServiceImpl`.
  - Thiết lập API endpoints dưới Controller `/api/v1/me` với phân quyền `@PreAuthorize("isAuthenticated()")`.
  - Tích hợp 100% mã kiểm thử đơn vị bao phủ các luồng nghiệp vụ.
- **Out of Scope**:
  - Tải ảnh đại diện (avatar upload) lên server.
  - Đổi email đăng nhập.
  - Đổi mật khẩu qua mã xác thực OTP/SMS hoặc quên mật khẩu (sẽ phát triển ở các tickets sau).
