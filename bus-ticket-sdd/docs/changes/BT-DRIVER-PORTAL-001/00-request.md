# Tài liệu 00 - Request Specification

## 1. Yêu cầu Nghiệp vụ (Business Requirements)
Phân hệ **Cổng điều hành dành cho Tài xế** (`Driver Operation Portal` - mã ticket `BT-DRIVER-PORTAL-001`) được thiết kế nhằm cung cấp các giao diện API backend độc lập phục vụ cho nghiệp vụ giám sát và điều hành các chuyến xe thời gian thực của tài xế (`DRIVER`), nhân viên điều hành (`STAFF`) và quản trị viên (`ADMIN`).

### 1.1. Luồng Nghiệp vụ của Tài xế (DRIVER Flow)
1. Tài xế đăng nhập vào hệ thống sử dụng tài khoản cá nhân.
2. Tài xế truy cập danh sách các chuyến xe được phân công lái trong ngày (`today`) hoặc các chuyến xe trong tương lai (`upcoming`).
3. Tài xế xem chi tiết một chuyến xe được phân công và danh sách hành khách đã đặt vé thành công (`Passenger Manifest`).
4. Khi đến giờ đón khách, tài xế chuyển trạng thái chuyến xe sang đón khách:
   `SCHEDULED` ➔ `BOARDING`
5. Tài xế thực hiện soát vé cho hành khách qua ứng dụng quét mã QR hoặc nhập mã vé thủ công (được xử lý bởi phân hệ soát vé `BT-CHECKIN-001`).
6. Khi chuẩn bị khởi hành, tài xế cập nhật trạng thái chuyến xe sang đang chạy:
   `BOARDING` ➔ `RUNNING` (Hệ thống tự động chuyển trạng thái tài xế sang BẬN lái xe).
7. Khi đến nơi an toàn, tài xế chuyển trạng thái chuyến xe sang hoàn thành:
   `RUNNING` ➔ `COMPLETED` (Hệ thống tự động giải phóng tài xế sang RẢNH).

### 1.2. Luồng Nghiệp vụ của Quản trị viên / Nhân viên (ADMIN/STAFF Flow)
1. ADMIN/STAFF có thể xem tất cả các chuyến xe điều hành của bất kỳ tài xế nào.
2. Xem chi tiết danh sách hành khách và tình hình soát vé thực tế của từng chuyến đi.
3. Hỗ trợ tài xế soát vé hoặc thay đổi trạng thái hoạt động của chuyến xe trong trường hợp khẩn cấp.

---

## 2. Phạm vi Dự án (Project Scope)

### 2.1. Nằm trong Phạm vi (In-scope)
- Xây dựng 8 endpoint API Backend chuyên biệt dưới tiền tố `/api/v1/driver-portal`.
- Thiết lập quy tắc kiểm tra an ninh phân công tài xế (`Assigned Driver Check`) tại lớp Service layer.
- Tính toán trực tiếp chỉ số check-in chuyến xe (Tổng khách, đã check-in, chưa check-in, số lượng vé hủy, tỷ lệ lấp đầy).
- Hỗ trợ sắp xếp danh sách hành khách theo thứ tự tối ưu: tầng ghế ➔ hàng ghế ➔ cột ghế, tránh phân mảnh hiển thị trên điện thoại.
- Thiết kế hệ thống cảnh báo nếu hoàn thành chuyến đi khi vẫn còn khách chưa check-in.
- Viết 12 tài liệu thiết kế hệ thống SDD bằng Tiếng Việt.

### 2.2. Nằm ngoài Phạm vi (Out-of-scope)
- Giao diện người dùng Frontend (Web/Mobile App).
- Tích hợp hệ thống bản đồ số và dẫn đường.
- Quản lý bảng lương và ngày công của tài xế.
- So soát vé ngoại tuyến (Offline check-in).
- Kết nối thời gian thực qua WebSocket hoặc thông báo đẩy (Push Notification).
