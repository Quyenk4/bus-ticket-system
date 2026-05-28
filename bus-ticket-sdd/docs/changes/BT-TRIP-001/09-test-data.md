# Test Data

Dữ liệu JSON mẫu để dùng trong Postman test.

**1. Create Trip (Valid)**
```json
{
  "code": "TRP-SG-DL-001",
  "routeId": "UUID-ROUTE-1",
  "busId": "UUID-BUS-1",
  "driverId": "UUID-DRIVER-1",
  "departureTime": "2030-06-01T20:00:00",
  "estimatedArrivalTime": "2030-06-02T05:00:00",
  "ticketPrice": 450000
}
```

**2. Update Trip (Đổi xe)**
```json
{
  "code": "TRP-SG-DL-001",
  "routeId": "UUID-ROUTE-1",
  "busId": "UUID-BUS-2",
  "driverId": "UUID-DRIVER-1",
  "departureTime": "2030-06-01T20:00:00",
  "estimatedArrivalTime": "2030-06-02T05:00:00",
  "ticketPrice": 450000
}
```
