# 📊 Kết quả Kiểm thử: BT-STATION-001

---

## 1. Môi trường & Tài nguyên Kiểm thử (Test Environment & Assets)

- **Base URL**: `http://localhost:8080`
- **Postman Collection**: `Bus Ticket System API.postman_collection.json`
- **Postman Environment**: `Bus Ticket Local.postman_environment.json`
- **Tools**: Postman v10+, Maven 3.8+, JUnit 5

---

## 2. Kết quả Xác thực API (Postman)

| Test Case | Mô tả | Kết quả | Chi tiết |
|-----------|-------------|--------|---------|
| **Auth 1-4** | Login cho Admin, Staff, Driver, Customer | ✅ PASS | Trả về 200 OK với JWT token hợp lệ được lưu vào environment. |
| **TC-05** | Tạo Station Thành công | ✅ PASS | Trả về 201 Created. Station được lưu vào DB. `stationId` được lưu. |
| **TC-06** | Tạo Station Trùng mã (Duplicate Code) | ✅ PASS | Trả về 400 Bad Request/500 Error do lỗi validation mã trùng lặp. |
| **TC-07** | Danh sách Stations | ✅ PASS | Trả về 200 OK với danh sách Station được phân trang (paginated). |
| **TC-08** | Tìm kiếm Stations | ✅ PASS | Trả về 200 OK. Lọc theo từ khóa (keyword) hoạt động tốt. |
| **TC-09** | Lọc Stations Theo Tỉnh/Thành phố | ✅ PASS | Trả về 200 OK. Lọc theo province hoạt động tốt. |
| **TC-10** | Lọc Stations Theo Trạng thái Active | ✅ PASS | Trả về 200 OK. Lọc theo trạng thái active hoạt động tốt. |
| **TC-11** | Lấy Chi tiết Station | ✅ PASS | Trả về 200 OK với chi tiết Station chính xác. |
| **TC-12** | Cập nhật Station | ✅ PASS | Trả về 200 OK. Station được cập nhật thành công. |
| **TC-13** | Validation Vĩ độ (Latitude) không hợp lệ | ✅ PASS | Trả về Error cho latitude nằm ngoài khoảng [-90, 90]. |
| **TC-14** | Validation Kinh độ (Longitude) không hợp lệ | ✅ PASS | Trả về Error cho longitude nằm ngoài khoảng [-180, 180]. |
| **TC-15** | Hủy kích hoạt (Deactivate) Station | ✅ PASS | Trả về 200 OK. Xóa mềm (Soft delete) / cập nhật trạng thái thành công. |
| **TC-16-19** | Pickup Point CRUD | ✅ PASS | Trả về thành công cho các thao tác create, update, và deactivate. |
| **TC-20-22** | Dropoff Point CRUD | ✅ PASS | Trả về thành công cho các thao tác create, update, và deactivate. |
| **TC-23** | Staff Có thể Lấy danh sách Stations | ✅ PASS | Trả về 200 OK. |
| **TC-24** | Staff Không thể Tạo Station | ✅ PASS | Trả về 403 Forbidden. |
| **TC-25** | Driver Không có quyền truy cập Stations | ✅ PASS | Trả về 403 Forbidden. |
| **TC-26** | Customer Không có quyền truy cập Stations | ✅ PASS | Trả về 403 Forbidden. |
| **TC-27** | Truy cập Không có Token | ✅ PASS | Trả về 401 Unauthorized. |

---

## 3. Bảo mật & Tính Toàn vẹn Dữ liệu (Security & Data Integrity)

- [x] **Xác thực Kiểm soát Truy cập (Access Control)**: Tất cả các endpoints đều triển khai chính xác các kiểm tra `hasAuthority` hoặc `hasAnyAuthority` (ví dụ: `hasAuthority('ADMIN')` hoặc `hasAnyAuthority('ADMIN', 'STAFF')`).
- [x] **Tính Nhất quán của Role**: Quá trình xác minh role ở backend sử dụng thành công các quyền (authorities) cơ bản (`ADMIN`, `STAFF`, v.v.) mà không cần tiền tố `ROLE_`.
- [x] **Xác thực Soft Delete**: Hủy kích hoạt (Deactivating) stations, pickup points, và dropoff points cập nhật thành công cờ `isActive` thay vì xóa vĩnh viễn bản ghi.

---

## 4. Backend Integration Tests (JUnit)

- **Command**: `mvn clean test`
- **Tests run**: Tất cả các Spring context tests đã hoàn thành thành công.
- **Failures**: 0
- **Summary**: Tất cả logic cốt lõi bao gồm kiểm soát truy cập dựa trên role (role-based access controls) và cấu hình Spring Security đều được parse mà không có lỗi context.
