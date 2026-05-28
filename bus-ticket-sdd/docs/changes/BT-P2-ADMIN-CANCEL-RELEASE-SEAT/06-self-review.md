# 🔍 Self-Review Checklist - BT-P2-ADMIN-CANCEL-RELEASE-SEAT
## Tự đánh giá chất lượng phân hệ hủy vé nội bộ giải phóng ghế

---

### 1. Kiểm soát an toàn & Quy tắc nghiệp vụ (Business Rules & Safety)
*   **Safety Guards**:
    *   [x] Chỉ cho phép hủy vé ở trạng thái mới phát hành (`ISSUED`). Chặn đứng vé đã soát (`CHECKED_IN`) hoặc đã hủy trước đó (`CANCELLED`).
    *   [x] Chặn đứng tuyệt đối việc hủy vé đối với các chuyến xe đã hoàn thành hành trình (`TripStatus.COMPLETED`), tránh việc gian lận tài chính hoặc sai lệch lịch sử chuyến sau khi kết thúc.
*   **Idempotency & Isolation**: Việc cập nhật trạng thái vé, trạng thái ghế xe và trạng thái Booking cha đều diễn ra trong cùng một đơn vị giao dịch `@Transactional`, đảm bảo tính toàn vẹn dữ liệu (Atomicity).

---

### 2. Quản lý kho ghế & Dọn dẹp tài nguyên (Inventory & Resources)
*   **Giải phóng ghế trống**: Trả lại ghế về trạng thái `AVAILABLE` ngay lập tức, khắc phục triệt để lỗi rò rỉ kho ghế bán, giúp nhà xe tái mở bán ghế bị hủy cho hành khách khác trên kênh Online/Counter.
*   **Tính nhất quán đa kênh**: Đồng bộ 100% cơ chế giải phóng ghế giữa kênh Khách hàng tự hủy online và nhân viên hủy trực tiếp tại quầy nội bộ.

---

### 3. Tiêu chuẩn Coding (Coding Standards)
*   [x] Sử dụng tính năng tiêm phụ thuộc Spring chuẩn qua `@RequiredArgsConstructor` từ Lombok.
*   [x] Sử dụng lại tối đa các ErrorCode đã định nghĩa sẵn (`TICKET_CANNOT_CANCEL`) để tránh sinh mã lỗi trùng lặp.
