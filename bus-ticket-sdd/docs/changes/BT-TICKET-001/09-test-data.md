# 09-test-data.md: Dữ liệu kiểm thử hệ thống

## 1. Dữ liệu tài khoản người dùng và vai trò (User & Roles)
- **Tài khoản ADMIN**: `admin` / mật khẩu `admin123` (Quyền hạn: `ADMIN`)
- **Tài khoản STAFF**: `staff01` / mật khẩu `staff123` (Quyền hạn: `STAFF`)
- **Tài khoản DRIVER**: `driver01` / mật khẩu `driver123` (Quyền hạn: `DRIVER`)

## 2. Dữ liệu Chuyến đi thử nghiệm (Trips Data)
- **Trip A (Đang cho lên xe)**:
  - ID: `trip-uuid-001`
  - Mã chuyến xe: `TRIP-SGN-DAL-001`
  - Giờ xuất phát: `now + 60 phút` (Hợp lệ cho check-in)
  - Trạng thái chuyến: `BOARDING`
- **Trip B (Lên lịch chuẩn bị)**:
  - ID: `trip-uuid-002`
  - Mã chuyến xe: `TRIP-SGN-DAL-002`
  - Giờ xuất phát: `now + 180 phút` (Không hợp lệ check-in vì quá sớm)
  - Trạng thái chuyến: `SCHEDULED`

## 3. Dữ liệu Vé xe thử nghiệm (Tickets Data)
- **Vé 1 (Sẵn sàng check-in)**:
  - Mã vé: `TICKET-20260522-0001`
  - Trạng thái: `ISSUED`
  - Liên kết: Trip A
- **Vé 2 (Không cho phép check-in)**:
  - Mã vé: `TICKET-20260522-0002`
  - Trạng thái: `ISSUED`
  - Liên kết: Trip B
