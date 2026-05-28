# Danh Sách Kiểm Tra Đánh Giá (Review Checklist)

## 1. Thiết Kế & Trực Quan (UI/UX)
- [ ] Giao diện áp dụng đúng tông màu Navy Blue (#00468B) và Gold (#FFD700) đồng bộ với toàn hệ thống.
- [ ] Tất cả nhãn, thông báo, hộp thoại hoàn toàn bằng Tiếng Việt 100%.
- [ ] Màn hình chi tiết hiển thị trực quan hóa sơ đồ ghế (SeatLayoutVisualizer) theo đúng ma trận (tầng, hàng, cột).
- [ ] Các thẻ trạng thái sử dụng `StatusBadge` rõ ràng (Đang hoạt động, Tạm ngưng).

## 2. Phân Quyền & Bảo Mật (RBAC)
- [ ] ADMIN có toàn quyền CRUD (Thêm mới, Cập nhật thông tin, Đổi trạng thái).
- [ ] STAFF bị vô hiệu hóa tất cả các nút sửa đổi dữ liệu (Thêm, Sửa, Đổi trạng thái) và hiển thị tooltip cảnh báo: *"Bạn không có quyền thực hiện chức năng này"*.
- [ ] CUSTOMER và DRIVER bị chặn truy cập hoàn toàn thông qua ProtectedRoute tại App.jsx.

## 3. Nghiệp Vụ & Validation (Business Rules)
- [ ] Biển số xe tự động chuyển sang chữ hoa và hỗ trợ định dạng chuẩn (ví dụ: 51B-12345).
- [ ] Loại xe chỉ giới hạn trong danh sách hỗ trợ của hệ thống (SLEEPER, LIMOUSINE, SEATED).
- [ ] Mã xe tự động viết hoa (uppercase) và chỉ chứa ký tự chữ cái, số, dấu gạch ngang (`^[A-Z0-9-]+$`).
- [ ] Thay đổi trạng thái xe thông qua xác nhận (confirm) độc lập, không tích hợp trong form.
- [ ] Phân trang hoạt động đồng bộ với backend (0-based) và tự động giật trang về `1` nếu danh sách rỗng bất thường.
- [ ] Cấu trúc số lượng ghế (seatCount) phải hợp lệ với cấu trúc mặc định của loại xe (ví dụ: 40, 34, 16).
- [ ] Ứng dụng vượt qua build production (`npm run build`) thành công.
