# Review Checklist

Dành cho người kiểm tra chéo (Reviewer):

- [ ] `Trip` entity đã có đầy đủ các relation sang `Route`, `Bus`, `Driver` chưa?
- [ ] `TripSeat` có copy đủ field cần thiết như `seatNumber`, `seatType` thay vì chỉ trỏ Foreign Key chưa?
- [ ] Logic Overlap check đã trừ ra các chuyến `CANCELLED`, `COMPLETED` và `active=false` chưa?
- [ ] Phân quyền ADMIN có thể ghi, còn STAFF chỉ có quyền đọc `GET` chưa?
- [ ] Code có tránh việc truy cập `.isActive()` bị sai kiểu với Boolean Object chưa (Sử dụng `Boolean.FALSE.equals()`)?
- [ ] `Trip.price` có gán thành công xuống `TripSeat.price` không?
- [ ] Việc thay đổi Trạng thái chuyến đi (`TripStatus`) có cập nhật cờ `Available` của tài xế không?
