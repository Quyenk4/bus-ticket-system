# Kế hoạch Triển khai Chi tiết - BT-MAP-001

Kế hoạch này trình bày cụ thể các bước lập trình, cấu trúc tệp tin sửa đổi và thiết kế kiểm thử.

---

## 1. Cải tiến tầng Cơ sở dữ liệu & Thực thể
Để chuyển đổi kiểu dữ liệu tọa độ địa lý một cách an toàn và tối ưu, chúng tôi cập nhật ba thực thể chính: `Station`, `PickupPoint` và `DropoffPoint`.

### Kịch bản Thay đổi Cấu trúc SQL Di cư (Database Migration Script)
Nhằm tăng tính an toàn và không chỉ dựa hoàn toàn vào cơ chế tự động cập nhật của Hibernate (`ddl-auto=update`), chúng tôi chuẩn bị sẵn kịch bản SQL Server thay đổi cột rõ ràng phục vụ bảo trì:

```sql
-- 1. Cập nhật bảng stations
ALTER TABLE stations
ALTER COLUMN latitude DECIMAL(10,7);

ALTER TABLE stations
ALTER COLUMN longitude DECIMAL(10,7);

-- 2. Cập nhật bảng pickup_points
ALTER TABLE pickup_points
ALTER COLUMN latitude DECIMAL(10,7);

ALTER TABLE pickup_points
ALTER COLUMN longitude DECIMAL(10,7);

-- 3. Cập nhật bảng dropoff_points
ALTER TABLE dropoff_points
ALTER COLUMN latitude DECIMAL(10,7);

ALTER TABLE dropoff_points
ALTER COLUMN longitude DECIMAL(10,7);
```

---

## 2. Xây dựng Lớp xác thực & Tiện ích chung (`MapUrlHelper.java`)
Tạo mới một lớp tiện ích dùng chung nằm trong gói `com.quyen.bus_ticket_be.util` để quản trị:
* **Tạo liên kết bản đồ**:
  Sử dụng `BigDecimal.toPlainString()` để định dạng chuỗi số thập phân rõ ràng, loại bỏ hoàn toàn các ký tự viết tắt khoa học.
* **Xác thực cặp tọa độ**:
  Kiểm tra logic chéo giữa vĩ độ và kinh độ. Ném ra lỗi `IllegalArgumentException` nếu thông số nhập vào không đồng bộ (thiếu một trong hai).

---

## 3. Cập nhật API Request/Response DTOs
* Điều chỉnh thuộc tính vĩ độ (`latitude`) và kinh độ (`longitude`) từ kiểu dữ liệu nguyên bản `Double` sang `BigDecimal`.
* Đăng ký bộ quy tắc xác thực phạm vi địa lý bằng cách sử dụng `@DecimalMin` và `@DecimalMax` trên các trường yêu cầu tương ứng của `StationRequest` và `PointRequest`.
* Bổ sung thuộc tính `mapUrl` kiểu chuỗi ký tự (`String`) vào `StationResponse` và `PointResponse`.

---

## 4. Cải tiến Logic Phân tầng Dịch vụ (Service Layer)
* **Xác thực trước khi lưu**:
  Tích hợp lệnh gọi `MapUrlHelper.validateCoordinatesPair` vào các phương thức `create` và `update` của bến xe, điểm đón và điểm trả khách.
* **Ánh xạ chuỗi liên kết**:
  Cập nhật phương thức dịch ngược dữ liệu `mapToResponse` để tự động tính toán thuộc tính `mapUrl` thông qua phương thức `MapUrlHelper.generateGoogleMapUrl`.

---

## 5. Mở rộng Cổng API (Controllers)
* Bổ sung điểm cuối xử lý `GET /api/v1/stations/{id}/map` vào lớp `StationController`.
* Tái sử dụng nghiệp vụ `stationService.getStationById(id)` sẵn có để đảm bảo API hoạt động nhanh chóng, ổn định và bảo mật thông qua cấu hình phân quyền `@PreAuthorize("hasAnyAuthority('ADMIN', 'STAFF')")`.
