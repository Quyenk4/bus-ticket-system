# Task List (Danh sách đầu việc đã hoàn thành)

## 1. Thiết lập tầng API Gọi Client
- [x] Tạo file `src/api/myProfileApi.js` cung cấp 3 hàm gọi endpoint hồ sơ cá nhân.

## 2. Nâng cấp bộ quản lý trạng thái đăng nhập
- [x] Triển khai hàm `updateUser` đồng bộ trong `AuthContext.jsx` để cập nhật họ tên tức thời.

## 3. Cải tiến Sidebar & Header Layout
- [x] Tích hợp NavLink hồ sơ của tôi cho vai trò Tài xế (flat sidebar) trong `InternalSidebar.jsx`.
- [x] Mở rộng và hiển thị nhóm Hệ thống cho vai trò Nhân viên trong `InternalSidebar.jsx`.
- [x] Thiết kế dropdown menu tương tác, hỗ trợ phím Escape, click ngoài và tự đóng khi chuyển hướng trên Header `InternalHeader.jsx`.

## 4. Cấu hình định tuyến Router
- [x] Đăng ký trang hồ sơ cá nhân `/internal/me/profile` bảo vệ bằng `ProtectedRoute` trong `App.jsx`.

## 5. Phát triển các Trang & Thành phần Giao diện
- [x] Viết file trang chủ `MyProfilePage.jsx`:
  - [x] Hiển thị Skeleton đẹp mắt khi đang tải dữ liệu.
  - [x] Hiển thị Header nhận diện, tên viết tắt avatar và badges màu vai trò chuẩn hóa.
  - [x] Thiết kế form chỉnh sửa cá nhân có kiểm tra định dạng số điện thoại tức thời khi gõ phím.
  - [x] Visual phân biệt rõ nét các trường chỉ đọc (readonly) có đổi màu nền và trỏ chuột.
  - [x] Đọc thông tin tóm tắt Staff/Driver liên kết, hỗ trợ hiển thị thẻ rỗng sạch sẽ nếu không có liên kết.
  - [x] Tích hợp cơ chế phục hồi lỗi (retry block) trực quan khi tải API thất bại.
- [x] Viết file modal đổi mật khẩu `ChangePasswordModal.jsx`:
  - [x] Hỗ trợ nút Show/Hide riêng biệt cho từng trường mật khẩu.
  - [x] Lắng nghe sự kiện bàn phím Escape để đóng nhanh.
  - [x] Xóa sạch dữ liệu password state ngay lập tức khi đóng modal để bảo mật bộ nhớ.
  - [x] Ánh xạ mã lỗi backend sang thông báo tiếng Việt chính xác.

## 6. Đóng gói sản phẩm & Kiểm thử
- [x] Kiểm thử toàn diện đóng gói sản phẩm bằng Vite `npm run build` thành công 100%.
