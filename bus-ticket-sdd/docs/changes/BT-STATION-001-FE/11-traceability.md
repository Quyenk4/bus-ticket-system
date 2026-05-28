# Traceability Matrix | BT-STATION-001-FE

## Ma trận Truy vết Yêu cầu (Requirements Traceability Matrix)

| ID Yêu cầu | Nội dung yêu cầu | File thực thi nguồn | Trạng thái | Ghi chú |
|:---:|:---|:---|:---:|:---|
| **REQ-ST-01** | Cấu trúc Layout Nội bộ (Sidebar, Header, Content Area) | `InternalLayout.jsx`, `InternalSidebar.jsx`, `InternalHeader.jsx` | Hoàn thành | Tích hợp Sidebar điều hướng và Header thông tin user |
| **REQ-ST-02** | Khai báo API Services cho Stations & Points | `stationApi.js` | Hoàn thành | Đầy đủ các phương thức GET, POST, PUT, PATCH status |
| **REQ-ST-03** | Trang danh sách Bến xe với tìm kiếm, lọc, phân trang | `StationManagementPage.jsx`, `StationTable.jsx` | Hoàn thành | Tìm kiếm theo tên/code, lọc theo tỉnh và trạng thái |
| **REQ-ST-04** | Modal Form tạo mới và chỉnh sửa Bến xe | `StationFormModal.jsx` | Hoàn thành | Hỗ trợ validation đầy đủ, Lat/Lng nhập số thông thường |
| **REQ-ST-05** | Kích hoạt / Vô hiệu hóa trạng thái Bến xe | `StationTable.jsx`, `StatusBadge.jsx` | Hoàn thành | Switch toggle nhanh gọn kết hợp gọi API cập nhật trạng thái |
| **REQ-ST-06** | Trang chi tiết Bến xe dạng trang riêng biệt | `StationDetailPage.jsx` | Hoàn thành | Route `/internal/admin/stations/:id` giúp mở rộng tối đa |
| **REQ-ST-07** | Quản lý Điểm đón và Điểm trả qua Tabs | `StationDetailPage.jsx`, `PickupPointTable.jsx`, `DropoffPointTable.jsx` | Hoàn thành | Tab "Điểm đón" và Tab "Điểm trả" chuyển đổi mượt mà |
| **REQ-ST-08** | Modal Form tạo mới và chỉnh sửa Điểm dừng | `PointFormModal.jsx` | Hoàn thành | Dùng chung linh hoạt cho cả Điểm đón và Điểm trả |
| **REQ-ST-09** | Kích hoạt / Vô hiệu hóa Điểm đón và Điểm trả | `PickupPointTable.jsx`, `DropoffPointTable.jsx` | Hoàn thành | Điều khiển độc lập trạng thái của từng điểm dừng |
| **REQ-ST-10** | Phân quyền ADMIN toàn quyền, STAFF chỉ xem (disabled + tooltip) | `StationManagementPage.jsx`, `StationDetailPage.jsx`, `StationTable.jsx` | Hoàn thành | Staff hover nút hành động sẽ hiển thị tooltip báo lỗi quyền hạn |
| **REQ-ST-11** | Chặn hoàn toàn CUSTOMER/DRIVER khỏi route nội bộ | `App.jsx`, `ProtectedRoute.jsx` | Hoàn thành | Kiểm soát qua `ProtectedRoute` chặt chẽ |
| **REQ-ST-12** | Giao diện chuẩn tiếng Việt, tone Navy/Gold sang trọng | `index.css`, `App.css`, các components | Hoàn thành | Sử dụng bảng màu Navy Blue (#00468B) và Gold (#FFD700) |

## API Endpoints liên kết
- `GET /api/v1/stations` (Danh sách bến xe có tìm kiếm/lọc/phân trang)
- `GET /api/v1/stations/{id}` (Thông tin chi tiết bến xe)
- `POST /api/v1/stations` (Tạo mới bến xe)
- `PUT /api/v1/stations/{id}` (Cập nhật bến xe)
- `PATCH /api/v1/stations/{id}/status` (Thay đổi trạng thái bến xe)
- `GET /api/v1/stations/{id}/pickup-points` (Danh sách điểm đón)
- `POST /api/v1/stations/{id}/pickup-points` (Tạo mới điểm đón)
- `PUT /api/v1/pickup-points/{id}` (Cập nhật điểm đón)
- `PATCH /api/v1/pickup-points/{id}/status` (Thay đổi trạng thái điểm đón)
- `GET /api/v1/stations/{id}/dropoff-points` (Danh sách điểm trả)
- `POST /api/v1/stations/{id}/dropoff-points` (Tạo mới điểm trả)
- `PUT /api/v1/dropoff-points/{id}` (Cập nhật điểm trả)
- `PATCH /api/v1/dropoff-points/{id}/status` (Thay đổi trạng thái điểm trả)
