# 04-task-list.md: Danh sách đầu việc chi tiết

- [x] **1. Thiết kế và khai báo Enums**
  - [x] Tạo `PaymentMethod.java` (`CASH`, `BANK_TRANSFER`, `VNPAY`).
  - [x] Tạo `PaymentStatus.java` (`PENDING`, `SUCCESS`, `FAILED`, `CANCELLED`).
  - [x] Tạo `PaymentProvider.java` (`COUNTER`, `VNPAY`).
  - [x] Thêm các mã lỗi thanh toán vào `ErrorCode.java`.

- [x] **2. Khởi tạo Thực thể JPA**
  - [x] Tạo thực thể `Payment.java` ánh xạ bảng `payments` với đầy đủ ràng buộc khóa ngoại, định dạng số tiền, mã duy nhất, không dùng cơ chế soft-delete để bảo toàn lịch sử sổ cái.

- [x] **3. Thiết kế Lớp truyền tải DTO**
  - [x] Thiết kế `CounterPaymentRequest.java` và tích hợp kiểm tra dữ liệu đầu vào bằng Hibernate Validator.
  - [x] Thiết kế `PaymentResponse.java` tích hợp các trường bổ trợ phẳng như `bookingStatus`, `bookingType`, `tripCode`, `routeName`.
  - [x] Thiết kế `VnpayCreateRequest.java` và `VnpayCreateResponse.java`.

- [x] **4. Triển khai Lớp Persistence (Repository)**
  - [x] Tạo `PaymentRepository.java` kế thừa `JpaRepository` và `JpaSpecificationExecutor`.
  - [x] Xây dựng phương thức sinh mã và kiểm tra tồn tại duy nhất.

- [x] **5. Triển khai Lớp Nghiệp vụ (Service)**
  - [x] Khai báo interface `PaymentService.java`.
  - [x] Xây dựng lớp triển khai `PaymentServiceImpl.java`:
    - [x] Xử lý luồng `confirmCounterPayment` được bảo vệ bằng `@Transactional`.
    - [x] Tích hợp bộ quy tắc bảo vệ trạng thái Booking (chặn nếu `CANCELLED`, `EXPIRED`, `PAID`).
    - [x] Tích hợp quy tắc bảo vệ TripSeat (chỉ chuyển đổi `HOLDING` -> `BOOKED`).
    - [x] Triển khai bộ tìm kiếm linh động Specification sắp xếp mặc định theo `createdAt DESC`.
    - [x] Tạo mock URL thanh toán VNPay Sandbox.
  - [x] Tái cấu trúc luồng `markPaid` trong `BookingServiceImpl.java` gọi qua `PaymentService`.

- [x] **6. Thiết lập Lớp Giao tiếp (Controller & Security)**
  - [x] Xây dựng `PaymentController.java` cấu hình đầy đủ API.
  - [x] Kiểm tra phân quyền an toàn chỉ cho phép `ADMIN` và `STAFF` truy cập.

- [x] **7. Tài liệu hóa & Kiểm thử**
  - [x] Viết bộ tài liệu SDD thay đổi `BT-PAYMENT-001`.
  - [x] Biên dịch ứng dụng (`mvn clean compile`) và chạy kiểm thử tự động (`mvn test`).
