# Kịch bản Kiểm thử Hộp đen - BT-MAP-001

Các kịch bản kiểm thử hành vi đầu vào đầu ra của API Bản đồ & Vị trí.

---

## Danh sách Kịch bản Kiểm thử

| Mã Kịch bản | Tên Kịch bản | Dữ liệu đầu vào (Input) | Phản hồi mong đợi (Expected Output) |
| :--- | :--- | :--- | :--- |
| **TC-BB-01** | Tạo bến xe đầy đủ tọa độ hợp lệ | `code: "BX-MDONG"`, `latitude: 10.8122000`, `longitude: 106.7121000` | Thành công (`201 Created`), DTO trả về chứa `mapUrl` khớp chính xác. |
| **TC-BB-02** | Tạo bến xe không nhập tọa độ | `code: "BX-MDONG"`, `latitude: null`, `longitude: null` | Thành công (`201 Created`), DTO trả về chứa `mapUrl: null`. |
| **TC-BB-03** | Tạo bến xe bị lệch cặp tọa độ | `code: "BX-MDONG"`, `latitude: 10.8122`, `longitude: null` | Thất bại (`400 Bad Request`), thông báo lỗi: `"Nếu nhập tọa độ, cả Vĩ độ (Latitude) và Kinh độ (Longitude) đều phải được cung cấp."` |
| **TC-BB-04** | Nhập tọa độ vĩ độ vượt quá biên dương | `latitude: 95.1234` | Thất bại (`400 Bad Request`), lỗi xác thực: `"Latitude must be <= 90"` |
| **TC-BB-05** | Nhập tọa độ kinh độ vượt quá biên âm | `longitude: -185.1234` | Thất bại (`400 Bad Request`), lỗi xác thực: `"Longitude must be >= -180"` |
| **TC-BB-06** | Lấy bản đồ qua điểm cuối đặc quyền | `GET /api/v1/stations/{id}/map` với Token ADMIN/STAFF | Thành công (`200 OK`), JSON chứa tọa độ `BigDecimal` chuẩn và `mapUrl` hợp lệ. |
| **TC-BB-07** | Khách hàng lấy bản đồ trạm qua API đặc quyền | `GET /api/v1/stations/{id}/map` với Token CUSTOMER | Thất bại (`403 Forbidden`). |
