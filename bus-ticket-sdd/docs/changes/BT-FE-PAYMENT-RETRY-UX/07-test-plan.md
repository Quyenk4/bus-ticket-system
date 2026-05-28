# 🧪 Test Plan - BT-FE-PAYMENT-RETRY-UX
## Kế hoạch kiểm thử quy trình thử lại thanh toán

*   **Chiến lược**: Kiểm thử thủ công trên môi trường chạy thực tế liên kết với VNPay Sandbox.
*   **Các kịch bản**:
    *   Hủy giao dịch tại VNPay `->` Trang Return hiển thị nút Thanh toán lại `->` Click điều hướng thành công.
    *   Đơn hàng quá hạn `->` Tự động ẩn nút và hiển thị nút Tìm chuyến mới.