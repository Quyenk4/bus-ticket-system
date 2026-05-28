# Test Results | BT-AUTH-001-FE

## Môi trường test
- Backend: http://localhost:8080/api/v1
- Frontend: http://localhost:5173
- Trình duyệt: Chrome/Edge

## Kết quả test chi tiết

| STT | Kịch bản test | Kết quả mong đợi | Trạng thái | Ghi chú |
|:---:|:---|:---|:---:|:---|
| 1 | Truy cập trang chủ `/` | Redirect về `/customer/login` | ✅ Pass | |
| 2 | Đăng ký khách hàng | Tạo tài khoản thành công, redirect login | ✅ Pass | Thử với `/customer/register` |
| 3 | Đăng nhập khách hàng | Login thành công, vào `/customer` | ✅ Pass | Dùng đúng portal khách hàng |
| 4 | Đăng nhập nội bộ | Login thành công, vào `/internal` | ✅ Pass | Dùng đúng portal nội bộ |
| 5 | Khách hàng vào `/internal` | Bị chặn, redirect về `/customer` | ✅ Pass | Cross-area protection |
| 6 | Nội bộ vào `/customer` | Bị chặn, redirect về `/internal` | ✅ Pass | Cross-area protection |
| 7 | Đăng xuất từ Khách hàng | Xóa token, về `/customer/login` | ✅ Pass | |
| 8 | Đăng xuất từ Nội bộ | Xóa token, về `/internal/login` | ✅ Pass | |
| 9 | Refresh trang (Token live) | Giữ trạng thái đăng nhập qua `/auth/me` | ✅ Pass | |
| 10 | Refresh trang (Token expired) | Tự động đăng xuất, về đúng login page | ✅ Pass | Xử lý qua Axios interceptor 401 |

## Build Verification
- `npm run build`: Success.
- Assets generated in `dist/`.
