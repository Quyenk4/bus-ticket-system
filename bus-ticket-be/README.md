# 🚌 Bus Ticket Backend

Spring Boot API cho hệ thống Bus Ticket System.

---

## 🚀 Công nghệ
- Java 17
- Spring Boot 3.x
- Spring Data JPA
- SQL Server
- Maven

---

## ⚙️ Cài đặt
1. Copy `.env.example` -> `.env`.
2. Cập nhật thông tin kết nối Database.
3. Chạy lệnh: `mvn spring-boot:run`.

---

## 🔌 API Standards
Mọi phản hồi đều theo chuẩn:
```json
{
  "status": "success",
  "message": "...",
  "data": {},
  "timestamp": "..."
}
```

---

## 🧪 Testing
```bash
mvn clean test
```
