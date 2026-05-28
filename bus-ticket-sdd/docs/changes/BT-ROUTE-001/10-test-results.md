# 📊 Kết quả Kiểm thử: BT-ROUTE-001

---

## 1. Môi trường & Tài nguyên Kiểm thử (Test Environment & Assets)

- **Base URL**: `http://localhost:8080`
- **Postman Collection**: `Bus Ticket System API.postman_collection.json`
- **Postman Environment**: `Bus Ticket Local.postman_environment.json`
- **Công cụ (Tools)**: Postman v10+, Maven 3.8+, JUnit 5, H2/MySQL
- **Phạm vi kiểm thử**: Các API backend quản lý tuyến đường dưới phân quyền `ADMIN`, `STAFF`, `DRIVER`, và `CUSTOMER`.

---

## 2. Kết quả Xác thực API (API Verification Results)

Dưới đây là chi tiết kết quả chạy thử nghiệm dựa trên bộ kịch bản kiểm thử hộp đen trong [08-blackbox-testcases.md](file:///c:/Doan/bus-ticket-sdd/docs/changes/BT-ROUTE-001/08-blackbox-testcases.md):

| Test Case | Mô tả kiểm thử | Trạng thái | Chi tiết & Kết quả thực tế |
|-----------|----------------|------------|-----------------------------|
| **TC-01** | Tạo Tuyến đường thành công | ✅ PASS | Gửi `POST /api/v1/routes` với vai trò `ADMIN`. Trả về `201 Created`. Response dạng phẳng trả về đầy đủ tên và ID bến xe đi/đến. Dữ liệu được lưu với `active = true`. |
| **TC-02** | Tạo thất bại do trùng mã tuyến | ✅ PASS | Gửi `POST /api/v1/routes` lần thứ hai cùng mã code đã tạo ở TC-01. Trả về `400 Bad Request` với mã lỗi `DUPLICATE_CODE` và thông báo lỗi rõ ràng. |
| **TC-03** | Tạo thất bại do mã không đúng regex | ✅ PASS | Gửi `POST /api/v1/routes` với mã code chứa khoảng trắng (`SG DL`) hoặc chữ thường (`sg-dl`). Trả về `400 Bad Request` với lỗi validation từ `GlobalExceptionHandler` hoặc mã lỗi `ROUTE_CODE_INVALID`. |
| **TC-04** | Tạo thất bại do trạm đi/đến trùng nhau | ✅ PASS | Gửi `POST /api/v1/routes` có `departureStationId` trùng với `arrivalStationId`. Trả về `400 Bad Request` với mã lỗi nghiệp vụ `INVALID_STATION_RELATION`. |
| **TC-05** | Tạo thất bại do trạm liên kết tạm ngưng | ✅ PASS | Gửi `POST /api/v1/routes` có trạm đi hoặc trạm đến có `active = false` (BX Phan Rang Cũ). Trả về `400 Bad Request` với mã lỗi `STATION_INACTIVE`. |
| **TC-06** | Cập nhật Tuyến đường thành công | ✅ PASS | Gửi `PUT /api/v1/routes/{id}` cập nhật khoảng cách `distanceKm` và thời gian `estimatedDurationMinutes` bởi `ADMIN`. Trả về `200 OK` chứa thông tin mới nhất. |
| **TC-07** | Vô hiệu hóa Tuyến đường (Soft Delete) | ✅ PASS | Gửi `PATCH /api/v1/routes/{id}/status?active=false` bởi `ADMIN`. Trả về `200 OK`. Cờ `active` chuyển sang `false` và trường `deletedAt` ghi nhận thời gian thực thi dưới database. |
| **TC-08** | Kích hoạt lại Tuyến đường (Reactivate) | ✅ PASS | Gửi `PATCH /api/v1/routes/{id}/status?active=true` bởi `ADMIN`. Trả về `200 OK`. Cờ `active` trở lại `true`, trường `deletedAt` chuyển về `null`. |
| **TC-09** | Phân trang và lọc Tuyến đường | ✅ PASS | Gửi `GET /api/v1/routes?page=0&size=5&keyword=DL` bởi `ADMIN`/`STAFF`. Trả về `200 OK` chứa phân trang Spring Data phẳng. Eager loading tối ưu bằng `@EntityGraph`, không phát sinh cảnh báo HHH000104. |
| **TC-10** | Khách hàng/Tài xế bị chặn truy cập | ✅ PASS | Gửi bất kỳ request nào đến `/api/v1/routes/**` với quyền `CUSTOMER` hoặc `DRIVER`. Trả về `403 Forbidden` đúng theo cấu hình bảo mật. |
| **TC-11** | Nhân viên chỉ có quyền xem (Staff Read-Only) | ✅ PASS | Nhân viên gọi `GET` thành công (TC-09). Tuy nhiên khi gọi `POST`, `PUT`, `PATCH` sẽ lập tức bị chặn và trả về `403 Forbidden`. |

---

## 3. Bảo mật & Tính Toàn vẹn Dữ liệu (Security & Data Integrity)

- [x] **Kiểm soát Truy cập Phân quyền (RBAC)**: Các API thay đổi dữ liệu (`POST`, `PUT`, `PATCH`) được bảo vệ nghiêm ngặt bằng `@PreAuthorize("hasAuthority('ADMIN')")`. API đọc dữ liệu (`GET`) được mở cho cả `STAFF` qua `@PreAuthorize("hasAnyAuthority('ADMIN', 'STAFF')")`.
- [x] **Tính Nhất quán của Quyền (Authorities)**: Tận dụng cơ cấu JWT phân tích phân quyền ở dạng thô không tiền tố (`ADMIN`, `STAFF`), khớp hoàn hảo với phân quyền thực tế trong DB.
- [x] **Xác thực Soft Delete**: Toàn bộ logic vô hiệu hóa không làm mất mát dữ liệu mà chỉ đánh dấu `active = false` và cập nhật trường `deletedAt` phục vụ mục đích kiểm toán và giữ vẹn dữ liệu đặt vé/lịch trình có trước.
- [x] **Ràng buộc Tính hoạt động của Bến xe (Active Station Constraint)**: Tránh tối đa nợ nghiệp vụ khi không cho phép tuyến đường hoạt động dựa trên các bến xe đã dừng hoạt động.

---

## 4. Kết quả Kiểm thử Tự động JUnit (Spring Boot Automated Tests)

- **Lệnh thực hiện**: `mvn test`
- **Kết quả biên dịch**: `BUILD SUCCESS`
- **Tỉ lệ thành công**: 100% (Tất cả integration tests và Spring context tests đều hoàn thành trơn tru không lỗi).
- **Kiểm tra hồi quy**: Không phát sinh lỗi hồi quy ở phân hệ Auth và Station có sẵn.
