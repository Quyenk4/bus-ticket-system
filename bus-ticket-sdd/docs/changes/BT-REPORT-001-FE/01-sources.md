# 01-sources.md: Danh sách Tệp Nguồn Thay đổi BT-REPORT-001-FE

Các tệp được tạo mới và chỉnh sửa trong dự án `bus-ticket-fe` để hoàn thành phân hệ Frontend Báo cáo & Dashboard:

## 1. Tệp tạo mới (New Files)
- API Integration:
  - [reportApi.js](file:///c:/Doan/bus-ticket-fe/src/api/reportApi.js)
- Page Component:
  - [ReportDashboardPage.jsx](file:///c:/Doan/bus-ticket-fe/src/pages/internal/reports/ReportDashboardPage.jsx)

## 2. Tệp chỉnh sửa (Modified Files)
- Utilities:
  - [formatters.js](file:///c:/Doan/bus-ticket-fe/src/utils/formatters.js) (Thêm hàm formatPercent và formatDateTime)
- Routing:
  - [App.jsx](file:///c:/Doan/bus-ticket-fe/src/App.jsx) (Đăng ký định tuyến /internal/admin/reports bảo mật)
- Layout Components:
  - [InternalSidebar.jsx](file:///c:/Doan/bus-ticket-fe/src/components/internal/InternalSidebar.jsx) (Tích hợp menu "Thống kê / Báo cáo" phân quyền ADMIN/STAFF)
