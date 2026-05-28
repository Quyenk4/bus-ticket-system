# 📊 Feature Implementation Report: Seat Holding

---

## 1. Kết quả đạt được (Results Summary)

- [x] Hoàn thành toàn bộ yêu cầu trong Spec Pack  
- [x] Triển khai thành công cơ chế giữ ghế (Seat Holding) trong 10 phút  
- [x] Xử lý thành công concurrency bằng Optimistic Locking  
- [x] Tự động release ghế bằng Scheduler  
- [x] Tính năng hoạt động ổn định trên môi trường Local/Staging  

---

## 2. API đã thực hiện

| Method | Endpoint | Mô tả | Trạng thái |
|--------|----------|------|------------|
| POST | `/api/seats/hold` | Giữ ghế tạm thời | ✅ Xong |
| DELETE | `/api/seats/hold` | Hủy giữ ghế | ✅ Xong |
| GET | `/api/seats?tripId=` | Lấy danh sách ghế theo chuyến | ✅ Xong |

---

## 3. Hình ảnh minh họa (Screenshots/Recordings)

> - Giao diện sơ đồ ghế (AVAILABLE / HELD / BOOKED)  
> - Countdown thời gian giữ ghế  
> - Thông báo khi giữ ghế thất bại (Conflict)  

---

## 4. Khó khăn & Vấn đề (Difficulties)

- **Race condition khi nhiều user giữ cùng 1 ghế**
  - Giải pháp: Áp dụng **Optimistic Locking (`version`)**

- **Ghế bị treo khi user thoát giữa chừng**
  - Giải pháp: Dùng **Scheduler** kiểm tra `expires_at`

- **Mất đồng bộ UI (user A thấy ghế trống nhưng thực tế đã bị giữ)**
  - Giải pháp: Implement **Polling mỗi 30–60s**

---

## 5. Hướng phát triển tiếp theo (Next Steps)

- [ ] Tích hợp bước **Booking + Payment** sau khi giữ ghế  
- [ ] Giới hạn số ghế giữ tối đa theo user/session  
- [ ] Thêm log/audit lịch sử giữ ghế  
- [ ] Tối ưu hiệu năng khi số lượng request lớn  

---