# 02-spec.md: Đặc tả chi tiết thiết kế DB, API và Business Rules

## 1. Thiết kế Mô hình Nghiệp vụ (Booking vs Payment)
- **Booking != Payment**:
  - **Booking**: Là đơn đặt vé xe / giữ ghế. Nó đại diện cho ý định mua vé và giữ ghế tạm thời (HOLDING) trong thời gian chờ thanh toán (`expiresAt`). Trạng thái của Booking chuyển từ `PENDING_PAYMENT` -> `PAID` hoặc `CANCELLED`/`EXPIRED`.
  - **Payment**: Là bản ghi ghi nhận giao dịch thanh toán thực tế liên quan đến Booking. Payment có tính chất bất biến (ledger/immutable log), lưu giữ lịch sử dòng tiền nhận được thông qua các phương thức thanh toán (`CASH`, `BANK_TRANSFER`, `VNPAY`). Một Booking có thể có nhiều Payment (ví dụ: các giao dịch thất bại trước khi có một giao dịch thành công).

## 2. Thiết kế Cơ sở Dữ liệu (Database Schema)
Bảng `payments`:
- `id` (UUID): Khóa chính, tự sinh.
- `code` (VARCHAR(50)): Mã giao dịch thanh toán duy nhất dạng `PAY-YYYYMMDD-XXXX`.
- `booking_id` (UUID): Khóa ngoại liên kết tới bảng `bookings`, không được null.
- `amount` (DECIMAL(15,2)): Số tiền thanh toán thực tế, không được null.
- `method` (VARCHAR(30)): Phương thức thanh toán (`CASH`, `BANK_TRANSFER`, `VNPAY`).
- `provider` (VARCHAR(30)): Nhà cung cấp cổng thanh toán (`COUNTER`, `VNPAY`).
- `status` (VARCHAR(30)): Trạng thái thanh toán (`PENDING`, `SUCCESS`, `FAILED`, `CANCELLED`).
- `transaction_ref` (VARCHAR(100)): Mã tham chiếu giao dịch ngoài (ví dụ: mã giao dịch ngân hàng hoặc mã giao dịch VNPay), nullable.
- `paid_at` (DATETIME): Thời điểm thanh toán thành công, nullable.
- `note` (VARCHAR(500)): Ghi chú giao dịch.
- `created_at` / `updated_at`: Thời gian khởi tạo và cập nhật tự động.
- *Lưu ý*: Không có cột `active` hay `deleted_at` vì lịch sử thanh toán là bất biến, không được phép xóa (soft-delete).

## 3. Đặc tả API
### 3.1. Xác nhận thanh toán tại quầy
- **URL**: `POST /api/v1/payments/counter-confirm`
- **Quyền truy cập**: `ADMIN`, `STAFF`
- **Request Body**:
  ```json
  {
    "bookingId": "uuid-here",
    "method": "CASH", // hoặc BANK_TRANSFER
    "amount": 250000.00,
    "transactionRef": "TX123456", // tùy chọn
    "note": "Xác nhận thanh toán tiền mặt tại quầy" // tùy chọn
  }
  ```
- **Response**: Trả về `201 Created` kèm thông tin `PaymentResponse` chi tiết.

### 3.2. Khởi tạo thanh toán trực tuyến (Mock VNPay)
- **URL**: `POST /api/v1/payments/vnpay/create`
- **Quyền truy cập**: `ADMIN`, `STAFF`
- **Request Body**:
  ```json
  {
    "bookingId": "uuid-here"
  }
  ```
- **Response**: Trả về `201 Created` kèm URL thanh toán sandbox mock:
  ```json
  {
    "paymentId": "payment-uuid",
    "paymentUrl": "https://sandbox.vnpayment.vn/paymentv2/vpcpay.html?...",
    "paymentCode": "PAY-20260522-0001",
    "status": "PENDING"
  }
  ```

### 3.3. Tra cứu lịch sử thanh toán
- **URL**: `GET /api/v1/payments`
- **Quyền truy cập**: `ADMIN`, `STAFF`
- **Query Params**:
  - `page`, `size` (phân trang)
  - `keyword` (tìm kiếm theo mã thanh toán, mã booking, tên/SĐT khách hàng, mã tham chiếu)
  - `bookingId`, `method`, `provider`, `status`
  - `createdDateFrom`, `createdDateTo`
- **Response**: Trả về danh sách phân trang sắp xếp mặc định theo `createdAt DESC`.

## 4. Các Quy tắc Nghiệp vụ Đặc thù (Business Rules)
1. **Counter Payment Rules**:
   - Phương thức bắt buộc phải là `CASH` hoặc `BANK_TRANSFER`.
   - Các trường tự động gán: `provider = COUNTER`, `status = SUCCESS`, `paidAt = LocalDateTime.now()`.
2. **Booking Protection Rules**:
   - Từ chối thanh toán (ném lỗi `BOOKING_NOT_PAYABLE` hoặc `PAYMENT_ALREADY_SUCCESS`) nếu Booking có trạng thái `CANCELLED`, `EXPIRED`, hoặc đã `PAID`.
3. **TripSeat Protection Rules**:
   - Chỉ chuyển trạng thái ghế từ `HOLDING` -> `BOOKED`.
   - Không được chạm vào các ghế có trạng thái `AVAILABLE`, `BLOCKED`, `BOOKED`.
