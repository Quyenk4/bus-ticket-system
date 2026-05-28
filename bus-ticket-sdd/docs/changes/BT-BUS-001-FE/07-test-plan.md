# Kế hoạch Kiểm thử | BT-BUS-001-FE

## 1. Mục tiêu (Objective)
Đảm bảo giao diện Quản lý Xe khách hoạt động đúng logic nghiệp vụ, đáp ứng tốt yêu cầu phân quyền, kiểm tra tính toàn vẹn của dữ liệu form và hiển thị sơ đồ ghế chính xác.

## 2. Phạm vi kiểm thử (Scope)
- **Danh sách xe**: Phân trang, tìm kiếm, lọc (Loại xe, Trạng thái).
- **Thêm/Sửa xe**: Modal form, validate thông tin cơ bản.
- **Thay đổi trạng thái**: Tính năng vô hiệu hóa / kích hoạt (Active/Inactive) xe.
- **Chi tiết xe**: Hiển thị chính xác chi tiết xe.
- **Sơ đồ ghế (Seat Layout)**: Kiểm thử logic Grid-layout sắp xếp các ghế.
- **Phân quyền (RBAC)**: Phân quyền giữa ADMIN và STAFF.

## 3. Môi trường (Environment)
- API Backend hoạt động ổn định tại `http://localhost:8080/api/v1`.
- Frontend chạy qua `npm run dev` tại `http://localhost:5173`.
- Tài khoản:
  - ADMIN: `admin@busticket.com` (Toàn quyền).
  - STAFF: `staff@busticket.com` (Chỉ xem).

## 4. Công cụ (Tools)
- Manual Testing trên các trình duyệt: Chrome, Edge, Firefox.
- React Developer Tools để debug state.
- Redux / Context DevTools (nếu có).
