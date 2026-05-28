# Sources & Assets

## 1. Nền tảng (Platform & Stack)
- **Framework**: React 18
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **HTTP Client**: Axios (với interceptor auth tích hợp qua `axiosClient.js`)

## 2. Kế thừa kiến trúc & Đồng bộ Context
- **AuthContext.jsx**: Bổ sung hàm `updateUser(newData)` cập nhật `user` state cục bộ nhằm tránh stale hiển thị trên thanh Header.
- **InternalHeader.jsx**: Cải tiến thành phần User Info Card tĩnh thành Dropdown Menu có các sự kiện đóng khi bấm ra ngoài (`mousedown`), phím `Escape`, và khi chuyển hướng nhằm ngăn chặn menu bị kẹt.
- **InternalSidebar.jsx**: Thêm link điều hướng tới `/internal/me/profile` cho cả Driver (flat sidebar) và Admin/Staff (accordion group Hệ thống).

## 3. Ràng buộc bảo mật & Rỗng (Safety Controls)
- **Trạng thái Chỉ Đọc**: Áp dụng màu nền xám (`bg-gray-50`), đổi con trỏ (`cursor-not-allowed`) và làm mờ chữ cho các trường cấm chỉnh sửa.
- **Xác thực điện thoại VN**: Regex `^(0|\+84)[0-9]{9,10}$` được kiểm tra trực tiếp và hiển thị lỗi tiếng Việt ngay khi gõ.
- **Xóa bộ nhớ mật khẩu**: Modal đóng sẽ reset toàn bộ form state về chuỗi rỗng (`""`) ngay lập tức để tăng độ bảo mật.
