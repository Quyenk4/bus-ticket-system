# 🧪 Test Plan: BT-AUTH-001-FE

Kế hoạch kiểm thử tính năng xác thực và điều hướng trên Frontend.

---

## 1. Đối tượng kiểm thử
- Hệ thống AuthContext và Provider.
- Trang Đăng nhập (Customer & Internal) và Đăng ký (Customer).
- Cơ chế bảo vệ Route (ProtectedRoute).
- Hệ thống Axios Interceptors.

## 2. Kịch bản kiểm thử (Scenarios)

### Luồng Đăng nhập & Đăng ký
- **Customer Login**: Đăng nhập với tài khoản khách hàng hợp lệ -> Redirect tới `/customer`.
- **Customer Register**: Đăng ký tài khoản mới -> Thông báo thành công -> Chuyển sang trang Login.
- **Internal Login**: Đăng nhập với tài khoản Admin/Staff/Driver -> Redirect tới `/internal`.
- **Login Failure**: Nhập sai email/password -> Hiển thị thông báo lỗi Tiếng Việt.

### Bảo mật & Điều hướng
- **Unauthorized Access**: Cố tình vào `/customer/dashboard` khi chưa đăng nhập -> Redirect về `/login`.
- **Role Mismatch**: Tài khoản `CUSTOMER` cố tình vào `/internal` -> Redirect về `/customer` hoặc trang báo lỗi.
- **Restricted Access**: Đã đăng nhập nhưng cố tình quay lại trang `/login` -> Tự động chuyển về dashboard tương ứng.

### Persistence & Token Lifecycle
- **Page Refresh**: Đăng nhập xong, refresh trang -> Trạng thái đăng nhập vẫn được duy trì.
- **Token Expired**: Giả lập token hết hạn (Backend trả 401) -> Hệ thống tự động logout và yêu cầu đăng nhập lại.
- **Logout**: Nhấn nút đăng xuất -> LocalStorage được xóa -> Không thể quay lại dashboard bằng nút "Back" của trình duyệt.

## 3. Công cụ kiểm thử
- **Manual Testing**: Trình duyệt Chrome/Edge (Developer Tools).
- **Automation (Future)**: Cypress hoặc Playwright.
