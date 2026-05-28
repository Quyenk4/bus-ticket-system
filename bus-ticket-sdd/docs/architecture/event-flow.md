# 🔄 Luồng Sự kiện (Event Flow)

Tài liệu này mô tả vòng đời của các đối tượng chính và các luồng nghiệp vụ quan trọng.

---

## 1. Vòng đời Giữ ghế (Seat Hold Lifecycle)

Luồng xử lý khi khách hàng chọn ghế:

1. **Trigger**: Người dùng click chọn ghế trên UI.
2. **State Transition**: `AVAILABLE` → `HELD`.
3. **Validation**: 
   - Ghế phải đang ở trạng thái `AVAILABLE`.
   - User chưa vượt quá giới hạn giữ ghế (VD: 5 ghế).
4. **Concurrency**: Sử dụng Pessimistic Lock hoặc Optimistic Lock tùy trường hợp (Xem `database.md`).
5. **Rollback**: Nếu giữ ghế thất bại, trả về lỗi `SEAT_ALREADY_HELD`.
6. **Expiration**: Tự động release sau 10 phút nếu không thanh toán.

---

## 2. Vòng đời Đặt vé (Booking Lifecycle)

Luồng từ lúc tạo booking đến khi hoàn tất:

1. **Trigger**: Người dùng nhấn "Xác nhận đặt vé".
2. **State Transition**: `PENDING` → `PAID` hoặc `CANCELLED`.
3. **Validation**:
   - Các ghế tương ứng phải đang ở trạng thái `HELD` bởi chính user đó.
   - Chuyến xe chưa khởi hành.
4. **Concurrency**: Khóa bản ghi Booking để tránh update trùng lặp.

---

## 3. Luồng Thanh toán (Payment Lifecycle)

1. **Trigger**: Hệ thống nhận webhook/callback từ cổng thanh toán.
2. **State Transition**: `PAID` (Thành công) hoặc `FAILED` (Thất bại).
3. **Validation**:
   - Kiểm tra `idempotency_key` để tránh xử lý thanh toán trùng.
   - Kiểm tra số tiền khớp với booking.
4. **Consistency**: Sau khi thanh toán thành công, ghế chuyển từ `HELD` → `BOOKED`.

---

## 4. Luồng Đặt vé tại quầy (Counter Booking Flow)

1. **Actor**: Nhân viên phòng vé (Staff).
2. **Flow**: Chọn ghế → Nhập thông tin khách → Thu tiền mặt → Xác nhận.
3. **State Transition**: `AVAILABLE` → `BOOKED` (nhảy cóc qua HELD nếu thanh toán ngay).
4. **Synchronization**: Phải đồng bộ thời gian thực với Online booking để tránh tranh chấp ghế.

---

## 5. Luồng Lên xe (Driver Boarding/Check-in Flow)

1. **Actor**: Tài xế (Driver).
2. **Flow**: Quét QR code trên vé khách hàng.
3. **Validation**:
   - Vé phải ở trạng thái `PAID`.
   - Đúng chuyến xe, đúng ngày giờ.
4. **State Transition**: `BOARDED` (Khách đã lên xe).
