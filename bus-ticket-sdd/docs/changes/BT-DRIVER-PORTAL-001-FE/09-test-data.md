# Tài liệu 09 - Mock JSON API Test Data

Để hỗ trợ quá trình phát triển nhanh và chạy thử giao diện độc lập, sử dụng gói dữ liệu mẫu JSON phản hồi từ Backend dưới đây để giả lập API qua Postman Mock Server hoặc thiết lập State mẫu:

## 1. Dữ liệu chuyến xe mẫu (DriverTripResponse)
```json
{
  "tripId": "11111111-e89b-12d3-a456-426614174000",
  "tripCode": "TRIP-TODAY-01",
  "routeName": "Hà Nội - Hải Phòng",
  "departureStationName": "Bến xe Mỹ Đình",
  "arrivalStationName": "Bến xe Cầu Rào",
  "busName": "Thaco Limousine 29",
  "licensePlate": "29B-999.99",
  "driverName": "Nguyễn Văn Một",
  "departureTime": "2026-05-23T22:30:00",
  "estimatedArrivalTime": "2026-05-24T01:30:00",
  "status": "BOARDING",
  "statusLabel": "Đang đón khách",
  "totalSeats": 29,
  "bookedSeats": 12,
  "checkedInCount": 10,
  "notCheckedInCount": 2,
  "occupancyRate": 41.38,
  "canBoarding": false,
  "canRunning": true,
  "canComplete": false
}
```

---

## 2. Dữ liệu tổng quan thống kê mẫu (DriverTripSummaryResponse)
```json
{
  "totalPassengers": 12,
  "checkedInCount": 10,
  "notCheckedInCount": 2,
  "cancelledTicketCount": 0,
  "bookedSeatsCount": 12,
  "occupancyRate": 41.38
}
```

---

## 3. Danh sách hành khách mẫu (PassengerManifestResponse)
```json
{
  "tripId": "11111111-e89b-12d3-a456-426614174000",
  "tripCode": "TRIP-TODAY-01",
  "routeName": "Hà Nội - Hải Phòng",
  "departureTime": "2026-05-23T22:30:00",
  "status": "BOARDING",
  "totalPassengers": 12,
  "checkedInCount": 10,
  "notCheckedInCount": 2,
  "passengers": [
    {
      "ticketId": "t1-uuid",
      "ticketCode": "TICKET-20260523-0001",
      "bookingCode": "BOOK-20260523-0001",
      "passengerName": "Phạm Văn A",
      "passengerPhone": "0911222333",
      "seatNumber": "A01",
      "ticketStatus": "CHECKED_IN",
      "ticketStatusLabel": "Đã check-in",
      "checkedInAt": "2026-05-23T22:15:00",
      "price": 200000.00
    },
    {
      "ticketId": "t2-uuid",
      "ticketCode": "TICKET-20260523-0002",
      "bookingCode": "BOOK-20260523-0002",
      "passengerName": "Trần Thị B",
      "passengerPhone": "0911222334",
      "seatNumber": "A03",
      "ticketStatus": "ISSUED",
      "ticketStatusLabel": "Chưa soát vé",
      "checkedInAt": null,
      "price": 200000.00
    }
  ]
}
```
