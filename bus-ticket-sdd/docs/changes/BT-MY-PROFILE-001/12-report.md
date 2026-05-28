# Release & Integration Report (Báo cáo phát hành và tích hợp)

## 1. Kết quả đạt được (Key Deliverables)
Phân hệ API Backend cho chức năng "Tài khoản của tôi" (`BT-MY-PROFILE-001`) đã được phát triển hoàn tất và tích hợp thành công vào cấu trúc dự án `bus-ticket-be`:
- **API tự phục vụ cá nhân hoàn chỉnh**: Triển khai 3 endpoints chính xác: Lấy thông tin hồ sơ (`GET /me/profile`), Cập nhật thông tin cơ bản (`PUT /me/profile`), và Đổi mật khẩu (`PATCH /me/change-password`).
- **An toàn bảo mật tăng cường**: 
  - Khóa chặt tính bất biến của email đăng nhập đăng ký, vai trò, trạng thái kích hoạt.
  - Ngăn chặn triệt để tấn công leo thang tham số.
  - Trim khoảng trắng mật khẩu và giới hạn độ dài mật khẩu mới tối đa 72 ký tự để tránh rủi ro CPU exhaustion.
  - Sử dụng BCrypt băm mật khẩu bảo mật và so khớp mật khẩu cũ thông qua `passwordEncoder.matches`.
- **Đồng bộ tự động và Null Safety**:
  - Trả về tóm tắt hồ sơ `null` an toàn khi tài khoản chưa được gán hồ sơ nghiệp vụ.
  - Tự động cập nhật `fullName` và `phone` đồng thời kích hoạt thay đổi `updatedAt` của User cùng hồ sơ Staff/Driver liên kết tương ứng.
- **SDD Blueprints**: Trọn bộ 12 tài liệu thiết kế đã được ban hành đầy đủ bằng tiếng Việt tại `bus-ticket-sdd/docs/changes/BT-MY-PROFILE-001/`.

## 2. Danh sách các file thay đổi (Change Log)

### 2.1. DTO Tier
- `[NEW]` [MyProfileResponse.java](file:///c:/Doan/bus-ticket-be/src/main/java/com/quyen/bus_ticket_be/dto/response/MyProfileResponse.java)
- `[NEW]` [StaffProfileSummary.java](file:///c:/Doan/bus-ticket-be/src/main/java/com/quyen/bus_ticket_be/dto/response/StaffProfileSummary.java)
- `[NEW]` [DriverProfileSummary.java](file:///c:/Doan/bus-ticket-be/src/main/java/com/quyen/bus_ticket_be/dto/response/DriverProfileSummary.java)
- `[NEW]` [UpdateMyProfileRequest.java](file:///c:/Doan/bus-ticket-be/src/main/java/com/quyen/bus_ticket_be/dto/request/UpdateMyProfileRequest.java)
- `[NEW]` [ChangePasswordRequest.java](file:///c:/Doan/bus-ticket-be/src/main/java/com/quyen/bus_ticket_be/dto/request/ChangePasswordRequest.java)

### 2.2. ErrorCodes, Repository & Service Layer
- `[MODIFY]` [ErrorCode.java](file:///c:/Doan/bus-ticket-be/src/main/java/com/quyen/bus_ticket_be/exception/ErrorCode.java) (Khai báo mã lỗi mới).
- `[MODIFY]` [StaffProfileRepository.java](file:///c:/Doan/bus-ticket-be/src/main/java/com/quyen/bus_ticket_be/repository/StaffProfileRepository.java) (Bổ sung `findByUserIdAndDeletedAtIsNull`).
- `[NEW]` [MyProfileService.java](file:///c:/Doan/bus-ticket-be/src/main/java/com/quyen/bus_ticket_be/service/MyProfileService.java) (Giao diện dịch vụ).
- `[NEW]` [MyProfileServiceImpl.java](file:///c:/Doan/bus-ticket-be/src/main/java/com/quyen/bus_ticket_be/service/impl/MyProfileServiceImpl.java) (Hiện thực hóa nghiệp vụ, null safety, đồng bộ và đổi mật khẩu).

### 2.3. Controller & Testing
- `[NEW]` [MyProfileController.java](file:///c:/Doan/bus-ticket-be/src/main/java/com/quyen/bus_ticket_be/controller/MyProfileController.java) (Controller, endpoints).
- `[NEW]` [MyProfileServiceTest.java](file:///c:/Doan/bus-ticket-be/src/test/java/com/quyen/bus_ticket_be/service/MyProfileServiceTest.java) (JUnit 5 + Mockito Unit Tests).

## 3. Trạng thái biên dịch và kiểm thử
- **Biên dịch dự án (`mvn clean compile`)**: Đạt **BUILD SUCCESS**.
- **Chạy suite kiểm thử (`mvn test`)**: Đạt **BUILD SUCCESS**, chạy thành công 63/63 tests không phát sinh bất kỳ lỗi nào.
