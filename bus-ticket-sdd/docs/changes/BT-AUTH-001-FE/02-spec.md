# 📦 Specification: BT-AUTH-001-FE

Tài liệu đặc tả kỹ thuật cho hạ tầng xác thực Frontend.

---

## 1. Kiến trúc Xác thực (Auth Architecture)

Hệ thống sử dụng **React Context API** (`AuthContext`) để quản lý trạng thái toàn cục.

### Trạng thái (State)
- `user`: Thông tin người dùng (id, email, fullName, roles).
- `token`: JWT Access Token.
- `isAuthenticated`: Boolean.
- `isLoading`: Trạng thái khi đang fetch `/me` hoặc kiểm tra token khởi tạo.

### Lưu trữ (Persistence)
- Token được lưu vào `localStorage.setItem('accessToken', token)`.
- Khi ứng dụng khởi tạo (App mount), hệ thống kiểm tra token trong `localStorage`, nếu có sẽ gọi `GET /auth/me` để đồng bộ thông tin user.

---

## 2. Route Structure

Hệ thống phân chia route thành 3 loại:

| Loại Route | Mô tả | Ví dụ |
|------------|-------|-------|
| **Public** | Truy cập không cần đăng nhập | `/login`, `/register`, `/health` |
| **Protected** | Yêu cầu đăng nhập | `/customer/**`, `/internal/**` |
| **Restricted** | Đã đăng nhập thì không được quay lại | `/login`, `/register` (redirect về dashboard) |

---

## 3. Logic Điều hướng (Role-based Redirect)

Sau khi đăng nhập thành công hoặc truy cập vào trang root `/`:

- Nếu Role chứa `CUSTOMER` -> Redirect tới `/customer`.
- Nếu Role chứa `ADMIN`, `STAFF`, hoặc `DRIVER` -> Redirect tới `/internal`.
- Nếu không có token -> Redirect tới `/login`.

---

## 4. Axios Interceptor Behavior

### Request Interceptor
Tự động thêm header cho mọi request tới API:
`Authorization: Bearer <token>` (nếu tồn tại token trong state/localStorage).

### Response Interceptor
Lắng nghe lỗi từ Backend:
- Nếu nhận lỗi **401 Unauthorized**:
    1. Xóa token khỏi `localStorage`.
    2. Reset AuthState.
    3. Điều hướng người dùng về trang `/login`.

---

## 5. Luồng nghiệp vụ (Flows)

### Đăng nhập (Login Flow)
1. User nhập email/password.
2. Gọi API `POST /auth/login`.
3. Lưu token nhận được.
4. Gọi API `GET /auth/me` (hoặc lấy từ data login nếu có).
5. Lưu thông tin user vào context.
6. Thực hiện redirect theo Role.

### Đăng xuất (Logout Flow)
1. User nhấn "Đăng xuất".
2. Xóa token khỏi `localStorage`.
3. Clear AuthContext state.
4. Chuyển hướng về `/login`.

---

## 6. Giao diện (UI Standards)

- Sử dụng font Inter/Roboto theo `DESIGN_GUIDE.md`.
- Màu sắc chủ đạo: Xanh đậm (`#00468B`) cho Internal, Cam (`#FF6B00`) cho Customer.
- Ngôn ngữ: Toàn bộ nhãn (Labels) và thông báo lỗi bằng Tiếng Việt.
