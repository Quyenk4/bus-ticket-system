# Yêu cầu tính năng: Triển khai Frontend Quản lý Bến xe nội bộ (BT-STATION-001-FE)

## Bối cảnh
Backend BT-STATION-001 đã hoàn thành và test Postman thành công.
Frontend Auth đã hoàn thành, Internal Login hoạt động ổn định.
Backend API chạy tại `http://localhost:8080/api/v1`.

## Yêu cầu cốt lõi
- Xây dựng giao diện trang nội bộ (Internal Web) cho module Quản lý Bến xe.
- Trang chi tiết sử dụng `StationDetailPage` (thay vì Drawer) để dự phòng cho việc hiển thị Maps/Tuyến đường.
- Cấu trúc sử dụng Layout chuẩn (`InternalLayout`, `InternalSidebar`, `InternalHeader`).
- Nút tác vụ tạo/sửa/đổi trạng thái sẽ bị vô hiệu hóa (disabled) và có tooltip đối với người dùng STAFF.
- Chặn truy cập đối với DRIVER và CUSTOMER.
- Chưa tích hợp Google Maps API (Vĩ độ/Kinh độ là input text số thông thường).
- Không làm: Booking, Tuyến, Chuyến, Xe, Thanh toán, Bản đồ.

## Thiết kế & Ngôn ngữ
- Toàn bộ dùng tiếng Việt. Tone màu: Navy Blue + Gold.
- Thiết kế Dashboard/Admin chuyên nghiệp, hiển thị bảng dữ liệu (Table), Status Badge, Layout bo góc mềm mại.
