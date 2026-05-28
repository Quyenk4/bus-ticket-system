# Ma trận Truy vết Yêu cầu Giao diện - BT-MAP-001-FE

Bảng ma trận dưới đây giúp ánh xạ chi tiết giữa các mục tiêu yêu cầu ban đầu (Requirements) với các thành phần mã nguồn giao diện tương ứng (Implementation) và các kịch bản kiểm thử hộp đen xác minh (Verification):

| Mã Yêu Cầu | Nội Dung Yêu Cầu Giao Diện | File/Component Triển Khai | Kịch Bản Xác Minh (Test Cases) | Trạng Thái |
| :--- | :--- | :--- | :--- | :--- |
| **REQ-FE-MAP-01** | Nhập tọa độ vĩ độ/kinh độ trong Form quản lý Bến xe | [MapLocationFields.jsx](file:///c:/Doan/bus-ticket-fe/src/components/map/MapLocationFields.jsx) <br> [StationFormModal.jsx](file:///c:/Doan/bus-ticket-fe/src/pages/internal/stations/components/StationFormModal.jsx) | `TC-FE-MAP-001`, `TC-FE-MAP-002`, `TC-FE-MAP-003`, `TC-FE-MAP-006` | Hoàn thành |
| **REQ-FE-MAP-02** | Nhập tọa độ vĩ độ/kinh độ trong Form Điểm đón/trả | [MapLocationFields.jsx](file:///c:/Doan/bus-ticket-fe/src/components/map/MapLocationFields.jsx) <br> [PointFormModal.jsx](file:///c:/Doan/bus-ticket-fe/src/pages/internal/stations/components/PointFormModal.jsx) | `TC-FE-MAP-004`, `TC-FE-MAP-005`, `TC-FE-MAP-007` | Hoàn thành |
| **REQ-FE-MAP-03** | Hiển thị bản đồ tương tác Leaflet tại Chi tiết Bến xe | [MapPreview.jsx](file:///c:/Doan/bus-ticket-fe/src/components/map/MapPreview.jsx) <br> [StationDetailPage.jsx](file:///c:/Doan/bus-ticket-fe/src/pages/internal/stations/StationDetailPage.jsx) | Kiểm thử trực quan ghim Marker đơn và bong bóng Popup | Hoàn thành |
| **REQ-FE-MAP-04** | Nút chuyển tiếp mở chỉ đường trên Google Maps | [OpenMapButton.jsx](file:///c:/Doan/bus-ticket-fe/src/components/map/OpenMapButton.jsx) | `TC-FE-MAP-009` | Hoàn thành |
| **REQ-FE-MAP-05** | Bản đồ lộ trình tuyến gộp ghim 2 đầu bến đi và bến đến | [RouteDetailPage.jsx](file:///c:/Doan/bus-ticket-fe/src/pages/internal/routes/RouteDetailPage.jsx) | Kiểm thử hiển thị tuyến đường Hà Nội - Hải Phòng tự động zoom | Hoàn thành |
| **REQ-FE-MAP-06** | Bản đồ chuyến đi tích hợp bến chính và các điểm dừng | [TripDetailPage.jsx](file:///c:/Doan/bus-ticket-fe/src/pages/internal/trips/TripDetailPage.jsx) | Kiểm thử gộp nhiều Marker màu phân loại và Bảng Chú giải màu sắc | Hoàn thành |
| **REQ-FE-MAP-07** | Trạng thái hiển thị trống an toàn khi thiếu tọa độ bến/tuyến | [MapPreview.jsx](file:///c:/Doan/bus-ticket-fe/src/components/map/MapPreview.jsx) | `TC-FE-MAP-008` (Fallback MapPinOff) | Hoàn thành |
| **REQ-FE-MAP-08** | Khả năng biên dịch và đóng gói tài nguyên không lỗi | Hệ thống đóng gói Vite / Rolldown của `bus-ticket-fe` | `npm run build` thành công, 0 lỗi biên dịch | Hoàn thành |
