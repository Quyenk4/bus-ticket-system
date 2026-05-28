# 03-impl-plan.md: Kế hoạch thực thi mã nguồn

## 1. Thành phần Tác động (Impacted Modules)
1. **bus-ticket-be (Backend)**:
   - Thêm các Enum mới: `PaymentMethod`, `PaymentStatus`, `PaymentProvider` trong package `entity`.
   - Thêm Entity mới: `Payment.java`.
   - Cập nhật Enum lỗi: `ErrorCode.java` với các lỗi giao dịch thanh toán.
   - Thêm các DTO mới: `CounterPaymentRequest`, `PaymentResponse`, `VnpayCreateRequest`, `VnpayCreateResponse`.
   - Thêm Repository: `PaymentRepository.java`.
   - Thêm Service: `PaymentService.java` & `PaymentServiceImpl.java` để xử lý logic xác nhận, bảo vệ và tìm kiếm giao dịch.
   - Cập nhật `BookingServiceImpl.java` để bọc/tích hợp luồng `markPaid` thông qua `PaymentService.confirmCounterPayment` với phương thức `CASH`.
   - Thêm Controller: `PaymentController.java` để tiếp nhận các API thanh toán.
2. **bus-ticket-sdd (System Design Documents)**:
   - Tạo thư mục tài liệu thay đổi `BT-PAYMENT-001`.
   - Tạo đầy đủ 12 tài liệu thiết kế nghiệp vụ bằng tiếng Việt.

## 2. Kế hoạch triển khai mã nguồn từng bước (Step-by-step Execution Plan)
- **Bước 1**: Khởi tạo các Enum miền thanh toán (`PaymentMethod`, `PaymentStatus`, `PaymentProvider`) và đăng ký mã lỗi giao dịch trong `ErrorCode.java`.
- **Bước 2**: Xây dựng thực thể JPA `Payment.java` ánh xạ quan hệ với `Booking` sạch sẽ.
- **Bước 3**: Xây dựng các lớp truyền tải dữ liệu DTO (`CounterPaymentRequest`, `PaymentResponse`, `VnpayCreateRequest`, `VnpayCreateResponse`). Đảm bảo `PaymentResponse` chứa đầy đủ các trường bổ trợ làm phẳng metadata cho Frontend.
- **Bước 4**: Tạo `PaymentRepository.java` hỗ trợ phân trang và tìm kiếm đặc tả Specification.
- **Bước 5**: Triển khai `PaymentServiceImpl.java` xử lý toàn bộ các quy tắc bảo vệ Booking, chuyển đổi TripSeat an toàn, sắp xếp mặc định và sinh mã `PAY-YYYYMMDD-XXXX`.
- **Bước 6**: Thay thế logic trong `BookingServiceImpl.markPaid` bằng cách chuyển hướng trực tiếp qua `PaymentService` để giữ tính thống nhất dữ liệu dòng tiền.
- **Bước 7**: Tạo `PaymentController.java` cấu hình các đầu Endpoint an toàn bằng kiểm tra quyền hạn `@PreAuthorize("hasAnyAuthority('ADMIN', 'STAFF')")`.
- **Bước 8**: Chạy kiểm thử tự động toàn bộ ứng dụng và kiểm tra tính nhất quán hoạt động hệ thống.
