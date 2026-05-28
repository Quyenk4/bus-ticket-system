# Implementation Plan (Thiết kế và Triển khai chi tiết)

## 1. Thiết kế các Lớp DTO

### 1.1. MyProfileResponse
* Ánh xạ thông tin người dùng đang hoạt động và hồ sơ đi kèm:
  - `userId` (UUID): ID của người dùng.
  - `email` (String): Email đăng nhập.
  - `fullName` (String): Họ và tên.
  - `phone` (String): Số điện thoại liên hệ.
  - `roles` (Set<String>): Tập hợp các quyền.
  - `active` (boolean): Trạng thái hoạt động của tài khoản.
  - `profileType` (String): ADMIN, STAFF, DRIVER, CUSTOMER.
  - `staffProfile` (StaffProfileSummary): Thông tin nhân viên (nếu có).
  - `driverProfile` (DriverProfileSummary): Thông tin tài xế (nếu có).

### 1.2. StaffProfileSummary & DriverProfileSummary
* Chứa thông tin rút gọn, loại bỏ các liên kết vòng hoặc dữ liệu hệ thống dư thừa.
* `StaffProfileSummary` đính kèm thêm `positionLabel` tiếng Việt thân thiện phục vụ frontend.

---

## 2. Thiết kế Lớp Nghiệp vụ (Service Layer)

### 2.1. MyProfileServiceImpl
* **`getMyProfile()`**:
  - Lấy email từ `SecurityContextHolder`.
  - Truy tìm `User`. Nếu không có, ném lỗi `MY_PROFILE_NOT_FOUND`.
  - Phân loại `profileType` theo ưu tiên `ADMIN > STAFF > DRIVER > CUSTOMER`.
  - Tìm kiếm và đính kèm hồ sơ liên kết an toàn (Null safety).
* **`updateMyProfile(UpdateMyProfileRequest request)`**:
  - Ghi đè duy nhất trường `fullName` và `phone` (sau khi đã `trim()`).
  - Kiểm tra số điện thoại Việt Nam hợp lệ.
  - Đồng bộ tự động sang `StaffProfile` (qua `staffProfileRepository.findByUserIdAndDeletedAtIsNull`) hoặc `Driver` (qua `user.getDriver()`).
* **`changePassword(ChangePasswordRequest request)`**:
  - Thực hiện `trim()` mật khẩu đầu vào.
  - Chặn mật khẩu trống hoặc quá dài (>72 ký tự).
  - So sánh mật khẩu cũ bằng `passwordEncoder.matches(newPassword, user.getPassword())` để ngăn chặn sử dụng lại mật khẩu cũ.
  - Mã hóa bằng `passwordEncoder.encode(newPassword)` và lưu.

---

## 3. Thiết kế Lớp Điều khiển (Controller Layer)

### 3.1. MyProfileController
* Khai báo endpoint `/api/v1/me`.
* Bảo vệ toàn bộ lớp bằng `@PreAuthorize("isAuthenticated()")`.
* Đảm bảo mọi kết quả và lỗi ngoại lệ đều được đóng gói dưới dạng `ApiResponse` chuẩn.
