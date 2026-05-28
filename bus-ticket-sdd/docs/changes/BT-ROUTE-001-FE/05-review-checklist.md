# Danh Sách Kiểm Tra Đánh Giá (Review Checklist)

## 1. Thiết Kế & Trực Quan (UI/UX)
- [ ] Giao diện áp dụng đúng tông màu Navy Blue (#00468B) và Gold (#FFD700) sang trọng.
- [ ] Tất cả nhãn, thông báo, hộp thoại hoàn toàn bằng Tiếng Việt 100%.
- [ ] Các thẻ thống kê hiển thị số liệu hệ thống chuẩn xác.
- [ ] Các thẻ trạng thái sử dụng `StatusBadge` rõ ràng (Đang hoạt động, Tạm ngưng).

## 2. Phân Quyền & Bảo Mật (RBAC)
- [ ] ADMIN có toàn quyền CRUD (Tạo mới, Sửa, Đổi trạng thái).
- [ ] STAFF bị disabled tất cả các nút sửa đổi dữ liệu và hiển thị tooltip cảnh báo: *"Bạn không có quyền thực hiện chức năng này"*.
- [ ] CUSTOMER và DRIVER bị chặn truy cập hoàn toàn thông qua ProtectedRoute.

## 3. Nghiệp Vụ & Validation (Business Rules)
- [ ] Dropdown chọn bến xe chỉ hiển thị danh sách bến có trạng thái `active = true`.
- [ ] Bến khởi hành và Bến kết thúc bắt buộc phải khác nhau.
- [ ] Mã tuyến đường chỉ chứa chữ cái in hoa, số và gạch ngang (`^[A-Z0-9-]+$`).
- [ ] Thay đổi trạng thái thông qua hộp thoại confirm độc lập, không dùng checkbox trong form.
- [ ] Phân trang được đồng bộ 0-based, tự động giật trang về `1` khi gặp trang rỗng bất thường.
- [ ] Khoảng cách >= 0; Thời gian di chuyển > 0.
- [ ] Ứng dụng vượt qua build production `npm run build` thành công.
