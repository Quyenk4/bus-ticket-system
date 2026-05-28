# Test Plan (Kế hoạch kiểm thử)

## 1. Mục tiêu kiểm thử
Xác minh tính đúng đắn của phân hệ API "Tài khoản của tôi" (`BT-MY-PROFILE-001`), bao gồm việc truy xuất hồ sơ cá nhân theo đúng thứ tự ưu tiên vai trò, đảm bảo an toàn null (null-safety), đồng bộ chính xác dữ liệu sang hồ sơ nghiệp vụ, kiểm tra ràng buộc đổi mật khẩu và ngăn chặn leo thang đặc quyền thông qua ghi đè tham số.

## 2. Phạm vi kiểm thử
- **Kiểm thử đơn vị tự động (Unit Test)**:
  - Lấy thông tin cá nhân của ADMIN, STAFF (có liên kết), DRIVER (có liên kết), CUSTOMER.
  - Lấy thông tin cá nhân của STAFF/DRIVER chưa có liên kết hồ sơ (đảm bảo trả về tóm tắt hồ sơ nghiệp vụ là `null` một cách an toàn).
  - Cập nhật thông tin cá nhân cơ bản thành công (`fullName`, `phone`) và đồng bộ chính xác dữ liệu sang hồ sơ nhân viên/tài xế liên kết tương ứng.
  - Kiểm tra tính bất biến của các trường cấm chỉnh sửa (`email`, `roles`, `active`).
  - Đổi mật khẩu thành công bằng cách kiểm tra mật khẩu hiện tại trùng khớp.
  - Từ chối đổi mật khẩu khi: sai mật khẩu hiện tại, mật khẩu mới trùng mật khẩu hiện tại, mật khẩu xác nhận không khớp, mật khẩu mới trống hoặc quá dài (>72 ký tự).
- **Kiểm thử tích hợp & Bảo mật**:
  - Xác thực chặn các cuộc gọi API từ người dùng chưa đăng nhập.
  - Đảm bảo Spring Security bắt lỗi và trả về ApiResponse định dạng chuẩn.

## 3. Thực thi kiểm thử
- Chạy toàn bộ các ca kiểm thử tự động của dự án bằng Maven:
  ```bash
  mvn test
  ```
- Bộ test suite `MyProfileServiceTest` sẽ kiểm thử độc lập logic nghiệp vụ sử dụng Mockito để cô lập các tương tác cơ sở dữ liệu.
