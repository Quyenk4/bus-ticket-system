# Dữ liệu Kiểm thử (Test Data)
# Mã Yêu cầu: BT-TICKET-001-FE - Quản lý Vé Xe phía Frontend

Tài liệu này tổng hợp danh mục dữ liệu mẫu (mockup/test data) được sử dụng để giả lập phản hồi của API và phục vụ cho hoạt động kiểm thử thủ công phân hệ Quản lý Vé Xe điện tử.

---

## 1. Dữ liệu Mẫu Tuyến đường & Chuyến xe (Trips & Routes Data)

Các vé xe liên đới trực tiếp đến các thực thể Tuyến đường và Chuyến xe đang vận hành dưới đây:

| Mã Chuyến (tripCode) | Tuyến đường (routeName) | Thời gian chạy (departureTime) | Biển số xe (licensePlate) | Tài xế (driverName) |
| :--- | :--- | :--- | :--- | :--- |
| **TRIP-HN-HP-101** | Hà Nội ⇄ Hải Phòng | 2026-05-23T08:00:00 | 29B-999.88 | Nguyễn Văn A |
| **TRIP-SG-DL-202** | Sài Gòn ⇄ Đà Lạt | 2026-05-23T22:30:00 | 49A-777.66 | Trần Văn B |
| **TRIP-DN-NT-303** | Đà Nẵng ⇄ Nha Trang | 2026-05-24T14:15:00 | 43B-555.44 | Lê Hoàng C |

---

## 2. Dữ liệu Mẫu Đặt vé (Bookings Data)

Bảng dưới đây mô tả các trạng thái Đặt vé dùng để kiểm tra tính năng hiển thị vé và nút idempotent Phát hành lại vé:

| Mã Booking (code) | ID tham chiếu (bookingId) | Trạng thái (status) | Tổng tiền | Số ghế đặt | Tên khách hàng |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **BK-9988-77** | `b1a2c3d4-e5f6-7a8b-9c0d-1e2f3a4b5c6d` | `PAID` (Đã thanh toán) | 480,000đ | `A12`, `A14` | Phạm Minh Long |
| **BK-5566-44** | `f1e2d3c4-b5a6-9f8e-7d6c-5b4a3f2e1d0c` | `PENDING_PAYMENT` | 250,000đ | `B3` | Nguyễn Hoàng Nam |
| **BK-1122-33** | `a1b2c3d4-9f8e-7d6c-5b4a-3f2e1d0c9b8a` | `PAID` (Đã thanh toán) | 350,000đ | `A5` | Vũ Thị Lan |

---

## 3. Dữ liệu Mẫu Vé xe điện tử (Tickets Data)

Danh sách các vé xe điện tử giả lập phản hồi từ API `GET /api/v1/tickets` và `GET /api/v1/tickets/:id`:

### Vé 1: Trạng thái ISSUED (Mới phát hành)
```json
{
  "id": "t1-uuid-issued-9988",
  "code": "TK-HN-009988",
  "bookingId": "b1a2c3d4-e5f6-7a8b-9c0d-1e2f3a4b5c6d",
  "bookingCode": "BK-9988-77",
  "seatNumber": "A12",
  "passengerName": "Phạm Minh Long",
  "passengerPhone": "0912345678",
  "price": 240000.0,
  "status": "ISSUED",
  "issuedAt": "2026-05-22T10:00:00",
  "routeName": "Hà Nội ⇄ Hải Phòng",
  "tripCode": "TRIP-HN-HP-101",
  "departureTime": "2026-05-23T08:00:00",
  "estimatedArrivalTime": "2026-05-23T10:30:00",
  "busName": "Hải Âu Limousine",
  "licensePlate": "29B-999.88",
  "driverName": "Nguyễn Văn A",
  "qrCode": "BUS-TICKET-V1|TK-HN-009988|BK-9988-77|A12|Phạm Minh Long|0912345678|240000|ISSUED|2026-05-23T08:00:00|TRIP-HN-HP-101"
}
```

### Vé 2: Trạng thái CHECKED_IN (Đã soát vé lên xe)
```json
{
  "id": "t2-uuid-checkedin-5566",
  "code": "TK-SG-005566",
  "bookingId": "a1b2c3d4-9f8e-7d6c-5b4a-3f2e1d0c9b8a",
  "bookingCode": "BK-1122-33",
  "seatNumber": "A5",
  "passengerName": "Vũ Thị Lan",
  "passengerPhone": "0987654321",
  "price": 350000.0,
  "status": "CHECKED_IN",
  "issuedAt": "2026-05-21T14:30:00",
  "checkedInAt": "2026-05-22T15:20:00",
  "routeName": "Sài Gòn ⇄ Đà Lạt",
  "tripCode": "TRIP-SG-DL-202",
  "departureTime": "2026-05-23T22:30:00",
  "estimatedArrivalTime": "2026-05-24T06:30:00",
  "busName": "Phương Trang Sleeper",
  "licensePlate": "49A-777.66",
  "driverName": "Trần Văn B",
  "qrCode": "BUS-TICKET-V1|TK-SG-005566|BK-1122-33|A5|Vũ Thị Lan|0987654321|350000|CHECKED_IN|2026-05-23T22:30:00|TRIP-SG-DL-202"
}
```

### Vé 3: Trạng thái CANCELLED (Đã hủy vé)
```json
{
  "id": "t3-uuid-cancelled-1122",
  "code": "TK-DN-001122",
  "bookingId": "b1a2c3d4-e5f6-7a8b-9c0d-1e2f3a4b5c6d",
  "bookingCode": "BK-9988-77",
  "seatNumber": "A14",
  "passengerName": "Nguyễn Thị Thảo",
  "passengerPhone": "0905111222",
  "price": 240000.0,
  "status": "CANCELLED",
  "issuedAt": "2026-05-22T10:00:00",
  "cancelledAt": "2026-05-22T11:15:00",
  "routeName": "Hà Nội ⇄ Hải Phòng",
  "tripCode": "TRIP-HN-HP-101",
  "departureTime": "2026-05-23T08:00:00",
  "estimatedArrivalTime": "2026-05-23T10:30:00",
  "busName": "Hải Âu Limousine",
  "licensePlate": "29B-999.88",
  "driverName": "Nguyễn Văn A",
  "qrCode": "BUS-TICKET-V1|TK-DN-001122|BK-9988-77|A14|Nguyễn Thị Thảo|0905111222|240000|CANCELLED|2026-05-23T08:00:00|TRIP-HN-HP-101"
}
```
