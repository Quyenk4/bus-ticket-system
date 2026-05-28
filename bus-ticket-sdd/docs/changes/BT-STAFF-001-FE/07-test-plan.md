# Test Plan (Kế hoạch kiểm thử)

## 1. Mục tiêu kiểm thử
Xác minh tính đúng đắn của giao diện Quản lý hồ sơ nhân viên (`BT-STAFF-001-FE`), đảm bảo đầy đủ các chức năng CRUD, phân quyền vai trò người dùng hệ thống, hiển thị responsive mượt mà trên mobile di động, hiệu năng tìm kiếm tối ưu và ràng buộc dữ liệu an toàn ở client-side.

## 2. Phạm vi kiểm thử
- **Kiểm thử chức năng**:
  - Thêm mới hồ sơ nhân sự (tự động viết hoa mã nhân viên, sinh mã mặc định nếu trống).
  - Chỉnh sửa hồ sơ nghiệp vụ.
  - Đổi trạng thái hoạt động (active/inactive).
  - Xóa mềm hồ sơ nhân viên (xác minh cảnh báo cảnh báo chỉ xóa mềm hồ sơ, không xóa tài khoản).
  - Phân trang an toàn (rollback trang khi xóa bản ghi duy nhất còn lại trên trang).
  - Liên kết tài khoản User đăng nhập (lọc tài khoản driver/staff khác đã gán).
  - Hủy liên kết tài khoản.
- **Kiểm thử phân quyền giao diện (RBAC)**:
  - Tài khoản ADMIN: toàn quyền thao tác.
  - Tài khoản STAFF: chỉ xem danh sách, xem chi tiết (ẩn các nút chỉnh sửa/xóa/đổi trạng thái/liên kết tài khoản).
  - Tài khoản DRIVER: bị chặn truy cập route, không hiển thị menu điều hướng trên sidebar.
  - Tài khoản CUSTOMER: bị chặn tuyệt đối.
- **Kiểm thử giao diện Responsive**:
  - Kích thước màn hình rộng (> 1024px): Bảng Table hiển thị đầy đủ thông tin.
  - Màn hình di động (375px): Ẩn bảng table, chuyển sang danh sách thẻ xếp chồng (cards stack) hiển thị gọn gàng, badges wrap chính xác, không bị tràn màn hình hay bị khuất menu.

## 3. Môi trường kiểm thử
- **Môi trường chạy**: Trực tiếp trên local web dashboard.
- **Dữ liệu kiểm thử**: Pre-seeded database tài khoản admin, staff, driver, và user trống trong cơ sở dữ liệu.
