# 🙋 Self-Review Report

---

## 1. Thông tin chung

- **Tính năng:** Seat Holding  
- **Người thực hiện:** [Tên bạn]  
- **Phần trăm hoàn thành:** 100%  

---

## 2. Danh sách file đã chỉnh sửa/tạo mới

- `src/main/java/.../SeatHoldingService.java`  
- `src/main/java/.../SeatController.java`  
- `src/main/java/.../TripSeatRepository.java`  
- `src/main/resources/db/migration/V3__add_seat_holding.sql`  
- `src/frontend/src/components/SeatMap.tsx`  
- `src/frontend/src/hooks/useSeatPolling.ts`  

---

## 3. Tự đánh giá chất lượng

- **Độ sạch của Code:** A  
  - Tách layer rõ ràng (Controller → Service → Repository)  
  - Áp dụng DTO, không expose Entity trực tiếp  
  - Đặt tên biến theo chuẩn camelCase  

- **Xử lý lỗi:**  
  - Đã handle:
    - Ghế đã bị giữ / đã đặt  
    - Validation input  
    - Optimistic locking conflict  
  - Trả về đúng HTTP Status Code + errorCode  

- **Hiệu năng:**  
  - Query đơn giản, có index theo `trip_id`  
  - Không có N+1 problem  
  - Đáp ứng tốt với nhiều request đồng thời  

---

## 4. Ghi chú cho Reviewer

- Đã sử dụng **Optimistic Locking (`@Version`)** để tránh double booking  
- Background Job:
  - Giải phóng ghế hết hạn mỗi **1 phút**  
- Sử dụng `held_by_session_id` để phân biệt ghế của user  
- Frontend:
  - Polling mỗi **30–60s** để đồng bộ trạng thái ghế  
  - UI ghế dùng Tailwind (`blue-600`, mapping màu rõ ràng)  

---