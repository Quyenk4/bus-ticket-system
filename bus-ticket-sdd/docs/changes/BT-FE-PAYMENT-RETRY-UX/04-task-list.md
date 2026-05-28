# 📋 Task List - BT-FE-PAYMENT-RETRY-UX
## Danh sách các đầu việc hoàn thành nâng cấp quy trình thử lại thanh toán

*   [x] Khảo sát giao diện cũ và cấu trúc tệp tin `CustomerPaymentReturnPage.jsx`.
*   [x] Kiểm tra thực tế luồng API Backend thông qua DTO `PaymentResponse` đảm bảo đồng bộ các trường `bookingId`, `bookingCode`, `bookingStatus`, và `note`.
*   [x] Bổ sung thư viện icon và API Client (`customerBookingApi`) vào trong trang phản hồi kết quả thanh toán.
*   [x] Xây dựng logic nút bấm **"Thanh toán lại"** tự động chuyển đổi sang trạng thái tải (`Loader2` spinner và `disabled`) để ngăn chặn việc người dùng nhấn liên tiếp nhiều lần (double-click prevention).
*   [x] Thực thi cơ chế dự phòng: Tự động ẩn nút thanh toán lại và hiển thị nút chính **"Tìm chuyến mới"** dẫn về `/customer/search` khi đơn hàng bị mất thông tin hoặc đã quá thời hạn găm ghế (`bookingStatus !== 'PENDING_PAYMENT'`).
*   [x] Thiết kế giao diện lộng lẫy đồng bộ phong cách Blue/Gold cao cấp của Quyền Chuyên Bán Vé Xe:
    *   Bo tròn thẻ lớn `rounded-[32px]`, bóng mịn `shadow-[0_20px_50px_rgba(8,112,184,0.06)]`.
    *   Thanh viền trang trí đa sắc ở đỉnh thẻ.
    *   Quầng sáng chuyển động mờ ảo phía sau icon trạng thái (`blur-xl opacity-60 animate-pulse`).
*   [x] Chạy biên dịch thử nghiệm dự án Frontend bằng lệnh `npm run build` thành công xuất sắc, xuất ra gói phân phối không lỗi.
