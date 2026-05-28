# Blackbox Testcases

| ID | Title | Steps to Reproduce | Expected Result |
|---|---|---|---|
| TC_BE_01 | Tạo Trip với Overlap Xe | Tạo 2 Trip chung 1 Bus, giờ chạy giao nhau | Báo lỗi `BUS_ALREADY_ASSIGNED` |
| TC_BE_02 | Thời gian không hợp lệ | Đặt DepartureTime > ArrivalTime | Báo lỗi `INVALID_TRIP_TIME` |
| STAFF_BE_03 | Quyền hạn STAFF | Login Staff -> Gọi POST `/api/v1/trips` | HTTP 403 Forbidden |
| TC_BE_04 | Tự động sinh ghế | POST tạo 1 chuyến thành công, gọi `GET /{id}/seats` | Trả về mảng Seats tương đương số lượng BusSeat |
| TC_BE_05 | Validate Xe/Tài xế Inactive | Truyền `driverId` của tài xế đang bị Tạm ngưng | Báo lỗi `DRIVER_NOT_ACTIVE` |
| TC_BE_06 | State Transition | Patch status từ SCHEDULED -> COMPLETED | Báo lỗi `INVALID_TRIP_STATUS_TRANSITION` |
| TC_BE_07 | Update cờ Available | Patch status từ SCHEDULED -> RUNNING | Lấy driver -> `available = false` |
