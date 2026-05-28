# 📝 Request - BT-FE-PAYMENT-RETRY-UX
## Tối ưu hóa quy trình thử lại thanh toán khi giao dịch thất bại (Payment Failure Retry UX)

---

### 1. Nguồn yêu cầu (Request Source)
*   **Mã số**: `BT-FE-PAYMENT-RETRY-UX`
*   **Người yêu cầu**: Khách hàng / Đội ngũ UX
*   **Độ ưu tiên**: 🔴 **P1 (High)**

---

### 2. Mô tả vấn đề (Problem Statement)
Quy trình hiện tại trên trang phản hồi kết quả thanh toán `CustomerPaymentReturnPage.jsx` khi gặp giao dịch thất bại chỉ hiển thị một nút duy nhất "Thử lại", khi nhấn sẽ đưa khách hàng quay lại trang `/customer/search` trống không. Điều này làm mất đi toàn bộ thông tin ghế đã chọn, thông tin hành khách đã nhập và trạm đón/trả đã so sánh, tạo ra điểm nghẽn trải nghiệm (friction trap) cực kỳ lớn và tăng tỷ lệ bỏ đặt vé.

---

### 3. Yêu cầu chi tiết (Detailed Requirements)
1.  Nâng cấp giao diện thất bại trong `CustomerPaymentReturnPage.jsx`:
    *   Tận dụng các trường thông tin trả về từ API Backend (`bookingId`, `bookingCode`, `bookingStatus`).
    *   Hiển thị rõ ràng mã đơn hàng `bookingCode` đang gặp sự cố.
    *   Nếu đơn hàng vẫn ở trạng thái chờ thanh toán `PENDING_PAYMENT` và có sẵn `bookingId`, hiển thị nút bấm nổi bật **"Thanh toán lại"** (Amber Gold).
2.  Quy trình Thanh toán lại (Payment Retry Flow):
    *   Khi nhấn "Thanh toán lại", hệ thống hiển thị trạng thái chờ tải (loading spinner) trên nút bấm.
    *   API Client sẽ gọi phương thức tạo liên kết thanh toán VNPAY mới:
        `customerBookingApi.createVnpayPayment({ bookingId })`
    *   Nếu Backend trả về `paymentUrl` hợp lệ $\rightarrow$ Tự động chuyển hướng khách hàng sang cổng VNPAY Sandbox để tiến hành quét QR hoặc nhập thẻ ATM mới.
3.  Cơ chế dự phòng (Safety Fallback):
    *   Nếu đơn đặt vé đã quá hạn/hết hiệu lực găm ghế (`bookingStatus != PENDING_PAYMENT`), hoặc thiếu `bookingId` $\rightarrow$ Nút bấm tự động ẩn đi và hiển thị nút "Tìm chuyến mới" dẫn về `/customer/search` để hướng dẫn người dùng tìm kiếm lại.
4.  Bảo toàn 100% quy trình thanh toán thành công.
5.  Xây dựng đầy đủ bộ kiểm thử giao diện và tài liệu thiết kế.
