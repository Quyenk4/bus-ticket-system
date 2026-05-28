# Test Plan (Kế hoạch kiểm thử)

## 1. Mục tiêu kiểm thử
Xác minh tính đúng đắn của giao diện "Tài khoản của tôi" (`BT-MY-PROFILE-001-FE`), bảo đảm hiển thị và vận hành mượt mà trên desktop/mobile (375px), bảo mật thông tin mật khẩu, đồng bộ hóa họ tên tức thì trên Header, và ngăn chặn lỗi kẹt/che khuất dropdown.

## 2. Phạm vi kiểm thử
- **Kiểm thử trải nghiệm người dùng (UX Test)**:
  - Tải dữ liệu hồ sơ cá nhân lần đầu (kiểm tra Skeleton loading hiển thị mượt mà).
  - Phục hồi lỗi tải (giả lập mất mạng và bấm nút "Thử lại ngay").
  - Dropdown Header: Kiểm tra bấm toggle hiển thị, đóng khi bấm ra ngoài, đóng khi bấm Escape, đóng khi click chọn liên kết chuyển hướng.
- **Kiểm thử nghiệp vụ chức năng (Function Test)**:
  - Chỉnh sửa thông tin cá nhân: Thay đổi Họ tên/SĐT hợp lệ -> Lưu -> Header cập nhật tên mới tức khắc mà không cần reload trang. Reload lại trang -> Thông tin mới vẫn được lưu trữ ổn định.
  - Ràng buộc Regex SĐT Việt Nam trực quan ngay khi đang gõ phím.
  - Đổi mật khẩu:
    - Bật/Tắt Show/Hide mật khẩu riêng biệt cho từng trường.
    - Nhập mật khẩu mới không hợp lệ (ngắn hơn 6 ký tự, trùng mật khẩu cũ, mật khẩu xác nhận không khớp) -> Xác minh lỗi tiếng Việt hiển thị rõ ràng.
    - Đổi mật khẩu thành công -> Tự động đóng modal sau 1.5s, hiển thị toast thông báo, kiểm tra password state trong RAM đã bị xóa sạch về `""`.
- **Kiểm thử Responsive & Phân quyền**:
  - Co màn hình về chiều ngang `375px`: Bố cục xếp chồng dọc đẹp mắt, badges vai trò wrap tự động, modal và dropdown không bị vỡ bố cục hay tràn màn hình.
  - STAFF: xem được tóm tắt hồ sơ nhân sự.
  - DRIVER: xem được tóm tắt số bằng lái, hạng bằng GPLX.
  - ADMIN: xem được thẻ rỗng thông báo chưa liên kết hồ sơ nghiệp vụ.

## 3. Thực thi kiểm thử
- Kiểm thử build tĩnh bằng cách chạy lệnh: `npm run build`.
- Kiểm thử thủ công trên trình duyệt Google Chrome thông qua giả lập mobile di động.
