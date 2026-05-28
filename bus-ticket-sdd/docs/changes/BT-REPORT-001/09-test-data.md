# 09-test-data.md: Dữ liệu Kiểm thử Mẫu BT-REPORT-001

Dưới đây là cấu trúc dữ liệu JSON mẫu trả về từ các API báo cáo:

## 1. Dashboard Overview Response (GET `/api/v1/reports/dashboard`)
```json
{
  "status": "success",
  "message": "Lấy thông tin dashboard thành công",
  "data": {
    "totalRevenueToday": 1500000.00,
    "totalRevenueThisMonth": 45000000.00,
    "totalBookingsToday": 12,
    "totalTicketsSoldToday": 18,
    "totalTripsToday": 5,
    "totalCompletedTripsToday": 2,
    "totalCheckedInToday": 15,
    "totalPendingPayments": 3,
    "totalActiveTrips": 8,
    "occupancyRateToday": 75.00
  },
  "errors": null,
  "timestamp": "2026-05-24T20:42:00.000Z"
}
```

## 2. Revenue Report Response (GET `/api/v1/reports/revenue?groupBy=DAILY`)
```json
{
  "status": "success",
  "message": "Lấy báo cáo doanh thu thành công",
  "data": {
    "totalRevenue": 3500000.00,
    "totalPayments": 3,
    "items": [
      {
        "label": "2026-05-23",
        "revenue": 1500000.00,
        "paymentCount": 1
      },
      {
        "label": "2026-05-24",
        "revenue": 2000000.00,
        "paymentCount": 2
      }
    ]
  },
  "errors": null,
  "timestamp": "2026-05-24T20:42:00.000Z"
}
```

## 3. Top Routes Report Response (GET `/api/v1/reports/top-routes?limit=2`)
```json
{
  "status": "success",
  "message": "Lấy báo cáo tuyến đường hàng đầu thành công",
  "data": {
    "items": [
      {
        "routeId": "a1b2c3d4-e5f6-7a8b-9c0d-1e2f3a4b5c6d",
        "routeName": "Hà Nội - Hải Phòng",
        "ticketsSold": 150,
        "revenue": 37500000.00,
        "occupancyRate": 82.50
      },
      {
        "routeId": "f6e5d4c3-b2a1-0f9e-8d7c-6b5a4f3e2d1c",
        "routeName": "Hà Nội - Quảng Ninh",
        "ticketsSold": 120,
        "revenue": 30000000.00,
        "occupancyRate": 78.40
      }
    ]
  },
  "errors": null,
  "timestamp": "2026-05-24T20:42:00.000Z"
}
```
