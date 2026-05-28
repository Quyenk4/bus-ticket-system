# 📝 Request - BT-TRIP-ASSIGNMENT-LOGIC-FIX
## Quản lý ràng buộc điều động Xe & Tài xế hợp lý

*   **Mục tiêu**: Đảm bảo xe và tài xế không bị phân công chồng chéo hoặc phân công bất khả thi (ví dụ: xe đang ở Huế nhưng được xếp ngay chuyến chạy từ TP.HCM).
*   **Phạm vi**: 
    - Thêm currentStation và availableFrom vào Bus và Driver.
    - Cập nhật thời gian và vị trí khi chuyến xe COMPLETED (cộng 30 phút nghỉ ngơi).
    - Ngăn chặn điều động xe/tài xế nếu không có mặt tại bến đi hoặc chưa sẵn sàng.
*   **Ngoài phạm vi**: Phân quyền nâng cao cho khâu điều động tài xế.
*   **Tiêu chí thành công**:
    - Ngăn chặn 100% tình huống "teleport" xe/tài xế.
    - JUnit tests pass 100%.