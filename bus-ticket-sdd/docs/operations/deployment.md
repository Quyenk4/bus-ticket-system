# 🚀 Hướng dẫn Triển khai (Deployment)

Tài liệu này hướng dẫn quy trình triển khai hệ thống lên môi trường Production/Staging.

---

## 1. Overview

Hệ thống được triển khai theo mô hình:
- **Backend**: Container hóa (Docker) chạy trên Cloud/VPS.
- **Frontend**: Build tĩnh và deploy lên CDN/Nginx.
- **Database**: SQL Server Managed Service.

---

## 2. Quy trình Build

### Backend
```bash
./mvnw clean package -DskipTests
```
-> File tạo ra: `target/bus-ticket-be.jar`

### Frontend
```bash
npm run build
```
-> Folder tạo ra: `dist/`

---

## 3. Cấu hình Môi trường (Env Config)

Tất cả cấu hình nhạy cảm phải được truyền qua biến môi trường (Environment Variables) trong Docker/K8s.

---

## 4. Production Notes

- **SSL/TLS**: Bắt buộc sử dụng HTTPS cho tất cả endpoint.
- **Logging**: Kết nối với hệ thống tập trung (ELK, Graylog).
- **Monitoring**: Sử dụng Prometheus/Grafana để theo dõi sức khỏe hệ thống.
- **Backup**: Tự động backup DB hàng ngày.
