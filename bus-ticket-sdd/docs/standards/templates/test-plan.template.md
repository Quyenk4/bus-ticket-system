# 🧪 Test Plan: Seat Holding

---

## 1. Test Cases

| ID | Scenario | Input | Expected Result | Priority |
|----|----------|-------|-----------------|----------|
| TC-01 | Giữ ghế trống thành công | Ghế A01 (AVAILABLE) | Ghế chuyển sang `HELD`, có `expires_at`, lưu `held_by_session_id` | P0 |
| TC-02 | Giữ ghế đã bị người khác giữ | Ghế A01 (HELD - khác session) | Trả về `409 Conflict`, errorCode `SEAT_HELD` | P0 |
| TC-03 | Giữ ghế đã đặt | Ghế A01 (BOOKED) | Trả về `409 Conflict`, errorCode `SEAT_BOOKED` | P0 |
| TC-04 | Giữ quá số ghế quy định | 6 ghế | Trả về `400 Bad Request`, errorCode `VALIDATION_ERROR` | P1 |
| TC-05 | Hủy giữ ghế thành công | Ghế A01 (HELD - cùng session) | Ghế chuyển về `AVAILABLE` | P0 |
| TC-06 | Hủy giữ ghế của người khác | Ghế A01 (HELD - khác session) | Trả về `403 Forbidden` | P0 |

---

## 2. Edge Cases (Trường hợp biên)

### Double Booking
- **Mô tả:** 2 user cùng giữ 1 ghế tại cùng thời điểm  
- **Kỳ vọng:**  
  - Chỉ 1 request thành công  
  - Request còn lại nhận `409 Conflict`  

---

### Refresh Page
- **Mô tả:** User reload trang khi đang giữ ghế  
- **Kỳ vọng:**  
  - Hệ thống nhận diện qua `held_by_session_id`  
  - Ghế vẫn hiển thị là của user  
  - Countdown tiếp tục đúng thời gian  

---

### Hết hạn (Timeout)
- **Mô tả:** Sau 10 phút giữ ghế  
- **Kỳ vọng:**  
  - Ghế tự động chuyển về `AVAILABLE`  
  - Không còn `held_by_session_id`  

---

### Release trước khi timeout
- **Mô tả:** User bỏ chọn ghế  
- **Kỳ vọng:**  
  - Ghế chuyển về `AVAILABLE` ngay lập tức  
  - Không cần chờ scheduler  

---

## 3. Performance Test

- Giả lập **50 request đồng thời** giữ ghế trên cùng chuyến xe  
- Kỳ vọng:
  - Không xảy ra double booking  
  - Response time < **500ms**  
  - Không lỗi transaction  

---

## 4. Concurrency Test

- Test nhiều user giữ cùng 1 ghế:
  - Kỳ vọng:
    - Chỉ 1 user giữ thành công  
    - Các user khác nhận lỗi `409`  

- Test nhiều user giữ nhiều ghế:
  - Không ảnh hưởng lẫn nhau  
  - Dữ liệu nhất quán  

---