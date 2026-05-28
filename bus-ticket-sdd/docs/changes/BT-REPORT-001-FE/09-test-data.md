# 09-test-data.md: Dữ liệu Mock Kiểm thử Giao diện BT-REPORT-001-FE

Các cấu trúc dữ liệu mô phỏng giả lập phục vụ phát triển giao diện:

## 1. Dữ liệu Tổng quan hôm nay (Dashboard Overview)
```json
{
  "totalRevenueToday": 3500000.0,
  "totalRevenueThisMonth": 125000000.0,
  "totalBookingsToday": 24,
  "totalTicketsSoldToday": 38,
  "totalTripsToday": 8,
  "totalCompletedTripsToday": 3,
  "totalCheckedInToday": 15,
  "totalPendingPayments": 4,
  "totalActiveTrips": 9,
  "occupancyRateToday": 79.17
}
```

## 2. Báo cáo Doanh thu gom nhóm theo Ngày (Revenue GroupBy DAILY)
```json
[
  { "label": "2026-05-20", "revenue": 12500000.0, "paymentCount": 5 },
  { "label": "2026-05-21", "revenue": 14200000.0, "paymentCount": 6 },
  { "label": "2026-05-22", "revenue": 9800000.0, "paymentCount": 4 },
  { "label": "2026-05-23", "revenue": 18500000.0, "paymentCount": 8 },
  { "label": "2026-05-24", "revenue": 22000000.0, "paymentCount": 10 }
]
```

## 3. Tuyến đường hoạt động hàng đầu (Top Routes)
```json
[
  {
    "routeId": "a1b2c3d4-e5f6-7a8b-9c0d-1e2f3a4b5c6d",
    "routeName": "Hà Nội - Hải Phòng",
    "ticketsSold": 156,
    "revenue": 39000000.0,
    "occupancyRate": 85.25
  },
  {
    "routeId": "f6e5d4c3-b2a1-0f9e-8d7c-6b5a4f3e2d1c",
    "routeName": "Hà Nội - Quảng Ninh",
    "ticketsSold": 112,
    "revenue": 28000000.0,
    "occupancyRate": 78.40
  }
]
```
