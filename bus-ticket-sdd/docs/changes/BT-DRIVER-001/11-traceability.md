# 11 - Ma Trận Nguồn Gốc (Traceability Matrix)

Ma trận Traceability này chứng minh rằng mọi yêu cầu nghiệp vụ đều đã được ánh xạ tới code Implementation và có bộ Test tương ứng để kiểm chứng chất lượng.

| Yêu cầu Nghiệp Vụ (Requirement) | Component Triển Khai (Implementation) | Phương pháp Xác minh (Verification) |
|---|---|---|
| **Driver CRUD** - Hỗ trợ tạo, sửa, lấy danh sách, lấy chi tiết thông tin tài xế. | `DriverController`, `DriverServiceImpl`, `DriverRepository` | API Test, Blackbox TC (TC-DRV-01, TC-DRV-06). |
| **Soft Delete** - Chỉ đánh dấu `deletedAt`, không hard delete record. | Hàm `changeStatus` trong `DriverServiceImpl`, Field `active` tại `Driver` | Mockito Unit Test `changeStatus_Success`, Blackbox TC (TC-DRV-09). |
| **Availability** - Bật tắt khả năng nhận chuyến của tài xế độc lập với status. | Hàm `changeAvailability` trong `DriverServiceImpl`, API PATCH `/availability` | Mockito Unit Test `changeAvailability_Success`, Blackbox TC (TC-DRV-10). |
| **Bảo mật (Authorization)** - ADMIN toàn quyền, STAFF chỉ xem. | `@PreAuthorize` tại `DriverController` | Unit Test Security, Blackbox TC (TC-DRV-11). |
| **Tính Hợp lệ (Validation)** - Chặn trùng lặp, Regex Điện thoại, Ngày hết hạn GPLX tương lai. | Annotation `DriverRequest`, Hàm `validateUniqueFields` | Mockito Exception Test, Blackbox TC (TC-DRV-02..TC-DRV-05). |
