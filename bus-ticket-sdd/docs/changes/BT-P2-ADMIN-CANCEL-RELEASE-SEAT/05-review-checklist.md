# 🔍 Review Checklist - BT-P2-ADMIN-CANCEL-RELEASE-SEAT
## Danh sách kiểm duyệt kỹ thuật

*   [x] Kiểm tra điều kiện chặn: Không giải phóng ghế nếu vé đã soát (`CHECKED_IN`) hoặc xe đã chạy.
*   [x] Đồng bộ hóa trạng thái đơn hàng tổng: Chuyển sang `CANCELLED` hoặc `PARTIALLY_CANCELLED` tùy theo số vé hủy trong đơn.
*   [x] Đảm bảo log chi tiết hành động hủy vé của nhân viên phục vụ hậu kiểm.