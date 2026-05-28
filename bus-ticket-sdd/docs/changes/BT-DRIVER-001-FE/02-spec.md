# Specification (Đặc tả UI & API)

## 1. Routing Specs
- Danh sách tài xế: `/internal/admin/drivers`
- Chi tiết tài xế: `/internal/admin/drivers/:id`
- Roles Allowed: `ADMIN`, `STAFF`

## 2. API Mapping (`driverApi.js`)
| Method | Endpoint | Use Case | Params/Payload |
|---|---|---|---|
| GET | `/api/v1/drivers` | Lấy danh sách + filter | `page`, `size`, `keyword`, `active`, `available`, `licenseClass` |
| GET | `/api/v1/drivers/{id}` | Xem chi tiết 1 tài xế | Path Variable `id` |
| POST | `/api/v1/drivers` | Tạo mới tài xế | JSON Payload |
| PUT | `/api/v1/drivers/{id}` | Cập nhật thông tin | JSON Payload |
| PATCH | `/api/v1/drivers/{id}/status` | Tạm ngưng/Kích hoạt | Query: `active` |
| PATCH | `/api/v1/drivers/{id}/availability` | Đổi Sẵn sàng/Bận | Query: `available` |

## 3. UI Component Spec
### 3.1. Filter Bar
- **Keyword Input**: Debounce 300ms.
- **Trạng thái (active)**: Tất cả / Đang hoạt động / Tạm ngưng.
- **Khả dụng (available)**: Tất cả / Sẵn sàng / Đang bận.
- **Hạng bằng (licenseClass)**: Tất cả / B2, C, D, E, FC.

### 3.2. Form Modal Fields
- Mã tài xế (Code)
- Họ và tên (FullName)
- Email (Bắt buộc, Regex kiểm tra)
- Số điện thoại (Regex VN)
- Ngày sinh, Giới tính, Địa chỉ, CCCD
- Số GPLX, Hạng bằng, Ngày hết hạn GPLX (Future date), Kinh nghiệm (>= 0)

### 3.3. Badges Status
- `active=true`: "Đang hoạt động" (Màu xanh lá - Emerald)
- `active=false`: "Tạm ngưng" (Màu xám - Gray)
- `available=true`: "Sẵn sàng" (Màu xanh dương - Blue)
- `available=false`: "Đang bận" (Màu cam - Orange)
