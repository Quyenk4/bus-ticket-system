# 02-spec.md: Đặc tả chi tiết thiết kế DB, API và Business Rules

## 1. Thiết kế Cơ sở Dữ liệu (Database Schema)
Bảng `tickets`:
- `id` (UUID): Khóa chính, tự sinh (UUID Generator).
- `code` (VARCHAR(50)): Mã vé duy nhất, định dạng `TICKET-YYYYMMDD-XXXX`, bắt buộc, unique index.
- `qr_code` (VARCHAR(200)): Chuỗi dữ liệu mã QR độc nhất, bắt buộc, unique index.
- `booking_id` (UUID): Khóa ngoại liên kết bảng `bookings`, bắt buộc.
- `booking_seat_id` (UUID): Khóa ngoại liên kết bảng `booking_seats`, bắt buộc, unique index (mỗi ghế trong 1 booking chỉ tương ứng tối đa 1 vé).
- `trip_id` (UUID): Khóa ngoại liên kết bảng `trips`, bắt buộc.
- `trip_seat_id` (UUID): Khóa ngoại liên kết bảng `trip_seats`, bắt buộc.
- `passenger_name` (VARCHAR(100)): Tên hành khách đi xe, sao chép từ booking, bắt buộc.
- `passenger_phone` (VARCHAR(20)): Số điện thoại hành khách đi xe, sao chép từ booking, nullable.
- `seat_number` (VARCHAR(10)): Số ghế đặt, sao chép từ booking, bắt buộc.
- `price` (DECIMAL(15,2)): Giá vé thực tế, sao chép từ booking seat, bắt buộc.
- `status` (VARCHAR(30)): Trạng thái vé (`ISSUED`, `CHECKED_IN`, `CANCELLED`), bắt buộc.
- `issued_at` (DATETIME): Thời điểm phát hành vé, bắt buộc.
- `checked_in_at` (DATETIME): Thời điểm soát vé, nullable.
- `cancelled_at` (DATETIME): Thời điểm hủy vé, nullable.
- `created_at` / `updated_at`: Thời gian khởi tạo và cập nhật tự động.
- *Lưu ý*: Không sử dụng cột `active` hay `deleted_at` nhằm bảo đảm tính toàn vẹn dữ liệu và lịch sử kế toán.

## 2. Đặc tả API
### 2.1. Tra cứu danh sách vé xe (ADMIN/STAFF)
- **URL**: `GET /api/v1/tickets`
- **Quyền truy cập**: `ADMIN`, `STAFF`
- **Query Params**:
  - `page`, `size` (phân trang)
  - `keyword` (mã vé, mã booking, tên/SĐT khách hàng, số ghế)
  - `bookingId`, `tripId`, `status`, `customerPhone`
  - `departureDateFrom`, `departureDateTo`
- **Response**: Trả về danh sách phân trang các vé xe, sắp xếp mặc định theo `issuedAt DESC, createdAt DESC`.

### 2.2. Tra cứu chi tiết vé theo ID (ADMIN/STAFF)
- **URL**: `GET /api/v1/tickets/{id}`
- **Quyền truy cập**: `ADMIN`, `STAFF`

### 2.3. Tra cứu vé theo Mã vé (ADMIN/STAFF/DRIVER)
- **URL**: `GET /api/v1/tickets/code/{code}`
- **Quyền truy cập**: `ADMIN`, `STAFF`, `DRIVER` (Tài xế dùng để tra cứu trước khi quét soát vé)

### 2.4. Soát vé (ADMIN/STAFF/DRIVER)
- **URL**: `PATCH /api/v1/tickets/{id}/check-in`
- **Quyền truy cập**: `ADMIN`, `STAFF`, `DRIVER`
- **Response**: Trả về thông tin vé đã check-in thành công.

### 2.5. Hủy vé xe (ADMIN/STAFF)
- **URL**: `PATCH /api/v1/tickets/{id}/cancel`
- **Quyền truy cập**: `ADMIN`, `STAFF` (Tài xế/DRIVER không được phép hủy vé)

## 3. Các Quy tắc Nghiệp vụ Đặc thù (Business Rules)
1. **Centralized Labels Mapper**:
   - `ISSUED` -> "Đã phát hành"
   - `CHECKED_IN` -> "Đã check-in"
   - `CANCELLED` -> "Đã hủy"
2. **Check-In Business Rule (Trip Status)**:
   - Trước khi thực hiện check-in, bắt buộc kiểm tra trạng thái chuyến xe (`TripStatus`).
   - Chỉ cho phép check-in nếu trạng thái chuyến xe là `BOARDING` hoặc `RUNNING`.
   - Ném ngoại lệ `TICKET_CHECK_IN_NOT_ALLOWED_BY_TRIP_STATUS` ("Chuyến xe hiện chưa cho phép check-in.") nếu trạng thái chuyến xe là `SCHEDULED`, `COMPLETED`, hoặc `CANCELLED`.
3. **Check-In Time Safety**:
   - Chỉ cho phép check-in trong khoảng thời gian từ `departureTime - 120 phút` trở đi.
   - Ném ngoại lệ `TICKET_CHECK_IN_TOO_EARLY` nếu check-in quá sớm.
4. **Cancelled Ticket Rule**:
   - Khi hủy vé xe (`CANCELLED`), KHÔNG tự động hoàn tiền giao dịch và KHÔNG tự động giải phóng ghế đặt.
5. **Retry-Safe Generation**:
   - Sử dụng vòng lặp kiểm tra sự tồn tại của mã `existsByCode` trước khi lưu vào DB để tránh xung đột mã vé dưới tải cao.
6. **QR Code Payload**:
   - Định dạng chuẩn: `TICKET:{ticketCode}:{bookingCode}:{tripCode}:{seatNumber}`.
