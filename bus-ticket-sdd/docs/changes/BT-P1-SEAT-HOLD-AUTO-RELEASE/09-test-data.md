# 📊 Test Data - BT-P1-SEAT-HOLD-AUTO-RELEASE
## Dữ liệu kiểm thử sử dụng

*   `bookingExpired`: `createdAt` = `LocalDateTime.now().minusMinutes(16)`, `status` = `PENDING_PAYMENT`
*   `tripSeat`: `status` = `HOLDING`