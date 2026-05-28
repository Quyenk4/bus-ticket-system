# 03-impl-plan.md: Kế hoạch Triển khai Frontend BT-REPORT-001-FE

## 1. Thiết lập Thư viện & Module API
- Cài đặt thư viện `recharts` an toàn cho React 19 thông qua cờ `--legacy-peer-deps`.
- Xây dựng lớp tích hợp [reportApi.js](file:///c:/Doan/bus-ticket-fe/src/api/reportApi.js) kế thừa `axiosClient` để kết nối toàn bộ 5 endpoints máy chủ backend.

## 2. Mở rộng Formatters Utility
- Bổ sung định dạng hiển thị tỷ lệ phần trăm `formatPercent` (làm tròn 2 chữ số thập phân) và định dạng ngày giờ hành trình tiếng Việt `formatDateTime` (`dd/MM/yyyy HH:mm`) vào tệp chung `formatters.js`.

## 3. Cấu hình Định tuyến & Sidebar Navigation
- Thêm đường dẫn bảo mật `/internal/admin/reports` vào trong tệp `App.jsx`, bọc bởi `ProtectedRoute` cho phép hai vai trò `ADMIN` và `STAFF` có quyền xem.
- Tích hợp biểu tượng báo cáo `TrendingUp` và liên kết menu "Thống kê / Báo cáo" vào `InternalSidebar.jsx` sau mục "Tổng quan", ẩn hoàn toàn đối với vai trò `DRIVER`.

## 4. Xây dựng Giao diện Tabbed Dashboard (ReportDashboardPage.jsx)
- Tạo cấu trúc phân chia tab. Thiết lập các biến `state` lưu giữ giá trị bộ lọc và kết quả phản hồi độc lập để bảo toàn trạng thái khi chuyển tab.
- Thiết lập cơ chế tải trì hoãn (lazy loading) kích hoạt qua sự thay đổi của tab hiện hành trong `useEffect`.
- Thiết lập cảnh báo validation phía client bằng hệ thống `toast.error` nếu người dùng chọn ngày bắt đầu lớn hơn ngày kết thúc trước khi kích hoạt API.
- Tích hợp biểu đồ Recharts bọc bởi `ResponsiveContainer` và bảng dữ liệu có hỗ trợ cuộn ngang (`overflow-x-auto`) để hiển thị hoàn hảo trên mọi thiết bị di động (đến kích thước màn hình hẹp 375px).
