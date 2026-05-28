# Self-Review | BT-AUTH-001-FE

## Checklist
- [x] Customer login/register hoạt động đúng route (/customer/login, /customer/register)
- [x] Internal login hoạt động đúng route (/internal/login)
- [x] Logout xóa token, clear context và redirect đúng trang login tương ứng
- [x] ProtectedRoute chặn truy cập trái phép và redirect đúng context
- [x] Role-based redirection hoạt động (Customer không vào được Internal và ngược lại)
- [x] UI sử dụng tiếng Việt toàn bộ
- [x] Branding "Quyền Chuyên Bán Vé Xe" và màu sắc Navy/Gold đồng bộ
- [x] Không implement ngoài scope (booking, payment, v.v.)
- [x] Code pass `npm run build`

## Phân tích Role Redirection
- Đã cài đặt logic tại `ProtectedRoute` và `LoginPage`:
  - `CUSTOMER` truy cập `/internal` -> redirect về `/customer`.
  - `ADMIN/STAFF/DRIVER` truy cập `/customer` -> redirect về `/internal`.
  - Giúp tránh tình trạng redirect loop và đảm bảo người dùng ở đúng phân vùng của mình.

## Ghi chú kỹ thuật
- `AuthContext` được giữ navigation-free, mọi logic điều hướng được đẩy ra component hoặc `ProtectedRoute`.
- `normalizeRoles` hỗ trợ linh hoạt các định dạng trả về từ backend.
