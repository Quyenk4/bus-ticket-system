# Tài liệu 02 - REST API Specifications

Tất cả các API được đặt dưới tiền tố URL `/api/v1/driver-portal`. Yêu cầu xác thực JWT Token hợp lệ qua header `Authorization: Bearer <token>`.

---

## 1. Danh sách Điểm cuối (API Endpoints)

| STT | Phương thức | Điểm cuối | Phân quyền RBAC | Mô tả chức năng |
| :--- | :--- | :--- | :--- | :--- |
| 1 | `GET` | `/trips/today` | `ADMIN`, `STAFF`, `DRIVER` | Xem các chuyến xe hôm nay |
| 2 | `GET` | `/trips/upcoming` | `ADMIN`, `STAFF`, `DRIVER` | Xem các chuyến xe sắp tới |
| 3 | `GET` | `/trips/{tripId}` | `ADMIN`, `STAFF`, `DRIVER` | Xem chi tiết một chuyến xe |
| 4 | `GET` | `/trips/{tripId}/passengers` | `ADMIN`, `STAFF`, `DRIVER` | Xem danh sách hành khách Manifest |
| 5 | `GET` | `/trips/{tripId}/summary` | `ADMIN`, `STAFF`, `DRIVER` | Xem tổng quan chỉ số check-in chuyến xe |
| 6 | `PATCH` | `/trips/{tripId}/boarding` | `ADMIN`, `STAFF`, `DRIVER` | Chuyển trạng thái sang `BOARDING` (Đón khách) |
| 7 | `PATCH` | `/trips/{tripId}/running` | `ADMIN`, `STAFF`, `DRIVER` | Chuyển trạng thái sang `RUNNING` (Đang chạy) |
| 8 | `PATCH` | `/trips/{tripId}/completed` | `ADMIN`, `STAFF`, `DRIVER` | Chuyển trạng thái sang `COMPLETED` (Hoàn thành) |

---

## 2. Đặc tả dữ liệu phản hồi tiêu biểu (Typical DTO Structures)

### 2.1. DriverTripResponse
```json
{
  "tripId": "123e4567-e89b-12d3-a456-426614174000",
  "tripCode": "TRIP-20260523-001",
  "routeName": "Hà Nội - Hải Phòng",
  "departureStationName": "Bến xe Mỹ Đình",
  "arrivalStationName": "Bến xe Cầu Rào",
  "busName": "Thaco Limousine 29",
  "licensePlate": "29B-999.99",
  "driverName": "Nguyễn Văn A",
  "departureTime": "2026-05-23T08:00:00",
  "estimatedArrivalTime": "2026-05-23T10:30:00",
  "status": "SCHEDULED",
  "statusLabel": "Đã lên lịch",
  "totalSeats": 29,
  "bookedSeats": 12,
  "checkedInCount": 0,
  "notCheckedInCount": 12,
  "occupancyRate": 41.38,
  "canBoarding": true,
  "canRunning": false,
  "canComplete": false
}
```

### 2.2. PassengerManifestResponse
```json
{
  "tripId": "123e4567-e89b-12d3-a456-426614174000",
  "tripCode": "TRIP-20260523-001",
  "routeName": "Hà Nội - Hải Phòng",
  "departureTime": "2026-05-23T08:00:00",
  "status": "BOARDING",
  "totalPassengers": 12,
  "checkedInCount": 2,
  "notCheckedInCount": 10,
  "passengers": [
    {
      "ticketId": "987f6543-e21b-32d3-b456-426614174111",
      "ticketCode": "TICKET-20260523-001",
      "bookingCode": "BOOK-20260523-001",
      "passengerName": "Trần Thị B",
      "passengerPhone": "0987654321",
      "seatNumber": "A01",
      "ticketStatus": "CHECKED_IN",
      "ticketStatusLabel": "Đã check-in",
      "checkedInAt": "2026-05-23T07:45:00",
      "price": 250000.00
    }
  ]
}
```
