# 🔍 Review Checklist: Seat Holding

---

## 1. Functional Compliance

- [ ] Đúng với Spec Pack (Business Rules, Flow)  
- [ ] Xử lý đúng các trạng thái ghế: `AVAILABLE`, `HELD`, `BOOKED`  
- [ ] Phân biệt đúng:
  - Ghế của mình (`held_by_session_id`)
  - Ghế của người khác  
- [ ] Logic tự động release ghế khi hết hạn hoạt động đúng  

---

## 2. Backend / API

- [ ] Đã có `@Valid` cho Request DTO  
- [ ] Validate đầy đủ:
  - `tripId` tồn tại  
  - `seatNumbers` hợp lệ (1–5 ghế)  
- [ ] Sử dụng đúng HTTP Status Code:
  - `200 OK`
  - `400 Bad Request`
  - `409 Conflict`
  - `403 Forbidden`
- [ ] API hoạt động đúng:
  - `POST /api/seats/hold`
  - `DELETE /api/seats/hold`
- [ ] Log đầy đủ:
  - `HOLD_SEAT_START`
  - `HOLD_SEAT_SUCCESS`
  - `HOLD_SEAT_CONFLICT`
  - `RELEASE_SEAT`

---

## 3. Concurrency & Safety ⭐

- [ ] Sử dụng **Optimistic Locking (`@Version`)**  
- [ ] Xử lý đúng exception:
  - `ObjectOptimisticLockingFailureException`  
- [ ] Update có điều kiện:
  - `WHERE status = 'AVAILABLE'`  
- [ ] `expires_at`:
  - Được set đúng (`now + 10 phút`)  
  - Dùng timezone UTC  
- [ ] Scheduler:
  - Chạy định kỳ  
  - Reset ghế hết hạn  

---

## 4. Frontend / UI

- [ ] Sử dụng đúng theme `blue-600`  
- [ ] Mapping màu ghế chính xác:
  - AVAILABLE  
  - HELD (của mình)  
  - HELD (người khác)  
  - BOOKED  
- [ ] Hiển thị countdown giữ ghế  
- [ ] Có polling (30–60s) để sync dữ liệu  
- [ ] Hiển thị lỗi rõ ràng khi conflict  
- [ ] Responsive trên mobile  

---

## 5. Security

- [ ] Xác thực bằng JWT (Authorization header)  
- [ ] Không cho user:
  - Hủy ghế của người khác  
  - Giữ ghế vượt quá giới hạn  
- [ ] Có rate limiting cho API giữ ghế  
- [ ] Validate input để tránh request sai  

---