# 08-blackbox-testcases.md: Kịch bản kiểm thử hộp đen chi tiết

| Mã ca kiểm thử | Tên ca kiểm thử | Mô tả kịch bản | Kết quả mong đợi |
| :--- | :--- | :--- | :--- |
| **TC-PAY-01** | Xác nhận thanh toán CASH tại quầy thành công | Gọi `POST /api/v1/payments/counter-confirm` với phương thức `CASH`, số tiền bằng `totalAmount` của booking đang `PENDING_PAYMENT`. | Booking chuyển sang `PAID`. Ghế giữ chuyển từ `HOLDING` -> `BOOKED`. Trả về `201 Created` kèm `PaymentResponse` chi tiết. |
| **TC-PAY-02** | Xác nhận thanh toán BANK_TRANSFER tại quầy thành công | Gọi `POST /api/v1/payments/counter-confirm` với phương thức `BANK_TRANSFER`, số tiền khớp. | Booking chuyển sang `PAID`. Ghế chuyển từ `HOLDING` -> `BOOKED`. Bản ghi Payment được sinh ra với nhà cung cấp `COUNTER` và trạng thái `SUCCESS`. |
| **TC-PAY-03** | Chặn thanh toán khi sai phương thức tại quầy | Gọi `POST /api/v1/payments/counter-confirm` nhưng gửi phương thức `VNPAY`. | Trả về `400 Bad Request` với mã lỗi `INVALID_PAYMENT_METHOD`. |
| **TC-PAY-04** | Chặn thanh toán khi sai số tiền | Gọi xác nhận thanh toán với số tiền nhỏ hơn hoặc lớn hơn số tiền booking phải trả. | Trả về `400 Bad Request` với mã lỗi `PAYMENT_AMOUNT_MISMATCH`. Không có giao dịch nào được lưu. |
| **TC-PAY-05** | Chặn thanh toán cho Booking đã hủy (CANCELLED) | Gọi xác nhận thanh toán cho một booking có trạng thái `CANCELLED`. | Trả về `400 Bad Request` với mã lỗi `BOOKING_NOT_PAYABLE`. |
| **TC-PAY-06** | Chặn thanh toán cho Booking đã hết hạn (EXPIRED) | Gọi xác nhận thanh toán cho một booking có trạng thái `EXPIRED`. | Trả về `400 Bad Request` với mã lỗi `BOOKING_NOT_PAYABLE`. |
| **TC-PAY-07** | Chặn thanh toán trùng lặp (Double Billing Protection) | Gọi xác nhận thanh toán cho một booking đã có trạng thái `PAID`. | Trả về `400 Bad Request` với mã lỗi `PAYMENT_ALREADY_SUCCESS`. |
| **TC-PAY-08** | TripSeat Protection - Không thay đổi ghế BOOKED/AVAILABLE | Đặt thanh toán cho một booking có chứa ghế có trạng thái `BOOKED` hoặc `AVAILABLE` (không phải `HOLDING`). | Ghế không có trạng thái `HOLDING` phải được giữ nguyên trạng thái ban đầu, không bị cập nhật hay ghi đè sai lệch. |
| **TC-PAY-09** | Khởi tạo Mock VNPay | Gọi `POST /api/v1/payments/vnpay/create` cho một booking hợp lệ. | Trả về mock URL sandbox chứa mã giao dịch thanh toán dạng `PAY-YYYYMMDD-XXXX`. |
| **TC-PAY-10** | Tra cứu danh sách thanh toán phân trang sắp xếp | Gọi `GET /api/v1/payments?page=0&size=10`. | Trả về danh sách phân trang thành công, mặc định giao dịch mới nhất xếp lên đầu tiên (`createdAt DESC`). |
