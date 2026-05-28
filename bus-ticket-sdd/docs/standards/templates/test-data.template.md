# 💾 Test Data: Seat Booking & Seat Holding

---

## 1. Dữ liệu mẫu (Sample Data)

### 🔹 Users
| Username        | Role      | Password    |
| :-------------- | :-------- | :---------- |
| customer_test   | CUSTOMER  | password123 |
| staff_test      | STAFF     | password123 |

---

### 🔹 Trips (Chuyến xe)

- **ID:** `trip-001`  
- **Route:** Đà Nẵng → Quy Nhơn  
- **Bus:** Xe giường nằm 40 chỗ (`bus-40-01`)  
- **Departure Time:** `2024-06-01 08:00:00`  
- **Price:** `300000` (VND)  

---

### 🔹 Seats (Ghế)

- **Tầng 1:** `A01` → `A10`  
- **Tầng 2:** `B01` → `B10`  

- **Trạng thái ban đầu:**  
  - Tất cả ghế: `AVAILABLE`  
  - `expires_at`: `NULL`  
  - `version`: `0`  

---

## 2. Kết quả DB mong đợi (Expected DB State)

### 🔹 Sau khi thực hiện giữ ghế (HOLD) A01

**Bảng `trip_seats`:**
- `seat_number`: `A01`  
- `status`: `HELD`  
- `held_by`: `customer_test` (hoặc session_id)  
- `expires_at`: `[CURRENT_TIMESTAMP] + INTERVAL 10 MINUTE`  
- `version`: `1` *(tăng từ 0 → 1)*  

---

### 🔹 Sau khi thanh toán thành công

**Bảng `bookings`:**
- Tạo mới 1 bản ghi:
  - `trip_id`: `trip-001`  
  - `user`: `customer_test`  
  - `status`: `PAID`  
  - `total_amount`: `300000`  

**Bảng `payments`:**
- Tạo mới 1 bản ghi:
  - `booking_id`: `[FK tới bookings]`  
  - `method`: `VNPAY`  
  - `status`: `SUCCESS`  

**Bảng `trip_seats`:**
- `seat_number`: `A01`  
- `status`: `BOOKED`  
- `expires_at`: `NULL`  
- `version`: `2` *(tăng tiếp từ 1 → 2)*  

---

### 🔹 Sau khi hết hạn giữ ghế (Timeout)

**Trường hợp không thanh toán:**

**Bảng `trip_seats`:**
- `status`: `AVAILABLE`  
- `held_by`: `NULL`  
- `expires_at`: `NULL`  
- `version`: tăng thêm 1  

---

## 3. SQL Cleanup Script

```sql
-- Xóa dữ liệu payment liên quan
DELETE FROM payments 
WHERE booking_id IN (
    SELECT id FROM bookings WHERE trip_id = 'trip-001'
);

-- Xóa bookings
DELETE FROM bookings 
WHERE trip_id = 'trip-001';

-- Reset trạng thái ghế
UPDATE trip_seats 
SET 
    status = 'AVAILABLE',
    held_by = NULL,
    expires_at = NULL,
    version = 0
WHERE trip_id = 'trip-001';