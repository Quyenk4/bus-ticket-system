# Task List (Đầu việc chi tiết đã hoàn thành)

## 1. Thiết kế các lớp dữ liệu DTO
- [x] Tạo lớp phản hồi chính `MyProfileResponse.java` trong gói `dto/response/`.
- [x] Tạo lớp tóm tắt hồ sơ nhân sự `StaffProfileSummary.java` trong gói `dto/response/`.
- [x] Tạo lớp tóm tắt hồ sơ tài xế `DriverProfileSummary.java` trong gói `dto/response/`.
- [x] Tạo lớp yêu cầu cập nhật `UpdateMyProfileRequest.java` có chặn trường leo thang đặc quyền trong gói `dto/request/`.
- [x] Tạo lớp yêu cầu đổi mật khẩu `ChangePasswordRequest.java` trong gói `dto/request/`.

## 2. Nâng cấp cấu trúc lỗi
- [x] Khai báo thêm 5 mã lỗi hồ sơ cá nhân (`MY_PROFILE_NOT_FOUND`, `CURRENT_PASSWORD_INVALID`, v.v.) trong enum `ErrorCode.java`.

## 3. Nâng cấp tầng Repository
- [x] Bổ sung phương thức tìm kiếm hồ sơ nhân sự theo User ID `findByUserIdAndDeletedAtIsNull` vào `StaffProfileRepository.java`.

## 4. Hiện thực hóa tầng Nghiệp vụ (Service Tier)
- [x] Xây dựng giao diện `MyProfileService.java` định nghĩa các phương thức API nghiệp vụ cá nhân.
- [x] Viết lớp triển khai nghiệp vụ `MyProfileServiceImpl.java`:
  - [x] Triển khai trích xuất người dùng bảo mật từ `SecurityContext`.
  - [x] Triển khai thứ tự ưu tiên vai trò `ADMIN > STAFF > DRIVER > CUSTOMER`.
  - [x] Đảm bảo an toàn null (null-safety) khi tài khoản thiếu hồ sơ nghiệp vụ liên kết.
  - [x] Thực hiện đồng bộ tự động tên và SĐT sang hồ sơ liên kết.
  - [x] Triển khai xác thực mật khẩu cũ bằng BCrypt và chặn sử dụng lại mật khẩu cũ.
  - [x] Thêm giới hạn độ dài mật khẩu đầu vào (6 - 72 ký tự) để chống DDoS băm mật khẩu.

## 5. Tích hợp tầng Điều khiển (Controller Tier)
- [x] Tạo lớp `MyProfileController.java` quản lý các ánh xạ endpoint dưới `/api/v1/me`.
- [x] Bảo vệ phân quyền truy cập nghiêm ngặt và đóng gói phản hồi chuẩn `ApiResponse`.

## 6. Lập trình mã kiểm thử và xác minh
- [x] Viết lớp unit test `MyProfileServiceTest.java` bao phủ toàn bộ 12 kịch bản kiểm thử biên dịch và chạy thành công 100%.
- [x] Thực thi build dự án `mvn clean compile` đạt kết quả BUILD SUCCESS.
- [x] Thực thi kiểm thử tự động `mvn test` đạt kết quả BUILD SUCCESS.
