# 📦 Specification Pack: Seat Holding

---

## 1. User Story

- **As a** Khách hàng  
- **I want to** chọn và giữ ghế giường nằm  
- **So that** tôi có thời gian hoàn tất thanh toán mà không bị người khác lấy mất ghế  

---

## 2. Main Flow

1. Khách chọn chuyến xe  
2. Hệ thống hiển thị sơ đồ ghế  
3. Khách chọn ghế trống  
4. Frontend gọi API giữ ghế  
5. Backend:
   - Kiểm tra trạng thái ghế
   - Nếu hợp lệ → chuyển sang `HELD`
6. Hệ thống trả về thời gian hết hạn  
7. UI hiển thị countdown  

---

## 3. Business Rules

### Trạng thái ghế
- `AVAILABLE`: Ghế trống  
- `HELD`: Ghế đang được giữ  
- `BOOKED`: Ghế đã thanh toán  

---

### Quy tắc giữ ghế

- Một user/session được giữ tối đa **5 ghế**
- Khi giữ ghế:
  - Lưu `held_by_session_id` hoặc `user_id`
  - Lưu `expires_at = now + 10 phút`

---

### Quy tắc hiển thị

- HELD + cùng session → ghế của mình (xanh lá)
- HELD + khác session → ghế người khác (vàng)

---

### Hết hạn

- Sau 10 phút:
  - `HELD → AVAILABLE`

---

## 4. API Specification

### 📥 Hold Seat

- **Endpoint:** `POST /api/seats/hold`
- **Auth:** Required (JWT)

#### Request
```json
{
  "tripId": "uuid-123",
  "seatNumbers": ["A01", "A02"]
}
```

### 📤 Response (Success)

- **Status:** `200 OK`

```json
{
  "success": true,
  "message": "Seats held successfully",
  "data": {
    "heldSeats": ["A01", "A02"],
    "expiresAt": "2026-05-20T10:30:00Z"
  }
}
```
### ❌ Response (Error - Conflict)

- **Status:** `409 Conflict`

```json
{
  "success": false,
  "message": "Seat already held or booked",
  "errorCode": "SEAT_NOT_AVAILABLE"
}
```
### ❌ Release Hold

- **Endpoint:** `DELETE /api/seats/hold`
- **Auth:** Required

#### Request
```json
{
  "tripId": "uuid-123",
  "seatNumbers": ["A01"]
}
```
#### Response
```json
{
  "success": true,
  "message": "Seat released successfully"
}
```
## 5. Validation Rules

- `tripId`: bắt buộc, phải tồn tại  
- `seatNumbers`:
  - Tối thiểu 1 ghế  
  - Tối đa 5 ghế  
- Ghế phải:
  - Tồn tại  
  - Thuộc chuyến xe  
  - Đang ở trạng thái `AVAILABLE`  

---

## 6. Database Impact

### Table: `trip_seats`

| Column | Description |
|--------|------------|
| status | AVAILABLE / HELD / BOOKED |
| version | dùng cho optimistic locking |
| expires_at | thời gian hết hạn giữ ghế |
| held_by_session_id | xác định ai đang giữ ghế |

---

### Update Logic

- Khi HOLD:
  - `status = HELD`
  - `expires_at = now + 10m`
  - `held_by_session_id = current_session`
  - `version = version + 1`

---

## 7. Error Handling

| Case | HTTP | Code |
|------|------|------|
| Ghế đã bị giữ | 409 | SEAT_HELD |
| Ghế đã đặt | 409 | SEAT_BOOKED |
| Sai dữ liệu | 400 | VALIDATION_ERROR |
| Không có quyền | 403 | FORBIDDEN |

---

## 8. UI Design Requirements

### Theme
- Clean & Modern  
- Primary: `blue-600`  

---

### Seat Mapping

| Trạng thái | Màu |
|-----------|-----|
| AVAILABLE | trắng + border |
| HELD (của mình) | xanh lá |
| HELD (người khác) | vàng |
| BOOKED | xám |

---

### UX Behavior

- Click ghế → gọi API giữ ghế  
- Click lại ghế → gọi API release  
- Hiển thị countdown 10 phút  
- Polling mỗi 30–60s để sync dữ liệu  