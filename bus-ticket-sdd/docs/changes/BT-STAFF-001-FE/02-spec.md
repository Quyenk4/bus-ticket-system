# Specification (Đặc tả UI & API)

## 1. Routing Specs
- Danh sách nhân viên: `/internal/admin/staff`
- Chi tiết nhân viên: `/internal/admin/staff/:id`
- Phân quyền Route (Router Protection): Chỉ cho phép `ADMIN` và `STAFF` truy cập. Tài xế (`DRIVER`) và khách hàng (`CUSTOMER`) hoàn toàn bị chặn.

## 2. API Mapping (`staffProfileApi.js`)
| Method | Endpoint | Use Case | Params/Payload |
|---|---|---|---|
| GET | `/api/v1/staff-profiles` | Lấy danh sách nhân viên phân trang | `page`, `size`, `keyword`, `position`, `active` |
| GET | `/api/v1/staff-profiles/{id}` | Xem chi tiết hồ sơ | Path Variable `id` |
| POST | `/api/v1/staff-profiles` | Tạo hồ sơ nhân viên mới | JSON Payload (Mã NV, Tên, SĐT, Email, Vị trí, active) |
| PUT | `/api/v1/staff-profiles/{id}` | Cập nhật thông tin hồ sơ | JSON Payload (Mã NV, Tên, SĐT, Email, Vị trí, active) |
| PATCH | `/api/v1/staff-profiles/{id}/status` | Cập nhật trạng thái hoạt động | Query: `active` (true/false) |
| DELETE | `/api/v1/staff-profiles/{id}` | Xóa mềm hồ sơ nhân viên | Path Variable `id` |
| PATCH | `/api/v1/staff-profiles/{id}/link-user` | Liên kết với tài khoản User đăng nhập | Query: `userId` |
| PATCH | `/api/v1/staff-profiles/{id}/unlink-user` | Hủy liên kết tài khoản User đăng nhập | None |

## 3. UI Component Spec
### 3.1. Thẻ Thống Kê (Summary Cards)
- **Tổng số nhân sự**: Tổng số lượng hồ sơ nhân viên trong hệ thống.
- **Đang hoạt động**: Số nhân viên có trạng thái `active = true`.
- **Tạm ngưng hoạt động**: Số nhân viên có trạng thái `active = false`.

### 3.2. Thanh Bộ Lọc & Tìm Kiếm
- **Tìm kiếm từ khóa**: Debounce 300ms, tìm theo mã nhân viên, họ tên, số điện thoại, email.
- **Vị trí công việc (position)**: Tất cả / Bán vé / Điều hành / Soát vé / Quản lý.
- **Trạng thái hoạt động (active)**: Tất cả / Đang hoạt động / Tạm ngưng.

### 3.3. Badges System (Chuẩn hóa màu sắc thống nhất)
- **Trạng thái hoạt động**:
  - `active = true`: "Hoạt động" (Màu xanh lá - Emerald / Green)
  - `active = false`: "Tạm ngưng" (Màu đỏ/hồng - Rose / Red / Gray)
- **Trạng thái liên kết tài khoản**:
  - Đã liên kết: "Đã liên kết" (Màu xanh lá - Emerald / Green) kèm hiển thị Email tài khoản.
  - Chưa liên kết: "Chưa liên kết" (Màu vàng/cam - Amber / Yellow)
- **Vị trí công việc (centralized badge mapping helper)**:
  - `TICKET_SELLER`: "Bán vé" (Màu xanh dương - Blue)
  - `OPERATOR`: "Điều hành" (Màu tím - Purple)
  - `CHECKIN_STAFF`: "Soát vé" (Màu xanh lá - Emerald)
  - `MANAGER`: "Quản lý" (Màu vàng/vàng kim - Amber / Gold)

### 3.4. Giao diện Responsive trên Mobile (375px)
- Ẩn thẻ `<table>` để tránh hiện tượng tràn dòng.
- Thay thế bằng danh sách thẻ xếp chồng (`mobile stack card grid`) đẹp mắt.
- Các nút hành động được thiết kế dưới dạng nút bấm lớn trực tiếp trên thẻ, loại bỏ hoàn toàn menu dropdown để tránh việc menu bị che khuất bởi viền màn hình di động.
