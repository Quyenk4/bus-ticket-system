# Test Plan

## Chiến lược kiểm thử

1. **Validation Testing**:
   - Kiểm tra API tạo chuyến xe không thành công khi đưa vào dữ liệu thời gian quá khứ, giá vé âm.
   - Xe khách hoặc Tuyến đường đang bị soft-delete (active=false) -> Quăng lỗi HTTP 400.

2. **Business Logic Testing**:
   - Khởi tạo thành công chuyến xe `Trip` và kiểm tra database xem liệu 40 bản ghi `TripSeat` tương ứng (nếu xe 40 chỗ) có được sinh ra chính xác không.
   - Thử sửa đổi xe khác cho Trip -> Kiểm tra xem 40 ghế cũ có bị xóa và sinh lại bộ ghế mới không.
   - Check Overlap: Tạo Trip 1 chạy từ 10h-12h. Tạo Trip 2 dùng cùng Xe hoặc Tài xế chạy từ 11h-13h -> Sẽ bị văng lỗi.

3. **Role-Based Testing**:
   - Token ADMIN: Có thể thực thi POST, PUT, PATCH.
   - Token STAFF: Có thể thực thi GET nhưng bị chặn (403 Forbidden) khi POST/PUT/PATCH.

4. **Integration Testing**:
   - Đảm bảo khi Status chuyển sang `RUNNING`, cờ `driver.available` bật thành `false`.
