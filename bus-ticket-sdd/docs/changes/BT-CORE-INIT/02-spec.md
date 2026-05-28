# 📦 Specification: BT-CORE-INIT

---

## 1. Hạ tầng Backend

- **Framework**: Spring Boot 3.x.
- **Database**: SQL Server.
- **ORM**: Spring Data JPA.
- **Lý do**: Xử lý giao dịch mạnh mẽ, ổn định cho nghiệp vụ đặt vé.

---

## 2. Hạ tầng Frontend

- **Framework**: React v18+ (Vite).
- **Styling**: Tailwind CSS.
- **API Client**: Axios.
- **Lý do**: Tốc độ phát triển nhanh, giao diện hiện đại.

---

## 3. Quy chuẩn Phản hồi API

Mọi API phải trả về format:
```json
{
  "status": "success",
  "message": "...",
  "data": {},
  "timestamp": "..."
}
```

---

## 4. Quản lý Môi trường

Sử dụng file `.env` (thông qua `.env.example`) để quản lý các cấu hình nhạy cảm và khác biệt giữa các môi trường (Dev/Staging/Prod).

---

## 5. Chiến lược Concurrency (Tài liệu)

- **Optimistic Locking**: Sử dụng `@Version` cho các bản ghi ít tranh chấp.
- **Pessimistic Locking**: Sử dụng cho việc giữ ghế và thanh toán.
*(Lưu ý: Chỉ định nghĩa trong tài liệu, chưa triển khai trong code tại ticket này)*.
