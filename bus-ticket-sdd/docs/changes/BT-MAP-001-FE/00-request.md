# Tài liệu Yêu cầu Thay đổi - BT-MAP-001-FE

## 1. Thông tin chung
* **Mã Yêu Cầu**: `BT-MAP-001-FE`
* **Tiêu đề**: Tích hợp Bản đồ Leaflet và Quản lý Tọa độ Trực quan trên Frontend
* **Mô tả**: Phát triển các thành phần giao diện bản đồ tương tác và trường nhập tọa độ vĩ độ/kinh độ trong các phân hệ Quản lý Bến xe, Tuyến đường, và Chuyến xe của Giao diện Quản trị viên (Internal Web).
* **Mức độ ưu tiên**: Cao
* **Trạng thái**: Hoàn thành

---

## 2. Bối cảnh & Mục tiêu
Với việc backend đã hoàn tất tích hợp và hỗ trợ lưu trữ tọa độ thập phân (`BigDecimal` với độ chính xác `DECIMAL(10,7)`) cho Bến xe và các Điểm đón/trả khách, hệ thống cần tích hợp các thành phần bản đồ trực quan trên giao diện Frontend để người quản trị có thể:
1. Nhập và cập nhật tọa độ địa lý trực tiếp trên các Form biểu mẫu.
2. Kiểm tra trực quan vị trí địa lý của Bến xe trên Bản đồ tương tác tại trang chi tiết.
3. Theo dõi bản đồ lộ trình của Tuyến đường (Bến xe xuất phát và Bến xe kết thúc).
4. Quan sát bản đồ chi tiết của Chuyến xe bao gồm bến đi, bến đến và toàn bộ các điểm đón/trả dọc hành trình.

---

## 3. Phạm vi Yêu cầu
### 3.1. Các Phân hệ Tác động
* **Quản lý Bến xe (Station Management)**:
  * Form Thêm mới / Chỉnh sửa bến xe: Thêm trường nhập Vĩ độ (Latitude) và Kinh độ (Longitude) có ràng buộc validation.
  * Form Thêm mới / Chỉnh sửa điểm đón/trả: Thêm trường nhập vĩ độ/kinh độ.
  * Trang Chi tiết bến xe: Hiển thị bản đồ Leaflet ghim vị trí bến xe, nút "Mở Google Maps".
* **Quản lý Tuyến đường (Route Management)**:
  * Trang Chi tiết tuyến đường: Hiển thị bản đồ Leaflet ghim 2 đầu Bến đi và Bến đến.
* **Quản lý Chuyến xe (Trip Management)**:
  * Trang Chi tiết chuyến xe: Hiển thị bản đồ Leaflet ghim Bến đi, Bến đến và toàn bộ danh sách điểm đón/trả dọc hành trình kèm chú giải (Legend).

### 3.2. Giới hạn Phạm vi (Out of Scope)
* Không triển khai định vị GPS thời gian thực của xe khách.
* Không vẽ đường đi chi tiết qua các cung đường giao thông (Routing Service / Polyline phức tạp), chỉ biểu diễn các điểm ghim (Markers).
* Không hỗ trợ tương tác chọn trực tiếp tọa độ bằng cách click chuột trên bản đồ trong các form nhập liệu (để giữ form đơn giản, chuẩn xác số liệu).

---

## 4. Ràng buộc Kỹ thuật & Thiết kế
1. **React 19 Compatibility**: Các thư viện bản đồ (`leaflet` và `react-leaflet`) phải hoạt động mượt mà trên nền tảng React 19 mà không gây lỗi xung đột phiên bản.
2. **Offline-safe Custom Markers**: Do Vite đóng gói mã nguồn đôi khi làm thất lạc đường dẫn ảnh marker mặc định của Leaflet (gây lỗi hiển thị biểu tượng ghim bị vỡ hình), bắt buộc sử dụng Custom SVG Marker nhúng trực tiếp dạng HTML để đảm bảo an toàn tuyệt đối khi phân phối phiên bản sản xuất (production build).
3. **Responsive & Mobile Safety**: Chiều cao bản đồ phải đồng bộ ở mức `280px` tại các trang chi tiết, `320px` tại bản đồ tuyến đường, bảo toàn không gian hiển thị trên di động mà không gây giật lag hoặc tràn khung.
