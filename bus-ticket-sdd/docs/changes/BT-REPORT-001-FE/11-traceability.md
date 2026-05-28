# 11-traceability.md: Ma trận Truy vết Frontend BT-REPORT-001-FE

Truy vết từ các yêu cầu nghiệp vụ phía giao diện tới các thành phần mã nguồn triển khai và ca kiểm tra tương ứng:

| Mã yêu cầu | Mô tả nghiệp vụ giao diện | Lớp mã nguồn (Component) | Ca kiểm thử xác minh (Test Case) |
|---|---|---|---|
| REQ-FE-01 | Bảo mật định tuyến & menu Sidebar (ADMIN/STAFF được xem, DRIVER bị ẩn) | `InternalSidebar.jsx`, `App.jsx` | TC-FE-001, TC-FE-002, TC-FE-003, TC-FE-004 |
| REQ-FE-02 | Trình diễn 10 Thẻ thống kê Tổng quan đẹp mắt | `ReportDashboardPage.jsx` (Tab Overview) | TC-FE-001, TC-FE-002 |
| REQ-FE-03 | Biểu đồ biến động doanh thu & gom nhóm (DAILY/MONTHLY/ROUTE) | `ReportDashboardPage.jsx` (Tab Revenue), `Recharts` | TC-FE-006, TC-FE-007 |
| REQ-FE-04 | Báo cáo Chuyến xe vận hành & occupancyRate | `ReportDashboardPage.jsx` (Tab Trips) | TC-FE-006 |
| REQ-FE-05 | Báo cáo Vé xe & Thanh tiến trình Check-in (tiêu chuẩn 2 chữ số thập phân) | `ReportDashboardPage.jsx` (Tab Tickets) | TC-FE-006 |
| REQ-FE-06 | Báo cáo Tuyến đường bán chạy (Limit & sắp xếp) | `ReportDashboardPage.jsx` (Tab Top Routes) | TC-FE-009 |
| REQ-FE-07 | Tải dữ liệu trì hoãn (Lazy Loading) & duy trì bộ lọc | `ReportDashboardPage.jsx` (tab trigger useEffect) | TC-FE-006, TC-FE-007 |
| REQ-FE-08 | Validation khoảng ngày trên giao diện | `ReportDashboardPage.jsx` (Áp dụng bộ lọc) | TC-FE-005 |
| REQ-FE-09 | Thích ứng Responsive hoàn hảo (375px) | `ReportDashboardPage.jsx` (Tailwind classes) | TC-FE-008 |
