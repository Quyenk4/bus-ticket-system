# 11-traceability.md: Bảng ma trận truy vết (Traceability Matrix)

| Yêu cầu Nghiệp vụ | Thiết kế Chi tiết / API | Lớp triển khai Source Code | Kịch bản Kiểm thử |
| :--- | :--- | :--- | :--- |
| **Phân biệt Booking != Payment** | Mục 1 trong `02-spec.md` | Thực thể `Payment.java`, `PaymentServiceImpl.java` | Toàn bộ kiểm thử |
| **Thanh toán tại quầy CASH/TRANSFER** | API `POST /api/v1/payments/counter-confirm` | `confirmCounterPayment(...)` trong `PaymentServiceImpl` | `TC-PAY-01`, `TC-PAY-02` |
| **Quy tắc bảo vệ Booking (Protection)** | Mục 4 trong `02-spec.md` | Logic kiểm tra trạng thái trong `confirmCounterPayment(...)` | `TC-PAY-05`, `TC-PAY-06`, `TC-PAY-07` |
| **Quy tắc bảo vệ TripSeat (Protection)** | Mục 4 trong `02-spec.md` | Logic cập nhật ghế trong `confirmCounterPayment(...)` | `TC-PAY-08` |
| **Giao dịch an toàn (Transactional)** | Mục 4 trong `02-spec.md` | Khai báo `@Transactional` tại `confirmCounterPayment(...)` | Bảo toàn dữ liệu nếu lỗi |
| **Khởi tạo Mock VNPay** | API `POST /api/v1/payments/vnpay/create` | `createVnpayPayment(...)` trong `PaymentServiceImpl` | `TC-PAY-09` |
| **Tra cứu và Sắp xếp Descending** | API `GET /api/v1/payments` | `getPayments(...)` dùng Specification, Sort DESC | `TC-PAY-10` |
| **Tích hợp legacy mark-paid** | Khách hàng dùng endpoint cũ | `BookingServiceImpl.markPaid(...)` chuyển hướng qua `confirmCounterPayment` | Hồi quy an toàn |
