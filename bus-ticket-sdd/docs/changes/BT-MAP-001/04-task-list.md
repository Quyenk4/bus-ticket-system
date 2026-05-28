# Danh sách Nhiệm vụ Chi tiết - BT-MAP-001

Danh sách các bước triển khai chi tiết cho quá trình tích hợp bản đồ và vị trí cơ sở.

---

## Phân rã Công việc (Task Decomposition)

### 1. Phân tầng Tiện ích & Xác thực
- [x] Tạo mới lớp `MapUrlHelper.java` trong gói `com.quyen.bus_ticket_be.util`
- [x] Lập trình thuật toán định dạng Google Maps `generateGoogleMapUrl` sử dụng `toPlainString()`
- [x] Thiết lập ràng buộc xác thực chéo `validateCoordinatesPair` đảm bảo cặp vĩ độ/kinh độ luôn đầy đủ

### 2. Thực thể & Định dạng Schema CSDL
- [x] Chuyển đổi thuộc tính tọa độ sang `BigDecimal` và chú thích `@Column(precision = 10, scale = 7)` cho `Station.java`
- [x] Cấu trúc tương tự kiểu dữ liệu tọa độ cho thực thể `PickupPoint.java`
- [x] Cấu trúc tương tự kiểu dữ liệu tọa độ cho thực thể `DropoffPoint.java`
- [x] Cập nhật hàm dựng dữ liệu mẫu `createStationIfNotExist` trong `DemoDataSeeder.java` để chuyển đổi `Double` sang `BigDecimal` an toàn

### 3. Cấu trúc Lớp Dữ liệu DTO
- [x] Cải tiến `StationRequest.java` sử dụng `@DecimalMin` / `@DecimalMax` và `BigDecimal`
- [x] Cải tiến `PointRequest.java` sử dụng `@DecimalMin` / `@DecimalMax` và `BigDecimal`
- [x] Bổ sung trường `mapUrl` và chuyển đổi tọa độ sang `BigDecimal` cho `StationResponse.java`
- [x] Bổ sung trường `mapUrl` và chuyển đổi tọa độ sang `BigDecimal` cho `PointResponse.java`

### 4. Logic Nghiệp vụ Phân tầng Dịch vụ
- [x] Tích hợp kiểm tra cặp tọa độ địa lý trước khi lưu vào `StationServiceImpl.java`
- [x] Gắn tính năng tự động phát sinh chuỗi `mapUrl` khi ánh xạ bến xe trong `StationServiceImpl.java`
- [x] Tích hợp kiểm tra cặp tọa độ và gắn `mapUrl` cho nghiệp vụ điểm đón `PickupPointServiceImpl.java`
- [x] Tích hợp kiểm tra cặp tọa độ và gắn `mapUrl` cho nghiệp vụ điểm trả `DropoffPointServiceImpl.java`

### 5. Cổng kết nối API & Bảo mật
- [x] Khai báo điểm cuối `GET /api/v1/stations/{id}/map` trong `StationController.java`
- [x] Phân quyền truy cập `@PreAuthorize("hasAnyAuthority('ADMIN', 'STAFF')")` để bảo vệ dữ liệu bản đồ

### 6. Viết mã Kiểm thử tự động (Unit Tests)
- [x] Lập trình tệp tin kiểm thử `MapUrlHelperTest.java` bao phủ các trường hợp âm, dương, rỗng và ném lỗi xác thực
- [x] Lập trình tệp tin kiểm thử Mockito `StationServiceMapTest.java` đảm bảo quy trình CRUD và kiểm soát cặp tọa độ hoạt động ổn định

### 7. Biên dịch & Kiểm tra Hệ thống
- [x] Chạy lệnh kiểm thử tự động toàn diện: `mvn clean compile` và `mvn test`
- [x] Kiểm tra định dạng serialization dữ liệu đầu ra không chứa ký tự mũ số học khoa học
