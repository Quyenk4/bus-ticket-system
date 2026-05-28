# 04 - Danh Sách Công Việc (Task List)

Dưới đây là danh sách các checklist công việc đã được thực hiện và hoàn thành trong phạm vi ticket `BT-DRIVER-001`.

- [x] Tạo `LicenseClass` enum
- [x] Tạo `Driver` entity với đầy đủ field theo yêu cầu
- [x] Tạo `DriverRepository` với phương thức `searchDrivers` và phân trang
- [x] Cập nhật file `ErrorCode.java` để bổ sung mã lỗi của Driver
- [x] Tạo `DriverRequest` DTO với validation (Regex số điện thoại VN, ngày hết hạn ở tương lai)
- [x] Tạo `DriverResponse` DTO
- [x] Tạo interface `DriverService` 
- [x] Khởi tạo class `DriverServiceImpl` xử lý logic (Deduplication, Validation, Update, Soft Delete)
- [x] Tạo REST Controller `DriverController` phân quyền với `@PreAuthorize("hasAuthority('ADMIN')")`
- [x] Xây dựng script `DriverSeeder.java` và tích hợp rule kiểm tra property `app.seed.enabled`
- [x] Viết Unit Test `DriverServiceTest`
- [x] Biên dịch project thành công bằng lệnh `mvn clean compile`
- [x] Chạy tất cả test cases thông qua `mvn test` đạt 100% Pass
- [x] Xây dựng hoàn chỉnh bộ hồ sơ tài liệu SDD 12 files
