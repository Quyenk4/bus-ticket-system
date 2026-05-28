# 🔌 API Standards

Tài liệu này định nghĩa quy chuẩn thiết kế API cho hệ thống.

Mục tiêu:
- API rõ ràng, dễ sử dụng
- Dễ tích hợp frontend/backend
- Đảm bảo bảo mật và nhất quán

---

## 1. Quy chuẩn RESTful API

### 1.1 Endpoint

- Sử dụng danh từ số nhiều:
  - `/api/trips`
  - `/api/bookings`
  - `/api/seats`

---

### 1.2 HTTP Methods

- `GET` → Lấy dữ liệu
- `POST` → Tạo mới
- `PUT` → Cập nhật
- `DELETE` → Xóa

---

### 1.3 Ví dụ

- `GET /api/trips`
- `GET /api/trips/{id}`
- `POST /api/bookings`
- `PUT /api/bookings/{id}`
- `DELETE /api/bookings/{id}`

---

## 2. Authentication (JWT)

- Sử dụng JWT cho xác thực

### 2.1 Header

```http
Authorization: Bearer <token>
```
### 2.2 Nguyên tắc

- Token được cấp sau khi login
- Mỗi request cần gửi token (trừ public API)

---

## 3. Format Response JSON

### 3.1 Thành công

```json
{
  "success": true,
  "message": "Request successful",
  "data": {}
}
```
### 3.2 Lỗi

```json
{
  "success": false,
  "message": "Error message",
  "errorCode": "BOOKING_FAILED"
}
```
## 4. HTTP Status Code

- `200 OK` → Thành công  
- `201 Created` → Tạo mới thành công  
- `400 Bad Request` → Sai dữ liệu  
- `401 Unauthorized` → Chưa đăng nhập  
- `403 Forbidden` → Không có quyền  
- `404 Not Found` → Không tìm thấy  
- `500 Internal Server Error` → Lỗi server  

---

## 5. Phân trang (Pagination)

### Request

```http
GET /api/trips?page=1&size=10
```
### Response

```json
{
  "success": true,
  "data": {
    "items": [],
    "page": 1,
    "size": 10,
    "totalItems": 100,
    "totalPages": 10
  }
}
```
## 6. Nguyên tắc chung

- API phải rõ ràng, dễ hiểu  
- Không thay đổi format response tùy tiện  
- Luôn validate dữ liệu đầu vào  
- Ghi log các request quan trọng  