# Ma Trận Truy Vết (Traceability Matrix) - BT-ROUTE-001-FE

Ma trận ánh xạ giữa các yêu cầu nghiệp vụ cốt lõi và các file mã nguồn triển khai thực tế trên Frontend:

| ID Yêu cầu | Nội dung yêu cầu | File mã nguồn triển khai chính | Trạng thái | Ghi chú |
|:---:|:---|:---|:---:|:---|
| **REQ-RT-01** | Khai báo API Layer tích hợp backend | `src/api/routeApi.js` | Hoàn thành | Đầy đủ GET, POST, PUT, PATCH status |
| **REQ-RT-02** | Định tuyến bảo vệ và Sidebar menu | `App.jsx`, `InternalSidebar.jsx` | Hoàn thành | Chỉ cho phép ADMIN/STAFF truy cập |
| **REQ-RT-03** | Thống kê số liệu hệ thống chính xác | `RouteManagementPage.jsx` | Hoàn thành | Tính toán động Tổng số, Active, và Khoảng cách trung bình |
| **REQ-RT-04** | Tìm kiếm và Lọc tuyến đường nâng cao | `RouteManagementPage.jsx` | Hoàn thành | Lọc theo Bến đi, Bến đến, Trạng thái hoạt động |
| **REQ-RT-05** | Bảng hiển thị danh sách phân trang | `RouteTable.jsx`, `StatusBadge.jsx` | Hoàn thành | Phân trang 0-based Spring Boot chuẩn |
| **REQ-RT-06** | Phân quyền ADMIN/STAFF cấp độ component | `RouteTable.jsx`, `RouteManagementPage.jsx`, `RouteDetailPage.jsx` | Hoàn thành | STAFF bị disabled nút hành động kèm tooltip |
| **REQ-RT-07** | Dropdown form chỉ nạp bến xe active | `RouteFormModal.jsx` | Hoàn thành | Gọi `stationApi.getAllStations` với active=true |
| **REQ-RT-08** | Ngăn trùng bến đi và bến đến | `RouteFormModal.jsx` | Hoàn thành | Hiện thông báo lỗi và khóa nút Lưu |
| **REQ-RT-09** | Viết hoa mã tuyến & kiểm tra regex | `RouteFormModal.jsx` | Hoàn thành | Regex `^[A-Z0-9-]+$` hoạt động chuẩn |
| **REQ-RT-10** | Đổi trạng thái hoạt động qua confirm độc lập | `RouteTable.jsx`, `RouteDetailPage.jsx` | Hoàn thành | Thay thế checkbox bằng confirm và PATCH status |
| **REQ-RT-11** | Tự động reset trang rỗng | `RouteManagementPage.jsx` | Hoàn thành | Reset về trang 1 khi phát hiện empty page |
| **REQ-RT-12** | Trang chi tiết tuyến 2 cột đối xứng | `RouteDetailPage.jsx` | Hoàn thành | Giao diện cực đẹp, phân chia rõ Trạm đi / Trạm đến |
| **REQ-RT-13** | Giao diện tiếng Việt tone Navy/Gold | Các files `jsx` và `css` | Hoàn thành | Căn lề, đổ bóng và màu sắc cực kỳ đồng bộ |
