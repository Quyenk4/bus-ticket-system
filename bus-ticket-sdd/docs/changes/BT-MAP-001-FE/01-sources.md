# Danh sách Mã nguồn Thay đổi - BT-MAP-001-FE

## 1. Thư viện phụ thuộc mới (Dependencies)
Tích hợp các thư viện bản đồ tương tác mã nguồn mở hoạt động ổn định trên nền React 19:
* `leaflet` (v1.9.4)
* `react-leaflet` (v5.0.0)
* Nhập tệp kiểu dáng CSS toàn cục của Leaflet tại [App.jsx](file:///c:/Doan/bus-ticket-fe/src/App.jsx):
  ```javascript
  import "leaflet/dist/leaflet.css";
  ```

---

## 2. Các Thành phần Giao diện Mới (New Reusable Components)
Các thành phần bản đồ dùng chung được đặt tại thư mục thiết kế hệ thống `src/components/map/`:
1. [MapPreview.jsx](file:///c:/Doan/bus-ticket-fe/src/components/map/MapPreview.jsx): Thành phần cốt lõi bao bọc bản đồ Leaflet. Hỗ trợ hiển thị đơn tọa độ hoặc danh sách Marker phức hợp, tự động tính toán tiêu cự phóng to thu nhỏ và căn chỉnh vùng nhìn (`fitBounds`) cho nhiều điểm ghim.
2. [MapLocationFields.jsx](file:///c:/Doan/bus-ticket-fe/src/components/map/MapLocationFields.jsx): Các trường nhập liệu tọa độ thống nhất (địa chỉ chi tiết, vĩ độ, kinh độ) dùng trong các cửa sổ biểu mẫu chỉnh sửa.
3. [OpenMapButton.jsx](file:///c:/Doan/bus-ticket-fe/src/components/map/OpenMapButton.jsx): Nút hành động mở chỉ đường trực tiếp tới vị trí tương ứng trên ứng dụng Google Maps.

---

## 3. Các File Chỉnh sửa (Modified Files)
Chi tiết các file được cập nhật và tích hợp trong dự án `bus-ticket-fe`:

### 3.1. Phân hệ Cấu hình Hệ thống & Layout
* [App.jsx](file:///c:/Doan/bus-ticket-fe/src/App.jsx): Import tệp CSS của Leaflet để đảm bảo hiển thị đúng lưới ô bản đồ và các nút phóng to/thu nhỏ mặc định.

### 3.2. Phân hệ Quản lý Bến xe (Stations)
* [StationFormModal.jsx](file:///c:/Doan/bus-ticket-fe/src/pages/internal/stations/components/StationFormModal.jsx):
  * Tích hợp `MapLocationFields` để người dùng điền Vĩ độ và Kinh độ bến xe.
  * Thêm logic kiểm tra cặp tọa độ (nếu điền một trường thì bắt buộc điền trường còn lại) và giới hạn giá trị.
* [PointFormModal.jsx](file:///c:/Doan/bus-ticket-fe/src/pages/internal/stations/components/PointFormModal.jsx):
  * Tích hợp các trường nhập tọa độ cho Điểm đón và Điểm trả khách với logic ràng buộc vĩ độ/kinh độ tương tự.
* [StationDetailPage.jsx](file:///c:/Doan/bus-ticket-fe/src/pages/internal/stations/StationDetailPage.jsx):
  * Tái cấu trúc trang chi tiết thành lưới responsive 2 cột (1 cột danh sách điểm đón/trả và 1 cột bản đồ tương tác trực tiếp).
  * Nhúng thành phần `MapPreview` hiển thị vị trí Bến xe trên nền OpenStreetMap và nút `OpenMapButton`.

### 3.3. Phân hệ Quản lý Tuyến đường (Routes)
* [RouteDetailPage.jsx](file:///c:/Doan/bus-ticket-fe/src/pages/internal/routes/RouteDetailPage.jsx):
  * Xây dựng khối hiển thị bản đồ lộ trình gộp 2 điểm: Bến đi (màu Xanh dương) và Bến đến (màu Cam).
  * Trích xuất tọa độ từ phản hồi thông tin tuyến đường mới nâng cấp từ Backend.

### 3.4. Phân hệ Quản lý Chuyến xe (Trips)
* [TripDetailPage.jsx](file:///c:/Doan/bus-ticket-fe/src/pages/internal/trips/TripDetailPage.jsx):
  * Tích hợp thẻ bản đồ `"Vị trí tuyến & Điểm đón trả"` tại cột bên trái.
  * Tự động liên kết lấy thông tin tuyến đường và gọi API nạp các danh sách điểm đón/trả của bến đi/bến đến tương ứng.
  * Ghim toàn bộ các Marker lên cùng một bản đồ và cung cấp bảng Chú giải (Legend) màu sắc trực quan cho điều hành viên dễ quản lý.
