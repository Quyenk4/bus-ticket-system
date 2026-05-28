# Danh sách Kiểm tra Chất lượng - BT-MAP-001

Tài liệu kiểm tra và tự đánh giá mã nguồn trước khi tích hợp vào hệ thống nhánh chính.

---

## Các hạng mục Kiểm tra (Self-Review Checklist)

### 1. Đặc tả Cơ sở dữ liệu & Entity
- [x] Các thuộc tính `latitude` và `longitude` trong thực thể `Station.java`, `PickupPoint.java`, `DropoffPoint.java` được đổi sang `BigDecimal`.
- [x] Chú thích `@Column(precision = 10, scale = 7)` được cấu hình chính xác để sinh mã cột dạng `DECIMAL(10, 7)`.
- [x] Quá trình seed dữ liệu mẫu trong `DemoDataSeeder.java` sử dụng hàm chuyển đổi kiểu dữ liệu an toàn `BigDecimal.valueOf(doubleValue)` để tránh lỗi biên dịch.

### 2. Xác thực và Bảo mật Dữ liệu DTOs
- [x] Xác thực dải biên giới tọa độ địa lý sử dụng `@DecimalMin` và `@DecimalMax` chính xác (Vĩ độ: `-90` đến `90`, Kinh độ: `-180` đến `180`).
- [x] Lớp request DTO (`StationRequest`, `PointRequest`) và response DTO (`StationResponse`, `PointResponse`) đều cập nhật sang kiểu dữ liệu `BigDecimal`.
- [x] Thêm thuộc tính `mapUrl` đầy đủ trong cấu trúc phản hồi Response.

### 3. Logic Nghiệp vụ & Tiện ích Vị trí
- [x] Lớp `MapUrlHelper` sử dụng `BigDecimal.toPlainString()` để loại bỏ hoàn toàn các ký tự khoa học phức tạp như `E` hay `e`.
- [x] Hàm `validateCoordinatesPair` ném ra lỗi `IllegalArgumentException` chính xác kèm thông điệp tiếng Việt tiêu chuẩn nếu đối số tọa độ địa lý bị lệch cặp.
- [x] Phát sinh liên kết bản đồ hoạt động đúng đắn: trả về `null` thay vì một đường dẫn lỗi nếu dữ liệu tọa độ không đầy đủ.

### 4. Kiểm thử tự động (Quality Assurance)
- [x] Tệp tin `MapUrlHelperTest.java` bao phủ đầy đủ kịch bản tọa độ âm/dương/rỗng và kiểm tra lỗi lệch cặp.
- [x] Tệp tin `StationServiceMapTest.java` xác nhận cơ chế chặn lỗi của Service hoạt động hoàn hảo khi cập nhật bến xe bị thiếu tọa độ.
- [x] Tất cả kiểm thử tự động của hệ thống chạy thành công với kết quả **BUILD SUCCESS**.
