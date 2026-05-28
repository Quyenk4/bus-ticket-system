# 💻 Hướng dẫn Setup Local (Local Setup)

Tài liệu này hướng dẫn cài đặt môi trường phát triển cho hệ thống GÔN Express.

---

## 1. Yêu cầu hệ thống (Prerequisites)

- **Java**: JDK 17+
- **Node.js**: v18+ (kèm npm hoặc yarn)
- **Database**: SQL Server (2019+)
- **IDE**: IntelliJ IDEA (Backend) & VS Code (Frontend)

---

## 2. Setup Database

1. Cài đặt SQL Server.
2. Tạo database mới: `bus_ticket_db`.
3. Cấu hình User/Password có quyền owner trên database này.

---

## 3. Backend (Spring Boot)

1. Mở project `bus-ticket-be`.
2. Copy `application-dev.properties.example` thành `application-dev.properties`.
3. Cập nhật thông tin kết nối DB và các secret keys.
4. Chạy lệnh: `./mvnw spring-boot:run`.

---

## 4. Frontend (React)

1. Mở project `bus-ticket-fe`.
2. Chạy lệnh: `npm install`.
3. Copy `.env.example` thành `.env` và cập nhật `VITE_API_URL`.
4. Chạy lệnh: `npm run dev`.

---

## 5. Environment Variables

Các biến môi trường quan trọng:
- `DB_URL`: JDBC connection string.
- `DB_USERNAME` / `DB_PASSWORD`.
- `JWT_SECRET`: Key dùng để ký token.

---

## 6. Kiểm tra cài đặt

- Truy cập `http://localhost:8080/api/health` để kiểm tra backend.
- Truy cập `http://localhost:5173` để kiểm tra frontend.
