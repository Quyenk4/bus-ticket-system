# 🧪 Test Plan - BT-P0-TICKET-GENERATION-FIX
## Kế hoạch kiểm thử tối ưu hóa sinh vé

*   **Chiến lược**: Kiểm thử tích hợp tự động JUnit cho tầng Service.
*   **Môi trường**: H2 Database (In-Memory) phục vụ chạy test suite.
*   **Các kịch bản cần phủ**:
    1.  Phát hành vé thành công cho đơn đã thanh toán.
    2.  Idempotency: Kiểm tra việc phát hành lại vé lần hai tái sử dụng thực thể cũ, không tạo bản ghi mới.