# 03-impl-plan.md

## Kế hoạch triển khai (Implementation Plan)

### Phân rã công việc:
1. Thiết kế và tạo các DTO an toàn cho khách hàng trên backend.
2. Xây dựng dịch vụ và logic nghiệp vụ, tích hợp truy vấn danh sách vé và chi tiết vé, bao gồm bước xác thực quyền sở hữu `customerId`.
3. Xây dựng và đăng ký Controller cho các endpoint `/api/v1/customer/tickets`.
4. Tạo API Client trên frontend, cấu hình định tuyến cho trang Danh sách vé `/customer/me/tickets` và Chi tiết vé `/customer/me/tickets/:ticketId`.
5. Thiết kế giao diện e-ticket hiện đại với mã QR tạo trực tiếp từ client sử dụng thư viện `react-qr-code`.
6. Liên kết nút bấm "Xem vé" sau khi giao dịch VNPay thành công.
7. Chạy kiểm thử toàn diện trên cả Backend (JUnit/mvn test) và Frontend (Vite build).
