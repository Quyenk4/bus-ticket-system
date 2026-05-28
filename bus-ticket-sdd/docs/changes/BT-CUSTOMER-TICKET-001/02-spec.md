# 02-spec.md

## Đặc tả kỹ thuật (Specification)

### 1. API Đặc tả
- **GET /api/v1/customer/tickets**: Trả về danh sách vé của khách hàng hiện tại (được xác thực thông qua token bảo mật). Chỉ lọc các vé thuộc sở hữu của khách hàng.
- **GET /api/v1/customer/tickets/{ticketId}**: Trả về thông tin chi tiết của một vé cụ thể. Bắt buộc kiểm tra quyền sở hữu (`customerId` trên booking của vé phải trùng với `id` của khách hàng đang đăng nhập), nếu không trùng khớp trả về mã lỗi 403 Forbidden.

### 2. Đặc tả DTO An toàn
- Không lộ thông tin nhạy cảm của tài xế như số điện thoại cá nhân, lương, CCCD, số bằng lái.
- Không lộ mã nội bộ hay thông tin quản trị nâng cao của hệ thống.
- Biển số xe và tên tài xế được hiển thị dưới dạng an toàn. Nếu chuyến xe chưa được xếp tài xế hoặc xe, hiển thị mặc định "Đang cập nhật".
- Mã QR Payload được tạo tự động từ mã vé (`ticketCode`) hoặc mã đặt vé (`bookingCode`) làm dự phòng nếu chưa có mã QR vật lý từ hệ thống lưu trữ đám mây.
