# Dữ liệu Kiểm thử Mẫu (Test Data Specification)
# Mã Yêu cầu: BT-PAYMENT-001-FE - Quản lý Thanh toán phía Frontend

Tài liệu này cung cấp các cấu trúc dữ liệu JSON mẫu (Request & Response) được sử dụng để giả lập hoặc đối soát trong quá trình phát triển và kiểm thử phân hệ quản lý thanh toán.

---

## 1. Request Payload: Xác nhận thanh toán tại quầy
Gửi từ Frontend lên API `POST /api/v1/payments/counter-confirm` khi nhân viên bấm xác nhận thanh toán thành công tại quầy.

### Mẫu 1: Thanh toán Tiền mặt (CASH)
```json
{
  "bookingId": 24,
  "method": "CASH",
  "amount": 350000.0,
  "transactionRef": null,
  "note": "Khách thanh toán tiền mặt tại quầy"
}
```

### Mẫu 2: Thanh toán Chuyển khoản ngân hàng (BANK_TRANSFER)
```json
{
  "bookingId": 25,
  "method": "BANK_TRANSFER",
  "amount": 700000.0,
  "transactionRef": "FT261947262",
  "note": "Khách chuyển khoản Vietcombank đối soát tự động"
}
```

---

## 2. Response Payload: Phản hồi lỗi nghiệp vụ từ Backend
Khi xảy ra lỗi vi phạm ràng buộc dữ liệu hoặc nghiệp vụ, API trả về mã lỗi HTTP 400 Bad Request kèm nội dung:

### Lỗi 1: Booking đã được thanh toán trước đó (`PAYMENT_ALREADY_SUCCESS`)
```json
{
  "status": "error",
  "message": "Booking đã được thanh toán thành công",
  "data": null,
  "errors": [],
  "timestamp": "2026-05-22T15:30:15.123Z"
}
```
*Frontend Việt hóa*: `"Booking này đã được thanh toán trước đó."`

### Lỗi 2: Trạng thái booking không hợp lệ để thanh toán (`BOOKING_NOT_PAYABLE`)
```json
{
  "status": "error",
  "message": "Trạng thái booking không cho phép thanh toán",
  "data": null,
  "errors": [],
  "timestamp": "2026-05-22T15:31:02.456Z"
}
```
*Frontend Việt hóa*: `"Booking hiện không thể thanh toán."`

---

## 3. Response Payload: Danh sách thanh toán phân trang
Trả về từ API `GET /api/v1/payments?page=0&size=10` hiển thị trên trang Ledger Table.
```json
{
  "status": "success",
  "message": "Tải danh sách thanh toán thành công",
  "data": {
    "content": [
      {
        "id": 12,
        "code": "PAY-20260522-0001",
        "bookingId": 24,
        "bookingCode": "BKG-1716383621",
        "bookingStatus": "PAID",
        "bookingType": "COUNTER",
        "amount": 350000.0,
        "method": "CASH",
        "provider": "COUNTER",
        "status": "SUCCESS",
        "transactionRef": null,
        "note": "Khách thanh toán tiền mặt tại quầy",
        "customerName": "Nguyễn Văn A",
        "customerPhone": "0901234567",
        "tripCode": "TRP-HN-HP-01",
        "routeName": "Hà Nội - Hải Phòng",
        "paidAt": "2026-05-22T22:00:00",
        "createdAt": "2026-05-22T22:00:00",
        "updatedAt": "2026-05-22T22:00:05"
      }
    ],
    "pageable": {
      "sort": {
        "empty": false,
        "sorted": true,
        "unsorted": false
      },
      "offset": 0,
      "pageNumber": 0,
      "pageSize": 10,
      "paged": true,
      "unpaged": false
    },
    "totalPages": 1,
    "totalElements": 1,
    "last": true,
    "size": 10,
    "number": 0,
    "numberOfElements": 1,
    "first": true,
    "empty": false
  },
  "timestamp": "2026-05-22T15:33:45.789Z"
}
```
