# 📋 Test Data: BT-CORE-INIT

Tài liệu này liệt kê dữ liệu mẫu dùng cho việc kiểm thử hạ tầng.

---

## 1. Dữ liệu Health Check

**Request**: `GET /api/v1/health`

**Expected Data**:
- `status`: "success"
- `message`: "Backend is healthy"
- `data`: "UP"

---

## 2. Dữ liệu Môi trường (Mock)

**Backend `.env`**:
```env
SERVER_PORT=8081
```
-> Kết quả: Backend lắng nghe tại port 8081.

**Frontend `.env`**:
```env
VITE_API_BASE_URL=http://api.staging.com
```
-> Kết quả: Frontend gọi API tới `http://api.staging.com/api/v1/...`.

---

## 3. Dữ liệu Lỗi (Mock)

Giả lập một lỗi hệ thống để kiểm tra format response:
```json
{
  "status": "error",
  "message": "Sample error message",
  "errors": [],
  "timestamp": "2026-05-14T20:45:00.000Z"
}
```
