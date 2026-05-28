# 📥 Request: BT-AUTH-001-FE (Frontend Authentication Foundation)

---

## 1. Yêu cầu Kinh doanh (Business Request)

- **Người yêu cầu**: Product Owner
- **Mục tiêu**: Thiết lập nền tảng xác thực cho Frontend (React) để người dùng có thể đăng nhập, đăng ký và truy cập các tính năng theo vai trò.
- **Mức độ ưu tiên**: Critical

---

## 2. User Stories

- **As a** Khách hàng, **I want to** đăng ký và đăng nhập trên giao diện web **so that** tôi có thể bắt đầu đặt vé.
- **As an** Nhân viên (Admin/Staff/Driver), **I want to** đăng nhập vào hệ thống nội bộ **so that** tôi có thể thực hiện nghiệp vụ quản lý.
- **As a** Hệ thống, **I want to** tự động bảo vệ các route nhạy cảm **so that** đảm bảo an toàn dữ liệu.

---

## 3. Tiêu chí nghiệm thu (Acceptance Criteria)

- [ ] Giao diện Đăng nhập/Đăng ký khớp với Prototype và Design Guide.
- [ ] Token JWT được lưu trữ an toàn trong `localStorage`.
- [ ] Tự động đính kèm Token vào header `Authorization` cho các request API.
- [ ] Điều hướng đúng vai trò sau khi đăng nhập:
    - `CUSTOMER` -> `/customer`
    - `ADMIN`, `STAFF`, `DRIVER` -> `/internal`
- [ ] Xử lý lỗi 401 (Token hết hạn) bằng cách tự động logout và chuyển về trang login.
- [ ] Chức năng Logout xóa sạch session và token.

---

## 4. Ràng buộc (Constraints)

- Ngôn ngữ giao diện: Tiếng Việt.
- Công nghệ: React Context API, Axios, React Router.
- Không triển khai các tính năng nghiệp vụ khác ngoài xác thực.
- Sử dụng mã Role chính xác: `CUSTOMER`, `ADMIN`, `STAFF`, `DRIVER`.

---

## 5. Ngoài phạm vi (Out of Scope)

- Refresh token logic.
- Quên mật khẩu / Reset password.
- Đăng nhập Social (OAuth).
- Giao diện chi tiết các module sau đăng nhập (chỉ làm trang dashboard/home trống để test redirect).
