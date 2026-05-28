# 🏗️ Danh sách các Module Hệ thống (System Modules)

Hệ thống quản lý bán vé xe khách **GÔN Express** được tổ chức thành các module cốt lõi, mỗi module chịu trách nhiệm cho một miền nghiệp vụ (domain) riêng biệt.

Các module tương tác với nhau thông qua các interface rõ ràng.  
Trong đó, **Booking & Seat là module trung tâm (core domain)** điều phối luồng nghiệp vụ chính.

---

## 1. Module Quản lý Định danh & Quyền truy cập (IAM)

**Mô tả:**  
Quản lý người dùng, xác thực và phân quyền trên toàn hệ thống.

**Trách nhiệm chính:**
- Đăng ký và quản lý người dùng (Khách hàng, Nhân viên, Tài xế, Quản trị viên)
- Xác thực (Login/Logout) sử dụng JWT (JSON Web Token)
- Phân quyền theo vai trò (RBAC)
- Bảo vệ các API và tài nguyên hệ thống

---

## 2. Module Quản lý Tài nguyên (Inventory)

**Mô tả:**  
Quản lý các tài nguyên vật lý của hệ thống.

**Trách nhiệm chính:**
- Quản lý xe (Bus)
- Định nghĩa sơ đồ ghế cố định cho xe giường nằm (Seat Layout)
- Cấu hình số lượng và vị trí ghế

---

## 3. Module Quản lý Lịch trình (Schedule)

**Mô tả:**  
Quản lý tuyến đường, trạm dừng và lịch chạy xe.

**Trách nhiệm chính:**
- Quản lý tuyến xe (Route)
- Quản lý điểm đón/trả (Pickup/Drop-off Point) với:
  - Latitude
  - Longitude (phục vụ tích hợp Google Maps)
- Tạo và quản lý chuyến xe (Trip)
- Thiết lập chính sách giá (Pricing: ngày thường, ngày lễ)

---

## 4. Module Giữ chỗ & Đặt vé (Booking & Seat) ⭐ Core

**Mô tả:**  
Xử lý toàn bộ vòng đời của ghế và đơn đặt vé.

**Trách nhiệm chính:**
- Theo dõi trạng thái ghế theo thời gian thực:
  - Available (Trống)
  - Holding (Đang giữ)
  - Booked (Đã bán)
- Cơ chế giữ ghế tạm thời (Seat Holding):
  - Tự động hết hạn qua `expires_at`
- Tạo đơn đặt vé (Booking) cho:
  - Khách online
  - Khách tại quầy
- Phát hành vé điện tử và mã QR
- Đảm bảo tính nhất quán dữ liệu:
  - Sử dụng **Optimistic Locking (version column)** để tránh double booking

---

## 5. Module Thanh toán (Payment)

**Mô tả:**  
Xử lý các giao dịch thanh toán và tích hợp cổng thanh toán.

**Trách nhiệm chính:**
- Tích hợp cổng thanh toán (VNPAY)
- Xử lý callback từ cổng thanh toán
- Cập nhật trạng thái thanh toán cho Booking
- Đảm bảo **idempotent transaction** (tránh thanh toán trùng)
- Xử lý hoàn tiền (Refund)

---

## 6. Module Vận hành & Phân tích (Operations & Analytics)

**Mô tả:**  
Hỗ trợ vận hành và cung cấp báo cáo cho hệ thống.

**Trách nhiệm chính:**
- Dashboard cho tài xế:
  - Quét mã QR
  - Xác nhận hành khách lên xe
- Quản lý danh sách hành khách (Manifest)
- Báo cáo:
  - Doanh thu
  - Số vé bán
  - Tỷ lệ lấp đầy chuyến xe