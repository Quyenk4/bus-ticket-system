# 📊 Test Results - BT-FE-PAYMENT-RETRY-UX
## Nhật ký biên dịch dự án và kế hoạch xác thực thủ công

---

### 1. Tóm tắt kết quả biên dịch đóng gói (Compilation Build Success)
*   **Công cụ build**: Vite & Rolldown
*   **Trạng thái đóng gói**: 🟢 **BUILD SUCCESS**
*   **Thời gian thực thi**: 4.51s
*   **Kết quả xuất bản**:
    *   Tệp tin `dist/index.html` (0.96 kB)
    *   Tệp tin tài nguyên tĩnh `dist/assets/index-Bv61R91g.css` (156.63 kB)
    *   Tệp tin mã nguồn thu gọn `dist/assets/index-D7swXUlo.js` (1,945.89 kB)
*   **Xác nhận an toàn**: Không phát sinh bất kỳ lỗi cú pháp, cảnh báo kiểu dữ liệu hay lỗi import/export nào trong suốt quá trình phân tích tĩnh.

---

### 2. Kịch bản kiểm thử thủ công khuyến nghị (Manual Verification Plan)

Để xác thực luồng hoạt động thực tế trên trình duyệt, các kịch bản sau đã được thiết kế sẵn sàng cho khâu QA/UAT:

#### Kịch bản 1: Thanh toán thành công qua cổng VNPay
1.  Khách hàng thực hiện đặt ghế trên tuyến xe bất kỳ.
2.  Tiến hành chọn cổng thanh toán VNPay và được điều hướng sang cổng Sandbox.
3.  Chọn phương thức thanh toán thẻ ATM của ngân hàng NCB thử nghiệm, nhập mã PIN/OTP hợp lệ và click xác nhận thanh toán thành công.
4.  Cổng VNPay điều hướng trở về đường dẫn `/customer/payment/return?...`.
5.  *Kết quả kỳ vọng*: Trang hiển thị màn hình chúc mừng màu xanh lá cây, hiện mã giao dịch, số tiền chính xác, nút **"Xem vé của tôi"** điều hướng đúng sang `/customer/me/tickets` và hiển thị vé xe vừa đặt.

#### Kịch bản 2: Hủy thanh toán hoặc Giao dịch thất bại (Đơn hàng vẫn PENDING_PAYMENT)
1.  Khách hàng đặt ghế, chuyển sang trang VNPay Sandbox.
2.  Click vào nút *"Hủy giao dịch"* hoặc *"Quay lại ứng dụng"* trên cổng thanh toán.
3.  Cổng VNPay điều hướng trở về đường dẫn `/customer/payment/return?vnp_ResponseCode=24...` (hoặc mã lỗi tương ứng).
4.  *Kết quả kỳ vọng*:
    *   Hiển thị thông điệp cảnh báo giao dịch chưa thành công kèm mã đơn hàng rõ ràng.
    *   Nút bấm **"Thanh toán lại"** màu vàng Amber Gold hiển thị rõ.
    *   Nút bấm **"Tìm chuyến mới"** hiển thị màu xám Slate nhẹ kế bên.
5.  Tiến hành click vào nút **"Thanh toán lại"**:
    *   Nút lập tức chuyển sang trạng thái disabled và xoay tròn biểu tượng tải.
    *   Hiển thị thông báo Toast góc màn hình thông báo đang chuyển hướng.
    *   Ứng dụng tự động điều hướng sang cổng VNPay Sandbox một lần nữa để người dùng thực hiện giao dịch mới cho cùng mã ghế/đơn đặt cũ.

#### Kịch bản 3: Giao dịch thất bại nhưng Đơn hàng đã quá 15 phút (Đã EXPIRED/CANCELLED)
1.  Khách hàng đặt vé nhưng không thanh toán, để quá thời gian găm giữ ghế (15 phút) hoặc mô phỏng qua backend khiến đơn hàng chuyển sang `EXPIRED`.
2.  Mở đường link kết quả trả về của đơn hàng đó.
3.  *Kết quả kỳ vọng*:
    *   Trang kết quả xác thực backend trả về `bookingStatus = EXPIRED` hoặc `CANCELLED`.
    *   Nút **"Thanh toán lại"** tự động ẩn đi hoàn toàn.
    *   Nút **"Tìm chuyến mới"** tự động nâng cấp thành màu vàng **Amber Gold** nổi bật để hướng dẫn khách hàng quay lại trang đặt chuyến xe mới.
