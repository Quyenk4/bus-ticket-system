# Đặc tả Kỹ thuật - BT-MAP-001 | Nền tảng Bản đồ & Vị trí

Tài liệu này đặc tả chi tiết chức năng, cấu trúc dữ liệu và các quy tắc xác thực thông tin bản đồ.

---

## 1. Cấu trúc Mô hình Dữ liệu (Data Model Specs)

### Thể thức Kiểu dữ liệu Tọa độ
Để tránh hiện tượng sai số dấu thập phân động (`float`/`double`) và biểu diễn chuỗi khoa học dạng số mũ khi serialize dữ liệu (ví dụ: `1.606778E1`), hệ thống quy chuẩn sử dụng kiểu dữ liệu `BigDecimal` trong mã nguồn Java.
* **Đặc tả Cơ sở dữ liệu (SQL Server)**:
  * Kiểu dữ liệu: `DECIMAL(10, 7)`.
  * Độ chính xác số (precision): `10` chữ số tổng cộng.
  * Tỷ lệ phần thập phân (scale): `7` chữ số sau dấu phẩy (đáp ứng độ chính xác định vị tới khoảng ~1.1 cm thực tế, vượt xa yêu cầu quản lý bến bãi).

---

## 2. Quy tắc Xác thực Vị trí & Tọa độ (Validation Rules)

### 2.1. Kiểm tra Giới hạn Biên (Range Boundaries)
* **Vĩ độ (Latitude)**: Bắt buộc nằm trong phạm vi đoạn `[-90.0, 90.0]`.
* **Kinh độ (Longitude)**: Bắt buộc nằm trong phạm vi đoạn `[-180.0, 180.0]`.
* Mọi giá trị vượt quá giới hạn trên sẽ bị chặn lại ở tầng Bean Validation với mã lỗi `400 Bad Request`.

### 2.2. Kiểm tra Nguyên tắc Ràng buộc Cặp (Pair Constraints)
* Tọa độ địa lý chỉ có nghĩa khi tồn tại đầy đủ cả hai trục vĩ độ và kinh độ. Do đó:
  * Nếu `latitude != null`, thì `longitude` KHÔNG được phép `null`.
  * Nếu `longitude != null`, thì `latitude` KHÔNG được phép `null`.
  * Trạng thái hợp lệ duy nhất của bộ đôi tọa độ là **cả hai cùng tồn tại** (để định vị vị trí) hoặc **cả hai cùng null** (chưa cập nhật vị trí).
  * Nếu phát hiện vi phạm, hệ thống ném ra ngoại lệ `IllegalArgumentException` kèm thông điệp tiếng Việt thân thiện:
    > `"Nếu nhập tọa độ, cả Vĩ độ (Latitude) và Kinh độ (Longitude) đều phải được cung cấp."`

---

## 3. Quy chuẩn Đường dẫn Bản đồ (Map URL Standards)

Đường dẫn bản đồ liên kết Google Maps được tạo tự động để hiển thị nhanh trên trình duyệt hoặc kích hoạt ứng dụng bản đồ di động của khách hàng.
* **Định dạng liên kết chuẩn**:
  * `https://www.google.com/maps?q={latitude},{longitude}`
* **Quy chuẩn định dạng chuỗi thập phân**:
  * Sử dụng phương thức `BigDecimal.toPlainString()` để chuyển đổi tọa độ.
  * Tuyệt đối không chứa khoảng trắng.
  * Tuyệt đối không sử dụng định dạng số theo ngôn ngữ cục bộ (ví dụ: dấu phẩy `,` ngăn cách thập phân của tiếng Việt) trong chuỗi tham số URL. Định dạng bắt buộc sử dụng dấu chấm thập phân `.`.
  * Nếu một trong hai tọa độ bị thiếu, trường `mapUrl` trong DTO trả về giá trị `null` thay vì một đường dẫn lỗi hoặc gãy.

---

## 4. Đặc tả Hợp đồng API (API Contracts)

Hệ thống tái sử dụng cấu trúc phản hồi DTO cốt lõi nhằm giảm thiểu sự phân mảnh và giữ vững tính ổn định của API.

### Phản hồi Station DTO (`StationResponse`)
Bổ sung các trường vị trí:
```json
{
  "id": "23fa3878-c0b8-4d64-8848-bc68cb5a3d01",
  "code": "BX-MDONG",
  "name": "Bến xe Miền Đông",
  "address": "292 Đinh Bộ Lĩnh, Phường 26, Bình Thạnh",
  "province": "Hồ Chí Minh",
  "latitude": 10.8122000,
  "longitude": 106.7121000,
  "mapUrl": "https://www.google.com/maps?q=10.8122000,106.7121000",
  "active": true
}
```

### Phản hồi Điểm đón / Điểm trả DTO (`PointResponse`)
Bổ sung các trường vị trí:
```json
{
  "id": "890fb910-c0b8-4d64-8848-bc68cb5a3d02",
  "stationId": "23fa3878-c0b8-4d64-8848-bc68cb5a3d01",
  "name": "Cổng số 1 Bến xe",
  "address": "Đinh Bộ Lĩnh",
  "latitude": 10.8122500,
  "longitude": 106.7121500,
  "mapUrl": "https://www.google.com/maps?q=10.8122500,106.7121500",
  "displayOrder": 1,
  "active": true
}
```

### Điểm cuối lấy bản đồ chuyên biệt (`GET /api/v1/stations/{id}/map`)
* **Quyền truy cập**: `ADMIN`, `STAFF`.
* **Phản hồi**: Trả về dữ liệu `StationResponse` chứa đầy đủ vị trí địa chỉ và liên kết `mapUrl` của trạm chỉ định.
