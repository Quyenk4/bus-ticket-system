# 05-review-checklist.md: Danh sách Đánh giá Chất lượng Giao diện BT-REPORT-001-FE

## 1. Trải nghiệm Người dùng (UX) & Hiệu năng (Performance)
- [x] **Lazy Loading Tab Data**: Đảm bảo không gọi đồng thời cả 5 APIs khi vừa mở trang. Chỉ gọi API overview, các API khác chỉ gọi khi người dùng chuyển sang Tab tương ứng lần đầu tiên.
- [x] **Duy trì Trạng thái bộ lọc (Filter Persistence)**: Khi chuyển từ Tab Doanh thu sang Tab Chuyến xe rồi quay lại, khoảng thời gian đã nhập và kết quả tìm kiếm của Tab Doanh thu vẫn được lưu giữ trọn vẹn, không bị xóa sạch.
- [x] **Xử lý Tải dữ liệu độc lập (Independent Loaders)**: Mỗi Tab có loader độc lập (`overviewLoading`, `revenueLoading`, etc.). Tránh việc khóa cứng toàn bộ trang hoặc hiển thị màn hình trắng trơn.
- [x] **Cảnh báo lỗi từ Client**: Thực hiện kiểm tra `dateFrom > dateTo` và bật thông báo đỏ ngay trên Client, ngăn chặn gửi các yêu cầu sai lên Backend một cách vô ích.

## 2. Tính tương thích và Khả năng thích ứng (Responsive)
- [x] **Bọc Responsive Biểu đồ**: Đảm bảo tất cả biểu đồ Recharts được đặt trong `<ResponsiveContainer width="100%" height="100%">` để tự động giãn nở khít màn hình.
- [x] **Cuộn ngang Bảng**: Đảm bảo tất cả các bảng dữ liệu được đặt trong thẻ `<div className="overflow-x-auto">` để hỗ trợ cuộn mượt mà trên di động, tránh tràn vỡ giao diện ở màn hình hẹp 375px.
- [x] **Co giãn số lượng Cột**: Sử dụng Tailwind Grid linh hoạt (`grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5`) để tự động dàn hàng ngang trên màn hình lớn và xếp hàng dọc trên điện thoại.

## 3. Bảo mật Phân quyền (RBAC)
- [x] **Ẩn menu Sidebar**: Đảm bảo tài khoản DRIVER không thể thấy mục "Thống kê / Báo cáo" trong Sidebar.
- [x] **Chặn định tuyến cứng (Route Guard)**: Sử dụng `ProtectedRoute allowedRoles={['ADMIN', 'STAFF']}` để ngăn cản việc truy cập trực tiếp bằng đường dẫn URL từ tài khoản DRIVER hoặc CUSTOMER.
