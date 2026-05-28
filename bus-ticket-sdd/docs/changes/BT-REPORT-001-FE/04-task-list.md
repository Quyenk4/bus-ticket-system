# 04-task-list.md: Danh sách Nhiệm vụ Phát triển BT-REPORT-001-FE

## 1. Thiết lập Thư viện & APIs
- [x] Chạy lệnh `npm install recharts --legacy-peer-deps` để cài đặt thư viện biểu đồ.
- [x] Tạo tệp cấu hình gọi API `reportApi.js`.

## 2. Bổ sung Tiện ích & Định tuyến
- [x] Mở rộng hai hàm định dạng `formatPercent` và `formatDateTime` trong `formatters.js`.
- [x] Thêm định tuyến bảo mật `/internal/admin/reports` vào trong `App.jsx`.
- [x] Tích hợp tùy chọn liên kết và phân quyền trong `InternalSidebar.jsx`.

## 3. Phát triển Giao diện Trang Báo cáo
- [x] Khởi tạo tệp `ReportDashboardPage.jsx` và thiết lập cấu trúc Tabbed Layout.
- [x] Triển khai logic lazy loading và quản lý trạng thái tải (loading), dữ liệu (data), bộ lọc (filters) độc lập cho từng tab.
- [x] Xây dựng Tab 1 (Tổng quan) hiển thị 10 thẻ thống kê đẹp mắt.
- [x] Xây dựng Tab 2 (Doanh thu) tích hợp bộ lọc, LineChart doanh thu và bảng số liệu.
- [x] Xây dựng Tab 3 (Vận hành chuyến) hiển thị bảng chi tiết, trạng thái nhãn màu và occupancyRate.
- [x] Xây dựng Tab 4 (Vé & Check-in) hiển thị tiến trình checkInRate trực quan.
- [x] Xây dựng Tab 5 (Tuyến đường hàng đầu) tích hợp BarChart và bảng xếp hạng.
- [x] Xây dựng các khối hiển thị dữ liệu trống (empty state) và nạp dữ liệu (loading skeleton) thân thiện.
- [x] Kiểm thử tương thích màn hình di động (Responsive container & cuộn bảng).

## 4. Biên dịch và Đánh giá
- [ ] Chạy thử lệnh `npm run build` để kiểm tra lỗi biên dịch ứng dụng.
- [ ] Kiểm thử thủ công các ca kiểm thử bảo mật và trải nghiệm hiển thị.
