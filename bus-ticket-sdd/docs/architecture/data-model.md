# 🗄️ Data Model - Hệ thống bán vé xe khách đa kênh (Online & Counter)

---

## 🎯 Mục tiêu thiết kế

- Hỗ trợ bán vé **đa kênh (Online & Counter)**
- Ngăn chặn **double booking**
- Đảm bảo **xử lý đồng thời (concurrency)**
- Hỗ trợ **Google Maps (lat/long)**
- Đảm bảo **data consistency**

---

## 1. Danh sách thực thể (Entities)

### 1.1 Station (Điểm dừng / Bến xe)
- id: UUID (PK)
- name: String
- address: String
- latitude: Decimal
- longitude: Decimal
- created_at: Timestamp
- updated_at: Timestamp

---

### 1.2 Route (Tuyến đường)
- id: UUID (PK)
- departure_station_id: FK → Station.id
- arrival_station_id: FK → Station.id
- distance_km: Decimal
- duration_minutes: Integer
- created_at: Timestamp
- updated_at: Timestamp

---

### 1.3 Bus (Xe khách)
- id: UUID (PK)
- license_plate: String (Unique)
- total_seats: Integer
- bus_type: Enum (STANDARD, LIMOUSINE)
- status: Enum (ACTIVE, MAINTENANCE)
- created_at: Timestamp
- updated_at: Timestamp

---

### 1.4 Trip (Chuyến xe)
- id: UUID (PK)
- route_id: FK → Route.id
- bus_id: FK → Bus.id
- departure_time: Timestamp
- arrival_time: Timestamp
- base_price: Decimal
- status: Enum (SCHEDULED, DEPARTED, COMPLETED, CANCELLED)
- created_at: Timestamp
- updated_at: Timestamp

---

### 1.5 TripSeat (Ghế theo chuyến) ⭐ CORE
- id: UUID (PK)
- trip_id: FK → Trip.id
- seat_number: String (A01, B05)
- floor: Integer (1 hoặc 2)

- status: Enum
  - AVAILABLE
  - HELD
  - BOOKED

- held_by_session_id: String (Nullable)
- held_by_user_id: FK → User.id (Nullable)

- expires_at: Timestamp (Nullable)
- version: Integer (Optimistic Locking)

- created_at: Timestamp
- updated_at: Timestamp

**Ràng buộc:**
- UNIQUE(trip_id, seat_number)

---

### 1.6 Booking (Đơn đặt vé) ⭐ MULTI-CHANNEL
- id: UUID (PK)
- trip_id: FK → Trip.id

- customer_id: FK → User.id (Nullable)
- customer_name: String
- customer_phone: String

- channel: Enum
  - ONLINE
  - COUNTER

- staff_id: FK → User.id (Nullable)

- total_amount: Decimal

#### Thông tin đón / trả (Google Maps)
- pickup_point: String
- pickup_latitude: Decimal
- pickup_longitude: Decimal

- dropoff_point: String
- dropoff_latitude: Decimal
- dropoff_longitude: Decimal

- status: Enum
  - PENDING
  - PAID
  - FAILED
  - CANCELLED
  - EXPIRED

- created_at: Timestamp

---

### 1.7 BookingSeat (Mapping Booking - Ghế)
- booking_id: FK → Booking.id
- trip_seat_id: FK → TripSeat.id
- price: Decimal

**PK:**
- (booking_id, trip_seat_id)

---

### 1.8 Payment (Thanh toán) ⭐ MULTI-METHOD
- id: UUID (PK)
- booking_id: FK → Booking.id

- payment_method: Enum
  - VNPAY
  - CASH
  - BANK_TRANSFER

- transaction_id: String
- idempotency_key: String (Unique)

- amount: Decimal

- status: Enum
  - SUCCESS
  - FAILED
  - REFUNDED

- completed_at: Timestamp
- created_at: Timestamp

---

## 2. Quan hệ chính (Relationships)

- Route: 1 → N Trip
- Bus: 1 → N Trip
- Trip: 1 → N TripSeat
- Trip: 1 → N Booking
- Booking: N → N TripSeat (qua BookingSeat)
- Booking: 1 → 1 Payment

---

## 3. Logic Đa kênh (Multi-channel Logic)

### 3.1 Đồng bộ Online & Counter
- Cả 2 kênh đều phải gọi API:
  - POST /api/seats/hold
- Không cho phép bypass hold

---

### 3.2 Xử lý tranh chấp (Race Condition)
- Sử dụng:
  - Optimistic Locking (@Version)
  - Điều kiện WHERE status = 'AVAILABLE'
- Kết quả:
  - 1 request thành công
  - request còn lại → 409 Conflict

---

### 3.3 Khác biệt giữa 2 kênh
- ONLINE:
  - Giữ ghế: 10 phút
  - Thanh toán: VNPAY
  - Người thao tác: Khách

- COUNTER:
  - Giữ ghế: linh hoạt
  - Thanh toán: CASH / chuyển khoản
  - Người thao tác: Nhân viên

---

### 3.4 Luồng Counter tối ưu
- AVAILABLE → HELD → BOOKED
- Không được bỏ qua bước HOLD

---

## 4. Logic an toàn dữ liệu

### 4.1 Chống Double Booking
- Update có điều kiện:
  - WHERE version = ?
  - AND status = 'AVAILABLE'

---

### 4.2 Seat Holding
- Khi chọn:
  - status = HELD
  - expires_at = now() + 10 phút

- Khi đọc:
  - Nếu hết hạn → coi là AVAILABLE

---

### 4.3 Background Job
- Chạy mỗi 1 phút:
  - Reset ghế hết hạn về AVAILABLE

---

### 4.4 Thanh toán an toàn
- Dùng:
  - transaction_id
  - idempotency_key

- Đảm bảo:
  - Không thanh toán trùng
  - Không xử lý callback nhiều lần

---

## 5. Kết luận

- Không bị double booking
- Đồng bộ Online & Counter
- Dễ mở rộng hệ thống
- Đúng nghiệp vụ thực tế