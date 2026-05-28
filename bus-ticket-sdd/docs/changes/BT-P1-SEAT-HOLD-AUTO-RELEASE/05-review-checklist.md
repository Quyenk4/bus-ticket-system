# 🔍 Review Checklist - BT-P1-SEAT-HOLD-AUTO-RELEASE
## Danh sách kiểm duyệt kỹ thuật

*   [x] Scheduler chạy định kỳ mỗi 1 phút thông qua `@Scheduled(cron = "0 */1 * * * *")`.
*   [x] Sử dụng truy vấn JPA tối ưu để tìm các đơn hàng quá hạn mà không tải toàn bộ thực thể.
*   [x] Bảo đảm tính cô lập giao dịch `@Transactional` khi thực hiện hủy đơn và giải phóng ghế hàng loạt.