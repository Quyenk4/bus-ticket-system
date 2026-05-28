# Blackbox Testcases

## TC01: Truy cập trang quản lý với quyền CUSTOMER/DRIVER
- **Bước 1:** Đăng nhập hệ thống bằng CUSTOMER.
- **Bước 2:** Truy cập `/internal/admin/stations`.
- **Mong đợi:** Chuyển hướng hoặc báo lỗi "Không có quyền".

## TC02: STAFF xem danh sách bến xe
- **Bước 1:** Đăng nhập bằng STAFF, vào Quản lý Bến xe.
- **Mong đợi:** Bảng danh sách hiển thị, nhưng các nút Edit/Deactivate đều `disabled` với tooltip.

## TC03: ADMIN tạo mới Bến xe
- **Bước 1:** Đăng nhập bằng ADMIN, vào Quản lý Bến xe.
- **Bước 2:** Bấm nút Tạo mới, nhập thiếu tên bến, submit.
- **Mong đợi:** Validate lỗi không cho submit.
- **Bước 3:** Nhập đúng đủ dữ liệu, submit.
- **Mong đợi:** Bến xe tạo thành công, xuất hiện đầu bảng.

## TC04: ADMIN chuyển trạng thái Bến xe
- **Bước 1:** ADMIN bấm nút vô hiệu hóa bến xe đang hoạt động.
- **Mong đợi:** Xác nhận và chuyển thành công trạng thái hiển thị "Tạm ngưng".

## TC05: Xem chi tiết và Quản lý Điểm đón
- **Bước 1:** Bấm vào nút "Chi tiết" hoặc tên Bến xe.
- **Mong đợi:** Chuyển trang `/internal/admin/stations/:id`.
- **Bước 2:** Thêm 1 Điểm đón mới.
- **Mong đợi:** Danh sách Điểm đón hiển thị tức thời điểm đón vừa tạo.
