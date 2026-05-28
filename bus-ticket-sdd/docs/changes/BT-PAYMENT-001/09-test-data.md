# 09-test-data.md: Bộ dữ liệu mẫu phục vụ kiểm thử

## 1. Dữ liệu mẫu Booking để kiểm thử
Chuẩn bị các bản ghi Booking trong cơ sở dữ liệu với các trạng thái khác nhau:
- **Booking 1 (Chờ thanh toán)**:
  - ID: `a1b2c3d4-e5f6-7a8b-9c0d-1e2f3a4b5c6d`
  - Code: `BOOK-20260522-0001`
  - Status: `PENDING_PAYMENT`
  - Total Amount: `350000.00`
  - Ghế liên kết: Ghế `A01` trạng thái `HOLDING`
- **Booking 2 (Đã thanh toán)**:
  - ID: `b2c3d4e5-f67a-8b9c-0d1e-2f3a4b5c6d7e`
  - Code: `BOOK-20260522-0002`
  - Status: `PAID`
  - Total Amount: `350000.00`
  - Ghế liên kết: Ghế `A02` trạng thái `BOOKED`
- **Booking 3 (Đã hủy)**:
  - ID: `c3d4e5f6-7a8b-9c0d-1e2f-3a4b5c6d7e8f`
  - Code: `BOOK-20260522-0003`
  - Status: `CANCELLED`
  - Total Amount: `350000.00`
  - Ghế liên kết: Ghế `A03` trạng thái `AVAILABLE`
- **Booking 4 (Đã hết hạn)**:
  - ID: `d4e5f67a-8b9c-0d1e-2f3a-4b5c6d7e8f9a`
  - Code: `BOOK-20260522-0004`
  - Status: `EXPIRED`
  - Total Amount: `350000.00`
  - Ghế liên kết: Ghế `A04` trạng thái `AVAILABLE`

## 2. Payload Request mẫu cho API `POST /api/v1/payments/counter-confirm`
- **Ca thành công (CASH)**:
  ```json
  {
    "bookingId": "a1b2c3d4-e5f6-7a8b-9c0d-1e2f3a4b5c6d",
    "method": "CASH",
    "amount": 350000.00,
    "transactionRef": "CSH-20260522-999",
    "note": "Thu tiền mặt tại quầy vé số 1"
  }
  ```
- **Ca thất bại (Sai số tiền)**:
  ```json
  {
    "bookingId": "a1b2c3d4-e5f6-7a8b-9c0d-1e2f3a4b5c6d",
    "method": "CASH",
    "amount": 300000.00,
    "note": "Gửi thiếu tiền"
  }
  ```
- **Ca thất bại (Sai phương thức)**:
  ```json
  {
    "bookingId": "a1b2c3d4-e5f6-7a8b-9c0d-1e2f3a4b5c6d",
    "method": "VNPAY",
    "amount": 350000.00
  }
  ```
