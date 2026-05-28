# Specification (Tài liệu Thiết kế kỹ thuật)

## 1. Entities & Database
Module bổ sung 2 bảng trong DB: `trips` và `trip_seats`.

### Trip
- `id` (UUID): Khóa chính
- `code` (String): Mã chuyến xe, Unique
- `route_id` (UUID): FK -> Route
- `bus_id` (UUID): FK -> Bus
- `driver_id` (UUID): FK -> Driver
- `departure_time` (LocalDateTime): Thời gian xuất phát
- `estimated_arrival_time` (LocalDateTime): Dự kiến đến
- `ticket_price` (Long): Giá vé mặc định
- `status` (Enum TripStatus): Trạng thái chuyến
- `active` (Boolean): Trạng thái soft delete
- `deleted_at`, `created_at`, `updated_at`: Audit fields

### TripSeat (Snapshot từ BusSeat)
- `id` (UUID)
- `trip_id` (UUID)
- `bus_seat_id` (UUID)
- `seat_number` (String)
- `seat_type` (Enum SeatType)
- `floor_no`, `row_index`, `column_index`: Vị trí ghế
- `status` (Enum TripSeatStatus)
- `price` (Long): Giá ghế
- `active`, `deleted_at`, `created_at`, `updated_at`

## 2. Status Enums
- **TripStatus**: `SCHEDULED`, `BOARDING`, `RUNNING`, `COMPLETED`, `CANCELLED`
- **TripSeatStatus**: `AVAILABLE`, `HOLDING`, `BOOKED`, `BLOCKED`

## 3. Business Rules 
- **Time Check**: Departure phải ở tương lai. Arrival phải sau Departure.
- **Overlap Check**: Tài xế và Xe khách không được vướng lịch với các chuyến khác ở trạng thái SCHEDULED, BOARDING, RUNNING có khoảng thời gian chạy trùng lặp.
- **State Transition Rule**: Chỉ cho phép update khi `TripStatus == SCHEDULED`. Cho phép chuyển: `SCHEDULED -> BOARDING`, `BOARDING -> RUNNING` v.v. Không được tùy tiện bỏ qua trạng thái.
- **Seat Snapshot**: Thay vì liên kết thẳng vào BusSeat, quá trình đặt vé sẽ tương tác với `TripSeat` (được copy nguyên trạng vị trí từ BusSeat ngay khi tạo Trip).

## 4. API Endpoints
- `GET /api/v1/trips`
- `GET /api/v1/trips/{id}`
- `POST /api/v1/trips`
- `PUT /api/v1/trips/{id}`
- `PATCH /api/v1/trips/{id}/status`
- `PATCH /api/v1/trips/{id}/active`
- `GET /api/v1/trips/{id}/seats`
