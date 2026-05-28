# 📋 Implementation Plan: BT-AUTH-001-FE

Kế hoạch triển khai chi tiết hạ tầng xác thực Frontend.

---

## 1. Cấu trúc Thư mục (Folder Structure)

```text
src/
├── api/
│   ├── axiosClient.js      # Cấu hình Axios & Interceptors
│   └── authApi.js          # Các hàm gọi API xác thực
├── context/
│   └── AuthContext.js      # Quản lý trạng thái auth
├── components/
│   └── common/
│       └── ProtectedRoute.js # Component bảo vệ route
├── layouts/
│   ├── CustomerLayout.js
│   └── InternalLayout.js
└── pages/
    ├── auth/
    │   ├── LoginPage.js
    │   └── RegisterPage.js
    ├── customer/
    │   └── Dashboard.js
    └── internal/
        └── Dashboard.js
```

---

## 2. Các bước triển khai

### Bước 1: Setup Axios & API Layer
- Tạo `axiosClient.js` với `baseURL` từ biến môi trường.
- Viết request/response interceptors xử lý Token và lỗi 401.

### Bước 2: AuthContext & Provider
- Định nghĩa `AuthContext` và `AuthProvider`.
- Implement hàm `login`, `logout`, và logic tự động fetch user khi tải trang.

### Bước 3: Routing & Security
- Cấu hình `react-router-dom`.
- Viết `ProtectedRoute` component kiểm tra `isAuthenticated` và `roles`.
- Phân tách Route cho Customer và Internal.

### Bước 4: UI Integration (từ Prototype)
- Chuyển đổi mã HTML/CSS từ prototype sang React Components.
- Đảm bảo tính nhất quán với `DESIGN_GUIDE.md`.
- Gắn logic validation (email format, password length) cho các form.

---

## 3. Tích hợp Prototype & Design

- **Assets**: Copy các hình ảnh, icon từ `prototype/*/assets/` vào thư mục `src/assets/`.
- **CSS**: Chuyển style từ `code.html` trong prototype vào các module CSS của React.
- **Branding**: Sử dụng bảng màu và Typography được quy định trong `DESIGN_GUIDE.md`.

---

## 4. Rủi ro & Giải pháp

- **Rủi ro**: Lộ thông tin trong token nếu không mã hóa TLS.
- **Giải pháp**: Luôn sử dụng HTTPS cho môi trường production.
- **Rủi ro**: XSS Attack.
- **Giải pháp**: Không lưu các thông tin nhạy cảm khác ngoài JWT vào localStorage, thực hiện sanitize dữ liệu input.
