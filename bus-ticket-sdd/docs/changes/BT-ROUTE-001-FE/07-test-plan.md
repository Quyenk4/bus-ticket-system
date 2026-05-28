# Kế Hoạch Kiểm Thử (Test Plan) - BT-ROUTE-001-FE

## 1. Mục tiêu kiểm thử
Xác nhận tính chính xác của toàn bộ giao diện Quản lý Tuyến đường bao gồm: hiển thị danh sách, tìm kiếm, lọc dữ liệu, phân trang, các chức năng tạo/sửa/đổi trạng thái tuyến, trang chi tiết 2 cột đối xứng, các quy tắc kiểm tra dữ liệu biểu mẫu (validation) và cơ chế phân quyền truy cập (RBAC).

## 2. Phạm vi kiểm thử
- **UI/UX:** Hiển thị trực quan, đúng màu sắc Navy/Gold, ngôn ngữ Tiếng Việt, thống kê hệ thống chuẩn xác.
- **Form Validation:** Kiểm tra mã tuyến in hoa và ký tự đặc biệt, kiểm tra trùng bến khởi hành/kết thúc, kiểm tra các trường số (khoảng cách, thời gian).
- **Phân quyền (RBAC):** Quyền ADMIN (CRUD đầy đủ), STAFF (chỉ xem, vô hiệu hóa nút + tooltip), CUSTOMER/DRIVER (chặn truy cập).
- **Phân trang & Lọc nâng cao:** Hoạt động đồng bộ 0-based, tự động reset trang trống.

## 3. Phương pháp kiểm thử
- Kiểm thử hộp đen (Black-box testing) trên môi trường trình duyệt.
- Kiểm thử tích hợp (Integration testing) kết nối trực tiếp với backend Spring Boot.
- Thực thi quy trình kiểm thử thủ công dựa trên các kịch bản đặc tả chi tiết.
