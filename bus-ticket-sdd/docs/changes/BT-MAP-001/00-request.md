# Tài liệu Yêu cầu (Request) - BT-MAP-001 | Nền tảng Bản đồ & Vị trí

## 1. Bối cảnh & Mục tiêu
Hệ thống quản trị nội bộ (Internal Web) và cổng thông tin hành khách (Customer Web) hiện nay yêu cầu tích hợp các tính năng bản đồ và vị trí cơ bản để nâng cao trải nghiệm người dùng và hiệu quả vận hành:
* **Nhân viên nội bộ**: Cần xem vị trí nhà xe/bến xe, các điểm đón/trả khách trực quan trên bản đồ, đồng thời hỗ trợ mở nhanh chỉ đường bằng các liên kết bản đồ bên ngoài (Google Maps, OpenStreetMap).
* **Khách hàng**: Cần xem trước vị trí của các điểm đón/trả trước khi tiến hành mua vé xe, mở ứng dụng bản đồ gốc từ trình duyệt thiết bị di động, và xem tổng quan lộ trình chuyến xe.
* **Chi tiết Chuyến đi**: Hiển thị thông tin bản đồ khởi hành/đến rõ ràng.

Mục tiêu chính là cung cấp một thiết kế nền tảng vị trí (vĩ độ, kinh độ, địa chỉ) gọn nhẹ (MVP), cấu trúc dữ liệu chính xác sử dụng `BigDecimal` để đảm bảo độ chính xác cao và tránh sai lệch số học hoặc hiển thị ký tự mũ khoa học (scientific notation).

---

## 2. Phạm vi Triển khai (Scope)
### Trong phạm vi (In Scope)
1. Bổ sung thông tin vị trí bao gồm địa chỉ (`address`), vĩ độ (`latitude`), kinh độ (`longitude`) cho các thực thể cốt lõi:
   * **Bến xe/Trạm xe (Station)**
   * **Điểm đón (PickupPoint)**
   * **Điểm trả (DropoffPoint)**
2. Định dạng kiểu dữ liệu tọa độ bằng `BigDecimal` trong Java và ánh xạ chính xác sang `DECIMAL(10, 7)` trong hệ quản trị cơ sở dữ liệu SQL Server.
3. Hỗ trợ tự động tạo đường dẫn bản đồ Google Maps theo định dạng chuẩn: `https://www.google.com/maps?q={latitude},{longitude}` thông qua các thuộc tính phản hồi DTO (`mapUrl`).
4. Triển khai các ràng buộc xác thực dữ liệu chặt chẽ ở tầng API và tầng Nghiệp vụ (Service):
   * Phạm vi vĩ độ (latitude): `-90` đến `90`.
   * Phạm vi kinh độ (longitude): `-180` đến `180`.
   * Nguyên tắc cặp tọa độ: Nếu nhập một trong hai tọa độ, bắt buộc phải nhập cả hai tọa độ (không chấp nhận trạng thái nửa vời).
5. Cung cấp API chuyên biệt phụ trợ: `GET /api/v1/stations/{id}/map` lấy thông tin bản đồ của trạm xe.

### Ngoài phạm vi (Out of Scope)
* Không triển khai giám sát GPS thời gian thực cho phương tiện.
* Không sử dụng giao thức kết nối Websocket liên tục.
* Không tích hợp AI tối ưu hóa lộ trình xe hoặc công cụ dẫn đường tự động.
* Không tích hợp dịch vụ tính phí của Google API Key (như Geocoding, Distance Matrix API).
* Không vẽ đa tuyến hình học lộ trình phức tạp (Route Geometry Polyline).
