# 🔍 Review Checklist - BT-TRIP-ASSIGNMENT-LOGIC-FIX
## Danh sách kiểm duyệt mã nguồn

*   [x] Tương thích ngược: Ràng buộc `null` hoạt động tốt cho dữ liệu seed và legacy.
*   [x] An toàn giao dịch: Transaction rollback hoạt động hoàn hảo nếu lập chuyến xe bị từ chối do vị trí.
*   [x] Reset state: Dropdown xe/tài xế tự động xóa chọn khi thay đổi Tuyến/Giờ xuất phát trên form.