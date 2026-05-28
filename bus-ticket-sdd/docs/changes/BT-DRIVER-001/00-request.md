# 00 - Yêu Cầu Nghiệp Vụ (Business Request)

## 1. Mục Tiêu Nghiệp Vụ
Module Quản lý Tài xế (Driver Management) được xây dựng nhằm mục đích cung cấp nền tảng quản trị hồ sơ, kỹ năng, tình trạng hoạt động và trạng thái làm việc thực tế của đội ngũ tài xế. Đây là module nền tảng thiết yếu để chuẩn bị cho các cấu phần nâng cao hơn trong tương lai như Trip Management (Quản lý chuyến xe), Driver Assignment (Phân công tài xế) và Schedule Management (Quản lý lịch trình).

## 2. Tầm Quan Trọng của Module
- Quản lý tập trung toàn bộ dữ liệu hồ sơ cá nhân và bằng lái của tài xế.
- Theo dõi trạng thái hoạt động thực tế (sẵn sàng chạy chuyến hay đang bận, nghỉ phép).
- Tuân thủ quy định lưu trữ dữ liệu nhân sự (không xóa vĩnh viễn, chỉ vô hiệu hóa qua Soft Delete).
- Phân tách quyền lợi, bảo vệ dữ liệu nhạy cảm theo đúng nghiệp vụ Enterprise.

## 3. Liên Hệ Tương Lai (Trip Management)
Trong tương lai, `Driver` sẽ là một thực thể độc lập tham gia trực tiếp vào `Trip`. Mỗi chuyến đi (Trip) bắt buộc phải được gán với một tài xế đủ điều kiện (có hạng giấy phép phù hợp với loại xe, đang ở trạng thái `active=true` và `available=true`).

## 4. Phạm Vi (Scope)
**In Scope:**
- Quản lý thông tin hồ sơ tài xế cơ bản (Tên, Mã, Giới tính, Ngày sinh, SĐT, Email, Địa chỉ, CCCD).
- Quản lý thông tin chứng chỉ hành nghề (Số GPLX, Hạng bằng lái, Ngày hết hạn, Số năm kinh nghiệm).
- Quản lý trạng thái làm việc (Kích hoạt/Vô hiệu hóa - Soft delete).
- Quản lý khả năng sẵn sàng (Sẵn sàng/Đang bận - Availability).
- Các API CRUD và tính năng Tìm kiếm/Lọc.
- Script tự động mồi dữ liệu giả lập (Seeder).

**Out of Scope:**
- Phân công tài xế vào chuyến (Trip Assignment).
- Chức năng tự login của tài xế (Driver Portal / Authentication).
- Tracking vị trí tài xế (GPS Tracking).

## 5. Phân Quyền (Roles & Permissions)
Dự án sử dụng cơ chế Authorization dựa trên `hasAuthority()` và `hasAnyAuthority()` của JWT, tuyệt đối không dùng prefix `ROLE_`.
- **ADMIN**: Có toàn quyền (Full CRUD). Thêm mới, cập nhật hồ sơ, thay đổi trạng thái hoạt động (`active`) và trạng thái sẵn sàng (`available`).
- **STAFF**: Chỉ có quyền đọc (Read-only). Có thể xem danh sách và xem chi tiết tài xế để hỗ trợ điều phối.
- **DRIVER**: Không có quyền truy cập vào chức năng quản lý tài xế nội bộ của hệ thống (Module này hiện tại chỉ dành cho Admin và Staff nội bộ).
- **CUSTOMER**: Không có quyền truy cập.
