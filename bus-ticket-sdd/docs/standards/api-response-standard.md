# 📋 Chuẩn Phản hồi API (API Response Standard)

Tài liệu này định nghĩa format JSON thống nhất cho toàn bộ hệ thống.

---

## 1. Thành công (Success Format)

Tất cả các API thành công phải trả về status code `2xx` và format:

```json
{
  "status": "success",
  "message": "Thao tác thành công",
  "data": {
    "id": 1,
    "name": "Example"
  }
}
```

---

## 2. Lỗi (Error Format)

Tất cả các lỗi phải trả về status code `4xx` hoặc `5xx` và format:

```json
{
  "status": "error",
  "message": "Ghế đã được đặt",
  "errors": [
    {
      "field": "seatNumber",
      "reason": "already_booked"
    }
  ],
  "timestamp": "2026-05-15T10:00:00Z",
  "path": "/api/bookings"
}
```

- `timestamp`: Thời gian xảy ra lỗi (ISO-8601).
- `path`: Endpoint gây ra lỗi.

---

## 3. Phân trang (Pagination)

Dữ liệu danh sách phải có thông tin phân trang trong `data`:

```json
{
  "status": "success",
  "data": {
    "items": [...],
    "pagination": {
      "currentPage": 1,
      "pageSize": 10,
      "totalItems": 100,
      "totalPages": 10
    }
  }
}
```

---

## 4. Mapping HTTP Status Code

- `200 OK`: Request thành công.
- `201 Created`: Tạo mới thành công (VD: Create Booking).
- `400 Bad Request`: Lỗi validation dữ liệu.
- `401 Unauthorized`: Chưa đăng nhập hoặc token hết hạn.
- `403 Forbidden`: Không có quyền truy cập.
- `404 Not Found`: Tài nguyên không tồn tại.
- `409 Conflict`: Xung đột dữ liệu (VD: Ghế đã bị giữ).
- `500 Internal Server Error`: Lỗi hệ thống chưa xác định.

---

## 5. Nguyên tắc Nhất quán

- Không trộn lẫn các format response khác nhau.
- Luôn trả về `status` là `success` hoặc `error`.
- Metadata (timestamp, path) chỉ bắt buộc cho response lỗi.
