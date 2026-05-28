# 📋 Implementation Plan: Seat Holding

---

## 1. Mục tiêu (Goal)
Triển khai cơ chế **giữ ghế tạm thời (Seat Holding)** cho hệ thống đặt vé xe:

- Cho phép người dùng giữ ghế trong thời gian giới hạn (10 phút)
- Ngăn chặn tình trạng double booking
- Đảm bảo ghế tự động được giải phóng nếu không thanh toán
- Đảm bảo người dùng có thể nhận diện ghế mình đang giữ

---

## 2. Scope

### 🟢 Backend
- [ ] API giữ ghế: `POST /api/seats/hold`
- [ ] API hủy giữ ghế: `DELETE /api/seats/hold`
- [ ] API lấy trạng thái ghế theo chuyến
- [ ] Logic tự động release ghế khi hết hạn (`expires_at`)
- [ ] Xử lý concurrency bằng Optimistic Locking
- [ ] Scheduler job để cleanup ghế hết hạn

### 🔵 Frontend
- [ ] Hiển thị sơ đồ ghế theo trạng thái:
  - AVAILABLE
  - HELD (của mình)
  - HELD (của người khác)
  - BOOKED
- [ ] Countdown thời gian giữ ghế (10 phút)
- [ ] Gọi API giữ ghế khi user chọn ghế
- [ ] Gọi API hủy giữ ghế khi user bỏ chọn
- [ ] Polling mỗi 30s–60s để đồng bộ trạng thái ghế
- [ ] Hiển thị lỗi khi giữ ghế thất bại (conflict)

---

## 3. Business Rules ⭐

- Một ghế chỉ có thể ở 1 trong 3 trạng thái:
  - `AVAILABLE`
  - `HELD`
  - `BOOKED`

- Khi user giữ ghế:
  - Nếu ghế = AVAILABLE → chuyển sang HELD
  - Nếu ghế ≠ AVAILABLE → trả lỗi

- Khi giữ ghế:
  - Lưu `held_by_session_id` (hoặc `user_id`)
  - Lưu `expires_at = now + 10 phút`

- Phân biệt hiển thị:
  - HELD + cùng session/user → ghế của mình (màu xanh)
  - HELD + khác session/user → ghế bị giữ (màu vàng)

- Khi user bỏ chọn ghế:
  - Nếu đúng người giữ → chuyển về AVAILABLE ngay

- Ghế HELD sẽ:
  - Tự động chuyển về AVAILABLE nếu hết hạn (`expires_at`)
  - Chuyển sang BOOKED khi thanh toán thành công

---

## 4. Luồng xử lý (Flow)

### Giữ ghế
1. User chọn ghế  
2. Frontend gọi `POST /api/seats/hold`  
3. Backend:
   - Kiểm tra trạng thái
   - Kiểm tra session/user
   - Áp dụng optimistic locking
   - Update:
     - `status = HELD`
     - `held_by_session_id`
     - `expires_at`
4. Trả kết quả  

---

### Hủy giữ ghế
1. User bỏ chọn ghế  
2. Frontend gọi `DELETE /api/seats/hold`  
3. Backend:
   - Kiểm tra đúng người giữ
   - Update `status = AVAILABLE`
4. Trả kết quả  

---

### Đồng bộ trạng thái
- Frontend polling mỗi 30–60s gọi API lấy danh sách ghế
- Cập nhật lại UI theo trạng thái mới nhất

---

## 5. Checklist triển khai

### Database
- [ ] Bảng `trip_seats` có:
  - `status`
  - `version`
  - `expires_at`
  - `held_by_session_id` (hoặc `user_id`)

### Backend
- [ ] Implement `SeatHoldingService`
- [ ] Sử dụng `@Transactional`
- [ ] Áp dụng Optimistic Lock (`@Version`)
- [ ] Validate:
  - Không cho giữ ghế của người khác
- [ ] Handle exception:
  - `ObjectOptimisticLockingFailureException`
- [ ] Trả lỗi `409 Conflict` khi tranh chấp

### Scheduler
- [ ] Job chạy mỗi phút
- [ ] Reset ghế:
  - `status = AVAILABLE`
  - khi `expires_at < now()`

### Frontend
- [ ] UI dùng Tailwind (`blue-600`)
- [ ] Mapping màu:
  - Xanh lá → ghế của mình
  - Vàng → ghế người khác giữ
  - Xám → đã đặt
- [ ] Countdown timer
- [ ] Polling 30–60s

---

## 6. Rủi ro & Giải pháp (Risks & Solutions)

| Rủi ro | Giải pháp |
| :--- | :--- |
| **Double Booking** | Dùng Optimistic Lock (`version`) |
| **Ghế bị treo** | Scheduler reset theo `expires_at` |
| **Mất sync UI** | Polling mỗi 30–60s (không dùng WebSocket để giảm độ phức tạp) |
| **Spam giữ ghế** | Giới hạn số ghế giữ mỗi session/user |
| **User giữ ghế nhưng reload** | Dùng `held_by_session_id` để nhận diện |

---

## 7. Definition of Done (DoD)

- [ ] API hoạt động đúng:
  - Giữ ghế
  - Hủy giữ ghế
  - Conflict
- [ ] Không xảy ra double booking
- [ ] Ghế tự động release sau 10 phút
- [ ] User reload vẫn thấy ghế của mình
- [ ] UI hiển thị đúng trạng thái (mình vs người khác)
- [ ] Polling hoạt động ổn định
- [ ] Test concurrency (≥ 2 user)
- [ ] Log đầy đủ hành vi giữ/hủy ghế

---