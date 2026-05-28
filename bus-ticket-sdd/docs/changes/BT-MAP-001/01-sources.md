# Danh sách Nguồn & Tệp tin Ảnh hưởng - BT-MAP-001

Tài liệu này theo dõi toàn bộ các tệp tin mã nguồn và cấu trúc cơ sở dữ liệu bị ảnh hưởng trong đợt triển khai tích hợp bản đồ cơ sở.

---

## 1. Cơ sở Dữ liệu (Database Tables)
Các cột vị trí tọa độ được cập nhật/thêm mới vào các bảng cơ sở dữ liệu hiện hữu:
* **Bảng `stations`**:
  * `latitude`: Chuyển đổi từ `float` sang `DECIMAL(10, 7)`.
  * `longitude`: Chuyển đổi từ `float` sang `DECIMAL(10, 7)`.
* **Bảng `pickup_points`**:
  * `latitude`: Thêm mới / Thay đổi thành `DECIMAL(10, 7)`.
  * `longitude`: Thêm mới / Thay đổi thành `DECIMAL(10, 7)`.
* **Bảng `dropoff_points`**:
  * `latitude`: Thêm mới / Thay đổi thành `DECIMAL(10, 7)`.
  * `longitude`: Thêm mới / Thay đổi thành `DECIMAL(10, 7)`.

---

## 2. Mã nguồn Backend (Java Classes)
Toàn bộ mã nguồn chịu tác động trực tiếp bao gồm các phân tầng Entity, DTO, Service và Controller:

### Thực thể Cốt lõi (Entities)
1. `c:\Doan\bus-ticket-be\src\main\java\com\quyen\bus_ticket_be\entity\Station.java`
2. `c:\Doan\bus-ticket-be\src\main\java\com\quyen\bus_ticket_be\entity\PickupPoint.java`
3. `c:\Doan\bus-ticket-be\src\main\java\com\quyen\bus_ticket_be\entity\DropoffPoint.java`

### Đối tượng Vận chuyển Dữ liệu (DTOs)
1. `c:\Doan\bus-ticket-be\src\main\java\com\quyen\bus_ticket_be\dto\request\StationRequest.java`
2. `c:\Doan\bus-ticket-be\src\main\java\com\quyen\bus_ticket_be\dto\request\PointRequest.java`
3. `c:\Doan\bus-ticket-be\src\main\java\com\quyen\bus_ticket_be\dto\response\StationResponse.java`
4. `c:\Doan\bus-ticket-be\src\main\java\com\quyen\bus_ticket_be\dto\response\PointResponse.java`

### Lớp Tiện ích & Xác thực (Utilities)
1. `c:\Doan\bus-ticket-be\src\main\java\com\quyen\bus_ticket_be\util\MapUrlHelper.java` [NEW]

### Phân lớp Nghiệp vụ & Dịch vụ (Services)
1. `c:\Doan\bus-ticket-be\src\main\java\com\quyen\bus_ticket_be\service\impl\StationServiceImpl.java`
2. `c:\Doan\bus-ticket-be\src\main\java\com\quyen\bus_ticket_be\service\impl\PickupPointServiceImpl.java`
3. `c:\Doan\bus-ticket-be\src\main\java\com\quyen\bus_ticket_be\service\impl\DropoffPointServiceImpl.java`

### Phân lớp Điều hướng (Controllers)
1. `c:\Doan\bus-ticket-be\src\main\java\com\quyen\bus_ticket_be\controller\StationController.java`

---

## 3. Tệp tin Kiểm thử (Unit Tests)
1. `c:\Doan\bus-ticket-be\src\test\java\com\quyen\bus_ticket_be\service\MapUrlHelperTest.java` [NEW]
2. `c:\Doan\bus-ticket-be\src\test\java\com\quyen\bus_ticket_be\service\StationServiceMapTest.java` [NEW]

---

## 4. Tệp tin Cấu hình & Dữ liệu Mẫu (Seeders)
1. `c:\Doan\bus-ticket-be\src\main\java\com\quyen\bus_ticket_be\seeder\DemoDataSeeder.java`
