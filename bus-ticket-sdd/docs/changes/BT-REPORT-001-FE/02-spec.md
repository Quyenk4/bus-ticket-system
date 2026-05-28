# 02-spec.md: Đặc tả Thiết kế Giao diện BT-REPORT-001-FE

## 1. Phân chia Cấu trúc Trang Báo cáo (ReportDashboardPage.jsx)
Trang báo cáo sử dụng thiết kế Tabbed Layout với 5 Tab chính:
1. **Tab Tổng quan (overview)**:
   - Hiển thị 10 thẻ thống kê (Grid layout `lg:grid-cols-4 xl:grid-cols-5`).
   - Mỗi thẻ chứa: tiêu đề viết hoa màu xám, số liệu phóng to đậm nét, biểu tượng (icon) tương ứng có nền màu nhạt đặc trưng.
2. **Tab Doanh thu (revenue)**:
   - Các trường lọc: Từ ngày, Đến ngày, Nhóm theo (Hằng ngày, Hằng tháng, Tuyến đường).
   - Biểu đồ: Sử dụng `LineChart` của Recharts để thể hiện xu hướng biến động doanh thu hoặc `BarChart` nếu nhóm theo tuyến đường.
   - Bảng số liệu: Hiển thị phân loại thời gian, tổng doanh thu và số lượng giao dịch tương ứng.
3. **Tab Vận hành chuyến (trips)**:
   - Bộ lọc: Khoảng ngày chạy và trạng thái chuyến xe.
   - Hộp thống kê nhỏ: Hiển thị nhanh số lượng chuyến xe theo từng trạng thái (Đã lên lịch, Đón khách, Đang chạy, Hoàn thành, Đã hủy).
   - Bảng chi tiết: Mã chuyến, Tuyến đường, Giờ khởi hành, Trạng thái (hiển thị dưới dạng nhãn màu chuẩn hóa), Số ghế (Đặt/Tổng), Số khách checked-in, Tỷ lệ lấp đầy.
4. **Tab Vé & Check-in (tickets)**:
   - Bộ lọc khoảng ngày.
   - Thẻ thống kê: Đếm vé phát hành mới, đã soát (checked-in), bị hủy, và tổng lượng vé phát sinh.
   - Thanh tiến trình (Progress Bar): Trực quan hóa tỷ lệ check-in bằng dải màu chuyển tiếp từ màu xanh sang màu ngọc bích.
5. **Tab Tuyến hàng đầu (top-routes)**:
   - Bộ lọc: Khoảng ngày và giới hạn số lượng (Limit).
   - Biểu đồ cột: Biểu diễn lượng vé bán ra và doanh thu của từng tuyến đường.
   - Bảng thống kê xếp hạng: Hiển thị thứ tự tuyến đường bán chạy, số vé bán, doanh thu và tỷ lệ lấp đầy bình quân.

## 2. Đặc tả Trạng thái Giao diện (State Management)
- **Lazy Loading**:
  - `overviewData` được fetch trên `useEffect` mount ban đầu.
  - Các dữ liệu còn lại (`revenueData`, `tripData`, `ticketData`, `topRouteData`) chỉ được nạp lần đầu khi người dùng nhấp chuột chuyển đổi sang Tab đó.
- **Trạng thái Load độc lập (Independent Loaders)**:
  - `overviewLoading`, `revenueLoading`, `tripLoading`, `ticketLoading`, `topRoutesLoading` quản lý độc lập từng Tab, giúp giảm thiểu độ trễ và không khóa toàn bộ màn hình khi người dùng thao tác.
- **Xử lý Dữ liệu rỗng (Empty Dataset Fallback)**:
  - Tất cả các biểu đồ và bảng số liệu đều bọc trong điều kiện kiểm tra dữ liệu `Array.isArray(items) && items.length > 0`. Nếu mảng rỗng, hiển thị hộp thoại minh họa rỗng thân thiện, tuyệt đối không kết xuất biểu đồ lỗi hoặc bảng trống không.
