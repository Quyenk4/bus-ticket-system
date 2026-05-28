# 🔍 Xử lý sự cố (Troubleshooting)

Tài liệu này tổng hợp các lỗi thường gặp và cách xử lý.

---

## 1. Lỗi Backend (Spring Boot)

### Port already in use (8080)
- **Lý do**: Có process khác đang chiếm port.
- **Xử lý**: Tìm và kill process hoặc đổi port trong `application.properties`.

### OutOfMemoryError
- **Xử lý**: Tăng bộ nhớ JVM bằng tham số `-Xmx`.

---

## 2. Lỗi Database (SQL Server)

### Connection Refused
- **Lý do**: SQL Server chưa start hoặc firewall chặn port 1433.
- **Xử lý**: Kiểm tra SQL Server Service và mở port firewall.

### Deadlock detected
- **Xử lý**: Kiểm tra lại logic Locking và Transaction. Đảm bảo các resource được truy cập theo cùng một thứ tự.

---

## 3. Lỗi Frontend (React)

### CORS Error
- **Lý do**: Backend chưa cấu hình cho phép domain của Frontend.
- **Xử lý**: Cập nhật `@CrossOrigin` trong Controller hoặc cấu hình WebMvcConfigurer.

### White Screen (Build lỗi)
- **Xử lý**: Kiểm tra console log, thường do thiếu biến môi trường hoặc lỗi logic trong file `dist`.

---

## 4. Lỗi Build/Dependency

### Maven: Dependency not found
- **Xử lý**: Chạy lệnh `./mvnw clean install -U` để force update.

### npm: `node_modules` corrupted
- **Xử lý**: Xóa `node_modules` và `package-lock.json` sau đó chạy `npm install` lại.
