# 🔍 Self-Review Checklist - BT-P1-SEAT-HOLD-AUTO-RELEASE
## Tự đánh giá chất lượng phân hệ tự động giải phóng ghế quá hạn

---

### 1. Kiểm soát an toàn Vận hành & Concurrency (Safety & Concurrency)
*   **Idempotency**: Lệnh quét dọn sử dụng trạng thái `PENDING_PAYMENT` và thời gian hiện tại làm điều kiện lọc. Khi đơn hàng đã chuyển sang `EXPIRED`, nó sẽ không được quét lại ở chu kỳ tiếp theo, đảm bảo tính idempotent 100%.
*   **Safety Guards**:
    *   [x] Kiểm tra chéo trạng thái Booking: Tuyệt đối không hủy đơn `PAID`.
    *   [x] Kiểm tra chéo trạng thái Ghế: Tuyệt đối không đưa ghế `BOOKED` về trống (tránh việc giải phóng nhầm ghế đã thanh toán).
*   **Transaction Scope**: Toàn bộ phương thức `@Scheduled` được bao bọc bởi `@Transactional` để đảm bảo tính nhất quán (Atomicity), nếu lỗi database khi cập nhật ghế hoặc cập nhật trạng thái đơn hàng thì toàn bộ thay đổi sẽ rollback lập tức.

---

### 2. Dọn dẹp tài nguyên & Rò rỉ (Resource Leak Check)
*   **Giải phóng ghế treo**: Giải quyết triệt để rủi ro giam lỏng tài nguyên ghế khi khách hàng bỏ dở thanh toán online.
*   **Log System**: Không ghi log rác. Chỉ in log khi bắt đầu quét, số lượng đơn quá hạn tìm thấy, chi tiết mã đơn hàng và số ghế được giải phóng thành công.

---

### 3. Tiêu chuẩn Coding (Coding Standards)
*   [x] Sử dụng Logger chuẩn `@Slf4j` từ Lombok.
*   [x] Bọc các xử lý lặp trong khối `try-catch` riêng lẻ để đảm bảo nếu một đơn hàng gặp lỗi cập nhật, tác vụ nền vẫn tiếp tục quét và giải phóng các đơn hàng quá hạn tiếp theo thay vì bị ngắt quãng giữa chừng.
