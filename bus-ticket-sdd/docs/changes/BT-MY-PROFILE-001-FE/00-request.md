# Request: BT-MY-PROFILE-001-FE (Frontend My Profile & Change Password)

## 1. Bối cảnh (Context)
Để hỗ trợ người dùng trong việc tự phục vụ và nâng cao tính độc lập của phân hệ tài khoản, hệ thống yêu cầu tích hợp giao diện "Tài khoản của tôi" (My Profile & Change Password) vào giao diện nội bộ (`bus-ticket-fe`). Giao diện này cho phép nhân viên bán vé, nhân viên điều hành, nhân viên soát vé, tài xế và quản trị viên tự xem hồ sơ, cập nhật thông tin cá nhân và thay đổi mật khẩu đăng nhập.

## 2. Mục tiêu (Goals)
Xây dựng phân hệ giao diện hoàn chỉnh, bảo mật, mượt mà và tương thích tốt trên di động:
- **Tự phục vụ an toàn**: Đảm bảo người dùng chỉ chỉnh sửa được Họ tên và Số điện thoại. Các trường Email, Vai trò, Trạng thái hoạt động, và Hồ sơ nghiệp vụ đi kèm đều chỉ đọc (`read-only`).
- **Đồng bộ Context tức thời**: Sau khi cập nhật Họ tên hay số điện thoại, thông tin mới phải được đồng bộ ngay lập tức lên Header hệ thống thông qua `AuthContext` mà không cần tải lại trang.
- **Bảo mật nhập liệu mật khẩu**:
  - Trim khoảng trắng mật khẩu và giới hạn độ dài mật khẩu mới để chống DDoS hàm băm.
  - Sử dụng nút Show/Hide độc lập cho từng trường nhập mật khẩu.
  - Xóa sạch dữ liệu mật khẩu trong bộ nhớ React ngay khi đóng modal đổi mật khẩu để phòng ngừa rò rỉ bộ nhớ.
- **Tương thích Mobile 375px**: Bố cục xếp chồng dọc (stack) hoàn hảo, dropdown và modal vừa khít màn hình, không bị lỗi tràn ngang hay xuất hiện thanh cuộn.
- **Xử lý lỗi & Trạng thái tải**:
  - Hiển thị skeleton đẹp mắt trong khi tải dữ liệu.
  - Hiển thị trạng thái thử lại (retry) trực quan nếu API tải hồ sơ thất bại, giữ cho bố cục giao diện nội bộ không bị crash.

## 3. Phạm vi (Scope)
- **In Scope**:
  - `myProfileApi.js` call Backend.
  - Trang hồ sơ cá nhân (`MyProfilePage`).
  - Modal đổi mật khẩu (`ChangePasswordModal`).
  - Dropdown menu điều hướng nhanh tại Header (`InternalHeader`).
  - Menu điều hướng Sidebar (`InternalSidebar`).
  - Cập nhật hàm `updateUser` trong `AuthContext`.
- **Out of Scope**:
  - Tải ảnh đại diện (avatar upload) lên server.
  - Tự thay đổi email hay vai trò.
  - Quên mật khẩu hay xác thực OTP.
