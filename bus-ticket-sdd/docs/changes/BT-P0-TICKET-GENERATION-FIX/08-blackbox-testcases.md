# 👥 Blackbox Test Cases - BT-P0-TICKET-GENERATION-FIX
## Các ca kiểm thử hộp đen

### Ca kiểm thử 1: Idempotent Ticket Generation
*   **Mô tả**: Gửi yêu cầu sinh vé liên tiếp 2 lần cho cùng một đơn đặt vé đã thanh toán.
*   **Kết quả kỳ vọng**: Lần 1 sinh vé thành công; Lần 2 hệ thống trả về chính xác vé đã sinh trước đó mà không tạo thêm vé trùng lặp.