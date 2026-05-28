# 🧪 40 - Testing & Quality Assurance

### 1. 🔥 Critical Business Case Tests
- **Race Condition Simulation:** Kiểm thử giả lập 2 hoặc nhiều user cùng gửi request đặt 1 ghế tại cùng một thời điểm cực ngắn (Concurrent Request).
- **Timeout Validation:** Kiểm tra chính xác việc ghế tự nhả về trạng thái `AVAILABLE` ngay sau khi hết thời gian giữ ghế.
- **Payment Lifecycle:** - Test trường hợp thanh toán thất bại/hủy: Ghế phải lập tức được giải phóng.
  - Test trường hợp thanh toán thành công: Ghế phải chuyển sang `BOOKED` vĩnh viễn cho chuyến đó.

### ⚙️ Backend Integration Test
- **Service-Repository Link:** Kiểm thử việc truy vấn và lưu trữ chính xác các ràng buộc (Unique Constraint, Versioning).

### 🎨 Frontend Component Verification
- **SeatMap Interaction:** - Ghế `AVAILABLE`: Phải cho phép click chọn.
  - Ghế `HOLDING` (của người khác) hoặc `BOOKED`: Phải ở trạng thái `disabled` và không thể tương tác.
  - Real-time Update: Kiểm tra việc giao diện tự động thay đổi màu sắc khi có tin nhắn WebSocket từ server gửi về mà không cần load lại trang.