# Tài liệu 05 - Quality Assurance & Review Checklist

Bảng kiểm duyệt chất lượng giao diện trước khi tiến hành Pull Request tích hợp:

- [x] **Kiểm soát bảo mật Routing:** Mọi route điều hành đều được cấu hình trong `ProtectedRoute` dưới quyền hạn `ADMIN`, `STAFF` và `DRIVER`.
- [x] **Bố cục Sidebar đúng đặc tả:** Tài xế `DRIVER` bị ẩn hoàn toàn các chức năng quản trị, chỉ hiển thị "Chuyến của tôi" và "Soát vé".
- [x] **An toàn chạm trên thiết bị di động:** Toàn bộ các nút bấm tương tác (Boarding, Chạy xe, Hoàn thành, Soát vé nhanh) đều đáp ứng kích thước tối thiểu **48px** chiều cao.
- [x] **Không tràn màn hình (Responsive Safety):** Kiểm tra hiển thị tại chiều rộng 375px (iPhone SE), toàn bộ card thông tin, bảng thống kê và danh sách hành khách manifest (chuyển sang dạng dọc) đều hiển thị ngay ngắn, không có thanh cuộn ngang.
- [x] **Phòng chống Click đúp:** Sử dụng trạng thái tải `isActionLoading` để khóa nút bấm lập tức khi bắt đầu gọi API.
- [x] **Popup cảnh báo soát vé đầy đủ:** Hiển thị số lượng vé chưa check-in và liệt kê chính xác danh sách mã số ghế chưa soát khi tài xế bấm hoàn thành chuyến xe.
- [x] **Liên kết soát vé nhanh hoạt động:** Nút "Soát vé" cạnh mỗi hàng ghế chưa check-in chuyển hướng đúng sang `/internal/check-in?ticketCode=...`.
- [x] **Không render trắng:** Thiết lập Xương tải (Skeleton loader) và Spinner hiển thị chuyên nghiệp trong quá trình chờ phản hồi từ API mạng.
