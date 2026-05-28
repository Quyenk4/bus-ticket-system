# Yêu cầu tính năng: Triển khai Frontend Quản lý Tuyến đường (BT-ROUTE-001-FE)

## Bối cảnh
Backend BT-ROUTE-001 đã hoàn thành và kiểm thử thành công.
Hệ thống bến xe (BT-STATION-001 và BT-STATION-001-FE) đã hoạt động tốt, làm tiền đề để thiết lập các tuyến đường vận hành giữa các bến xe.
Backend API chạy tại `http://localhost:8080/api/v1`.

## Yêu cầu cốt lõi
- Xây dựng giao diện trang nội bộ (Internal Web) cho module Quản lý Tuyến đường (Route Management).
- Trang chi tiết sử dụng `RouteDetailPage` dạng trang riêng biệt (`/internal/admin/routes/:id`) hiển thị hai cột đối xứng: Trạm đi bên trái và Trạm đến bên phải với khoảng cách, thời gian và mũi tên ở giữa.
- Tích hợp các bộ lọc tìm kiếm nâng cao (Tìm kiếm theo Mã/Tên tuyến; Lọc theo Bến đi, Bến đến, Trạng thái hoạt động).
- Hỗ trợ tính toán và hiển thị thẻ thống kê hệ thống (Tổng số tuyến, Số tuyến đang hoạt động, Khoảng cách trung bình).
- Nút tác vụ tạo/sửa/đổi trạng thái sẽ bị vô hiệu hóa (disabled) và có tooltip đối với người dùng STAFF.
- Chặn truy cập đối với DRIVER và CUSTOMER.
- Form validation chặt chẽ: mã tuyến chỉ cho phép chữ in hoa, số và gạch ngang (`^[A-Z0-9-]+$`); bến đi và bến đến bắt buộc phải khác nhau; chỉ tải các bến xe đang hoạt động (`active = true`) làm dropdown lựa chọn.
- Trạng thái hoạt động phải thay đổi bằng tác vụ xác nhận độc lập (hộp thoại `confirm` chuẩn tiếng Việt) thay vì checkbox trong form.

## Thiết kế & Ngôn ngữ
- Toàn bộ dùng tiếng Việt. Tone màu: Navy Blue + Gold.
- Thiết kế Dashboard/Admin chuyên nghiệp, hiển thị bảng dữ liệu (Table), Status Badge, Layout bo góc mềm mại.
