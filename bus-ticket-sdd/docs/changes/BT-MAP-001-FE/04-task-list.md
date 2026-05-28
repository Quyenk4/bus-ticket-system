# Danh sách Công việc Thực hiện - BT-MAP-001-FE

Dưới đây là danh sách toàn bộ các đầu mục công việc đã được hoàn thành 100% cho phân hệ Giao diện Bản đồ Frontend:

- [x] 1. Cấu hình môi trường & Thư viện bản đồ Leaflet
  - [x] Cài đặt các gói `leaflet` và `react-leaflet` thông qua cờ `--legacy-peer-deps` để tương thích React 19.
  - [x] Đăng ký kiểu dáng CSS của Leaflet toàn cục tại [App.jsx](file:///c:/Doan/bus-ticket-fe/src/App.jsx).

- [x] 2. Xây dựng các Thành phần Bản đồ Tái sử dụng
  - [x] Phát triển [MapPreview.jsx](file:///c:/Doan/bus-ticket-fe/src/components/map/MapPreview.jsx) hỗ trợ hiển thị markers, dynamic bounds và fallback an toàn khi thiếu tọa độ.
  - [x] Thiết kế Custom SVG Marker (mã màu Xanh dương, Cam, Xanh lá, Xanh ngọc) tích hợp trực tiếp không phụ thuộc ảnh CDN để tránh lỗi đường dẫn Vite.
  - [x] Phát triển [MapLocationFields.jsx](file:///c:/Doan/bus-ticket-fe/src/components/map/MapLocationFields.jsx) phục vụ các Form nhập liệu.
  - [x] Phát triển [OpenMapButton.jsx](file:///c:/Doan/bus-ticket-fe/src/components/map/OpenMapButton.jsx) để chuyển tiếp vị trí sang Google Maps.

- [x] 3. Tích hợp Quản lý Bến xe (Stations)
  - [x] Nâng cấp [StationFormModal.jsx](file:///c:/Doan/bus-ticket-fe/src/pages/internal/stations/components/StationFormModal.jsx) xác thực giới hạn vĩ độ `[-90, 90]`, kinh độ `[-180, 180]` và quy tắc cặp hiện diện.
  - [x] Cập nhật [PointFormModal.jsx](file:///c:/Doan/bus-ticket-fe/src/pages/internal/stations/components/PointFormModal.jsx) với logic validation tọa độ tương tự.
  - [x] Tái cấu trúc [StationDetailPage.jsx](file:///c:/Doan/bus-ticket-fe/src/pages/internal/stations/StationDetailPage.jsx) thành lưới 2 cột, tích hợp Bản đồ tương tác và nút liên kết Google Maps bên cột phải.

- [x] 4. Tích hợp Bản đồ lộ trình Tuyến đường (Routes)
  - [x] Nâng cấp [RouteDetailPage.jsx](file:///c:/Doan/bus-ticket-fe/src/pages/internal/routes/RouteDetailPage.jsx) để đọc dữ liệu tọa độ bến đi/bến đến mới bổ sung từ API Backend.
  - [x] Xây dựng khối hiển thị bản đồ lộ trình tuyến ghim đồng thời Bến đi và Bến đến bằng màu sắc trực quan, tự động zoom và căn chỉnh trung tâm bản đồ.

- [x] 5. Tích hợp Bản đồ lộ trình Chuyến xe (Trips)
  - [x] Cập nhật [TripDetailPage.jsx](file:///c:/Doan/bus-ticket-fe/src/pages/internal/trips/TripDetailPage.jsx) để thực hiện chuỗi truy vấn bất đồng bộ lấy thông tin Tuyến đường và các điểm đón/trả khách.
  - [x] Thiết lập và tích hợp thẻ bản đồ lộ trình đa điểm, thể hiện đầy đủ bến xuất phát, bến kết thúc, điểm đón và điểm trả khách trên cùng một khung hình.
  - [x] Thiết kế khối Chú giải màu sắc cho bản đồ.

- [x] 6. Kiểm định và Đóng gói Production Build
  - [x] Thực hiện lệnh `npm run build` trên dự án `bus-ticket-fe` để kiểm tra khả năng đóng gói.
  - [x] Sửa toàn bộ các lỗi liên quan đến import tương đối (`../../../` thành `../../../../`) trong các Modal component nằm sâu trong thư mục con.
  - [x] Đảm bảo ứng dụng đóng gói thành công 100% với 0 lỗi cảnh báo cú pháp hoặc biên dịch.
