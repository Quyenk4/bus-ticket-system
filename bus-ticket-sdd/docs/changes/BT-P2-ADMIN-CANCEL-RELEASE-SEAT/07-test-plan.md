# 🧪 Test Plan - BT-P2-ADMIN-CANCEL-RELEASE-SEAT
## Kế hoạch kiểm thử khôi phục ghế khi hủy vé nội bộ

*   **Phương pháp**: Viết test cases JUnit giả lập thao tác hủy vé của Admin.
*   **Các kịch bản kiểm thử**:
    *   Hủy vé thành công `->` Ghế đổi sang `AVAILABLE`.
    *   Cố tình hủy vé đã qua giờ chạy `->` Báo lỗi `AppException` thích hợp.