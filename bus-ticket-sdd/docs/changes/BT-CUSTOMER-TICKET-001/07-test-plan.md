# 07-test-plan.md

## Kế hoạch kiểm thử (Test Plan)
- **Kiểm thử tự động**: Chạy toàn bộ JUnit tests backend bằng lệnh `mvn clean test` để kiểm tra độ tin cậy và không gây ảnh hưởng đến các module khác.
- **Kiểm thử đóng gói**: Chạy `npm run build` trên frontend để kiểm soát lỗi biên dịch hoặc import không hợp lệ.
- **Kiểm thử nghiệp vụ thủ công**:
  - Đăng nhập dưới tư cách khách hàng, hoàn tất quy trình đặt vé và thanh toán VNPay giả lập.
  - Kiểm tra xem nút "Xem vé" tại màn hình kết quả có dẫn đúng về `/customer/me/tickets`.
  - Kiểm tra xem vé mới thanh toán hiển thị đúng trạng thái.
  - Nhấp vào xem chi tiết vé để kiểm chứng e-ticket render đầy đủ thông tin an toàn cùng mã QR hợp lệ.
  - Sử dụng tài khoản khách hàng khác để truy cập trực tiếp ID vé qua URL nhằm xác nhận mã lỗi 403.
