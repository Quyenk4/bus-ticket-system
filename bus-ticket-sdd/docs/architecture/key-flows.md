# 🔄 Luồng Nghiệp vụ Chính (Key Flows)

Tài liệu này mô tả chi tiết các luồng nghiệp vụ cốt lõi của hệ thống GÔN Express.

Tất cả các luồng được thiết kế nhằm:
- Đảm bảo tính nhất quán dữ liệu (data consistency)
- Ngăn chặn đặt trùng ghế (double booking)
- Hỗ trợ cập nhật trạng thái ghế theo thời gian thực

---

## 1. Luồng Đặt vé Trực tuyến (Khách hàng)

1. **Tìm kiếm:**
   - Khách hàng nhập Điểm đi, Điểm đến, Ngày khởi hành

2. **Chọn Chuyến:**
   - Hệ thống hiển thị danh sách chuyến còn chỗ và giá vé

3. **Chọn Giường:**
   - Hiển thị sơ đồ giường (Tầng 1 & Tầng 2)
   - Khách chọn các ghế có trạng thái `AVAILABLE`

4. **Giữ chỗ Tạm thời (Seat Holding):**
   - Cập nhật trạng thái ghế → `HELD`
   - Thiết lập `expires_at` (mặc định 10 phút)
   - Áp dụng **Optimistic Locking (`version`)** để:
     - Ngăn chặn race condition
     - Đảm bảo chỉ 1 người giữ ghế tại 1 thời điểm

5. **Nhập Thông tin & Chọn điểm đón/trả:**
   - Chọn Pickup/Drop-off point (có Latitude/Longitude – tích hợp Google Maps)
   - Nhập thông tin cá nhân

6. **Khởi tạo Booking:**
   - Tạo bản ghi `Booking` với trạng thái `PENDING`

7. **Thanh toán:**
   - Redirect sang cổng thanh toán (VNPAY)

8. **Xử lý kết quả thanh toán:**
   - Hệ thống nhận callback từ VNPAY
   - Đảm bảo **idempotency** khi xử lý callback

   **Trường hợp thành công:**
   - Ghế → `BOOKED`
   - Booking → `PAID`
   - Sinh vé điện tử + mã QR

   **Trường hợp thất bại / hủy:**
   - Booking → `FAILED`
   - Ghế → `AVAILABLE`

9. **Hết hạn giữ ghế:**
   - Nếu quá `expires_at` mà chưa thanh toán:
     - Ghế tự động → `AVAILABLE`
     - Booking có thể bị hủy hoặc giữ trạng thái `EXPIRED`

---

## 2. Luồng Bán vé tại Quầy (Nhân viên)

1. **Tra cứu Chuyến:**
   - Nhân viên tìm chuyến theo yêu cầu khách

2. **Chọn Ghế:**
   - Chọn trực tiếp trên sơ đồ ghế

3. **Kiểm tra đồng thời:**
   - Áp dụng **Optimistic Locking (`version`)**
   - Đảm bảo không bị trùng ghế với người khác

4. **Nhập Thông tin:**
   - Nhập tên, số điện thoại khách

5. **Thanh toán ngay:**

   **Tiền mặt:**
   - Xác nhận thanh toán trực tiếp
   - Booking → `PAID`

   **Chuyển khoản/QR:**
   - Khách thanh toán
   - Nhân viên xác nhận thủ công hoặc qua hệ thống

6. **Cập nhật trạng thái:**
   - Ghế → `BOOKED`

7. **Xuất vé:**
   - In vé giấy hoặc gửi qua SMS/Zalo

---

## 3. Luồng Soát vé (Tài xế)

1. **Tiếp nhận Chuyến:**
   - Tài xế đăng nhập
   - Xem danh sách chuyến được phân công

2. **Danh sách Hành khách:**
   - Xem Manifest (danh sách đã đặt vé)

3. **Quét mã QR:**
   - Quét mã QR từ vé điện tử

4. **Xác thực vé:**
   - Kiểm tra:
     - Đúng chuyến
     - Đúng ngày
     - Vé hợp lệ
     - **Chưa được sử dụng trước đó**

5. **Xác nhận lên xe:**
   - Cập nhật trạng thái → `BOARDED`

6. **Soát vé thủ công:**
   - Tìm theo:
     - Số điện thoại
     - Mã vé
   - Xác nhận lên xe nếu hợp lệ