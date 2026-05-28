# 👥 Blackbox Test Cases - BT-P1-SEAT-HOLD-AUTO-RELEASE
## Các ca kiểm thử hộp đen

### Ca kiểm thử 1: Giải phóng ghế quá hạn
*   **Mô tả**: Tạo đơn hàng giữ ghế ở trạng thái `PENDING_PAYMENT` và để quá 15 phút.
*   **Kết quả kỳ vọng**: Đơn hàng tự động đổi sang `EXPIRED`, ghế tương ứng chuyển sang `AVAILABLE` cho khách hàng khác chọn.