# Traceability Matrix | BT-AUTH-001-FE

## Yêu cầu vs Thực thi

| ID Yêu cầu | Nội dung yêu cầu | File thực thi | Trạng thái |
|:---:|:---|:---|:---:|
| REQ-01 | Customer Login tại `/customer/login` | `LoginPage.jsx`, `App.jsx` | Hoàn thành |
| REQ-02 | Internal Login tại `/internal/login` | `LoginPage.jsx`, `App.jsx` | Hoàn thành |
| REQ-03 | Customer Register tại `/customer/register` | `RegisterPage.jsx`, `App.jsx` | Hoàn thành |
| REQ-04 | Logout xóa token & redirect phù hợp | `AuthContext.jsx`, `Dashboard.jsx` | Hoàn thành |
| REQ-05 | Chặn truy cập chéo Role | `ProtectedRoute.jsx`, `LoginPage.jsx` | Hoàn thành |
| REQ-06 | Branding "Quyền Chuyên Bán Vé Xe" | `LoginPage.jsx`, `RegisterPage.jsx`, `Dashboard.jsx` | Hoàn thành |
| REQ-07 | Màu sắc Navy Blue / Gold | `tailwind.config.js` | Hoàn thành |
| REQ-08 | Axios baseURL chuẩn | `axiosClient.js` | Hoàn thành |
| REQ-09 | Role Normalization | `AuthContext.jsx` | Hoàn thành |

## API Endpoints sử dụng
- `POST /auth/login`
- `POST /auth/register`
- `GET /auth/me`
