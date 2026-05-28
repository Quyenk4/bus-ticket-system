# Kế hoạch Test

## Đối tượng kiểm thử
Giao diện quản lý Bến Xe và Điểm Đón/Trả.

## Phương pháp kiểm thử
- Blackbox testing (Kiểm thử chức năng giao diện).
- Role-based testing (Kiểm thử theo người dùng).

## Môi trường
- Localhost (Dev server).
- Trình duyệt: Chrome/Edge/Firefox.

## Trọng tâm kiểm thử
1. Khả năng truy cập URL theo các Role (ADMIN, STAFF, CUSTOMER).
2. Tác vụ CRUD cho Bến xe và xem việc gọi API có thành công, payload gửi đi đúng mẫu không.
3. Form validation.
4. Hoạt động của Tabs ở trang chi tiết.
5. Sự phản hồi của giao diện đối với loading state, thông báo error/success.
