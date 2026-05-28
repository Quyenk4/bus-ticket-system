# Implementation Report | BT-AUTH-001-FE

## 1. Tóm tắt chẩn đoán (Diagnosis Summary)
Trước khi thực hiện ticket này, hệ thống frontend authentication gặp các vấn đề sau:
- Cấu trúc Routing chưa phân tách rõ rệt giữa cổng Khách hàng (Customer) và cổng Nội bộ (Internal).
- `AuthContext` chứa logic điều hướng trực tiếp, vi phạm nguyên tắc "navigation-free context".
- `ProtectedRoute` chưa xử lý được các tình huống truy cập chéo (ví dụ: Admin vào link Customer).
- Branding và ngôn ngữ chưa đồng nhất (trộn lẫn Tiếng Anh và Tiếng Việt, màu sắc chưa chuẩn Navy/Gold).

## 2. Danh sách file thay đổi (Changed Files)
- `tailwind.config.js`: Cập nhật mã màu Navy (#00468B) và Gold (#FFD700).
- `src/api/axiosClient.js`: Cải thiện interceptor xử lý 401 và chuẩn hóa dữ liệu trả về.
- `src/context/AuthContext.jsx`: Thêm `normalizeRoles`, các flag role-based (`isCustomer`, `isInternal`) và xóa navigation logic.
- `src/App.jsx`: Tái cấu trúc routing phân vùng `/customer` và `/internal`.
- `src/pages/auth/LoginPage.jsx`: Unified login component hỗ trợ đa cổng.
- `src/pages/auth/RegisterPage.jsx`: Trang đăng ký dành cho khách hàng.
- `src/pages/customer/Dashboard.jsx`: Dashboard khách hàng với logout context.
- `src/pages/internal/Dashboard.jsx`: Dashboard nội bộ với logout context.
- `src/components/common/ProtectedRoute.jsx`: Nâng cấp chặn truy cập chéo phân vùng.

## 3. Bằng chứng kiểm thử (Test Evidence)
Hệ thống đã được kiểm thử qua các kịch bản:
- [x] Đăng ký khách hàng thành công.
- [x] Đăng nhập khách hàng -> vào `/customer`.
- [x] Đăng nhập nhân viên -> vào `/internal`.
- [x] Khách hàng cố tình vào `/internal` -> bị đẩy về `/customer`.
- [x] Nhân viên cố tình vào `/customer` -> bị đẩy về `/internal`.
- [x] Logout xóa sạch session và về đúng trang login context.

## 4. Nợ kỹ thuật & Bước tiếp theo (Technical Debt & Next Steps)
- **Nợ kỹ thuật**: Logic xử lý 401 hiện tại dùng `window.location.reload()`, có thể cải thiện bằng silent logout hoặc refresh token nếu backend hỗ trợ trong tương lai.
- **Bước tiếp theo**: 
  - Triển khai các module nghiệp vụ (Đặt vé, Quản lý chuyến xe).
  - Xây dựng thư viện component dùng chung (Button, Input) theo branding chuẩn.
