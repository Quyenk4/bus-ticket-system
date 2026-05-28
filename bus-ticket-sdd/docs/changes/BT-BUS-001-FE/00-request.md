# Request: BT-BUS-001-FE (Frontend Bus Management)

## 1. Yêu cầu (Request)
- **Ticket**: BT-BUS-001-FE
- **Người yêu cầu**: System
- **Module**: Bus Management (Frontend)

## 2. Mô tả (Description)
Triển khai giao diện quản lý Xe khách (Bus) cho hệ thống Internal Portal.
Bao gồm các tính năng:
- Xem danh sách xe khách (có phân trang, tìm kiếm, lọc).
- Xem chi tiết xe khách.
- Hiển thị trực quan sơ đồ ghế ngồi (chia theo tầng, hàng, cột).
- Thêm mới, cập nhật thông tin xe khách.
- Thay đổi trạng thái hoạt động (Active/Inactive) của xe.
- Phân quyền (RBAC): ADMIN có toàn quyền, STAFF chỉ được xem.

## 3. Lý do (Reason)
Hoàn thiện tính năng quản lý xe khách ở phía Frontend, tích hợp với backend BT-BUS-001, phục vụ cho việc vận hành chuyến đi và đặt vé sau này.
