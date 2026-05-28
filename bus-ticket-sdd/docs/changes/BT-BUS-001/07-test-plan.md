# Kế hoạch Kiểm thử (Test Plan)

## 1. Phạm vi kiểm thử (In-Scope)
- Các endpoint quản lý Xe khách (Bus).
- Quá trình phân quyền (ADMIN, STAFF, CUSTOMER, DRIVER, GUEST).
- Quá trình sinh tự động sơ đồ ghế.
- Ràng buộc ngăn chặn cập nhật loại xe khi đã có chuyến.
- Xóa mềm (Soft-delete) xe khách và ghế.

## 2. Ngoài phạm vi (Out-of-Scope)
- Endpoint xếp lịch xe chạy (sẽ test ở BT-TRIP-001).
- Trải nghiệm giao diện FE (sẽ test ở BT-BUS-001-FE).

## 3. Chiến lược Kiểm thử (Test Strategy)
- Sử dụng Postman để kiểm thử tự động (Integration Testing) theo quy trình Blackbox.
- Xác nhận các dữ liệu trong database và HTTP status code.
