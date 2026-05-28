# Test Results

## 1. Môi trường Build
- **Script**: `mvn clean compile`, `mvn test`.
- **Kết quả**: Build SUCCESS (13 errors ban đầu liên quan tới Lombok boolean mapping đã được fix dứt điểm qua việc dùng `Boolean.FALSE.equals()`). Các bài test chạy qua hoàn toàn.

## 2. Kết quả Manual API Test
- **Overlap Detection**: Hệ thống từ chối chuẩn xác (400 Bad Request) khi đưa vào 2 chuyến đi trùng tài xế/xe trong cùng khung giờ.
- **Seat Generation**: Gọi API POST sinh chuyến, sau đó check Db -> Sơ đồ ghế 40 chỗ được snapshot nguyên vẹn với status `AVAILABLE` (xe rỗng) thành công. 
- **RBAC**: STAFF không thể sửa chuyến xe (Báo 403 Forbidden).
