# 🚌 Bus Ticket System

## Hệ thống Quản lý Bán vé Xe khách Đa kênh (Online & Counter)

---

# 📌 Giới thiệu

Bus Ticket System là hệ thống quản lý và bán vé xe khách đa kênh, hỗ trợ:

- 🌐 Đặt vé trực tuyến (Online Booking)
- 🏢 Bán vé tại quầy (Counter Booking)
- 🚍 Quản lý vận hành chuyến xe
- 🎫 Quản lý vé và booking
- 👨‍✈️ Hỗ trợ tài xế check-in hành khách

Hệ thống được phát triển theo:

- SDD (Spec-Driven Development)
- AIDD (AI-Driven Development)

---

# 🧩 Cấu trúc tổng thể

Dự án được tách thành 3 project độc lập:

```text
bus-ticket-system/
│
├── bus-ticket-be/      # Backend API
├── bus-ticket-fe/      # Frontend Web
└── bus-ticket-sdd/     # Tài liệu SDD + Architecture + Specs
```

---

# 📦 1. Backend Project

## `bus-ticket-be`

Backend REST API cho hệ thống bán vé.

---

## 🚀 Công nghệ sử dụng

- Java 17
- Spring Boot
- Spring Security
- Spring Data JPA
- Hibernate
- SQL Server
- Maven

---

## 🎯 Chức năng backend

- Authentication & Authorization
- Booking Management
- Seat Holding
- Trip Management
- Counter Booking
- Payment Integration
- Driver Check-in
- Admin APIs

---

## ⚙️ Chạy backend

### Yêu cầu

- Java 17
- Maven
- SQL Server

---

### Cấu hình database

Cập nhật file:

```text
src/main/resources/application.yml
```

Ví dụ:

```yaml
spring:
  datasource:
    url: jdbc:sqlserver://localhost:1433;databaseName=bus_ticket_db;encrypt=false
    username: sa
    password: your_password
```

---

### Chạy backend

```bash
mvn spring-boot:run
```

---

## 🔌 API hiện có

### Health Check

```http
GET /health
```

### Response

```json
{
  "status": "success",
  "message": "Service is running",
  "data": "UP",
  "timestamp": "2026-05-15T10:00:00Z"
}
```

---

# 🎨 2. Frontend Project

## `bus-ticket-fe`

Frontend dành cho:

- Khách hàng
- Nhân viên bán vé
- Tài xế
- Admin

---

## 🚀 Công nghệ sử dụng

- React
- Vite
- Tailwind CSS
- Axios
- React Router

---

## 🎯 Chức năng frontend

### Customer

- Tìm chuyến xe
- Chọn ghế
- Đặt vé
- Thanh toán
- Tra cứu vé

---

### Staff

- Bán vé tại quầy
- Quản lý booking
- In vé

---

### Driver

- Check-in hành khách
- Xem danh sách khách

---

### Admin

- Quản lý:
  - Xe
  - Tuyến
  - Chuyến
  - Booking
  - Vé

---

## ⚙️ Chạy frontend

### Cài đặt dependencies

```bash
npm install
```

---

### Chạy frontend

```bash
npm run dev
```

---

# 📚 3. SDD Project

## `bus-ticket-sdd`

Project tài liệu và quy trình phát triển theo SDD.

---

## 🎯 Mục tiêu

- Quản lý đặc tả hệ thống
- Quản lý ticket implementation
- Quản lý architecture
- Quản lý testing
- Quản lý traceability

---

## 📂 Cấu trúc SDD

```text
bus-ticket-sdd/
│
├── .claude/
│   ├── CLAUDE.md
│   └── rules/
│
├── docs/
│   ├── architecture/
│   ├── standards/
│   ├── changes/
│   └── maintenance/
│
├── prompts/
├── templates/
└── qa/
```

---

## 🗂️ Ticket Structure

Mỗi feature được quản lý theo:

```text
docs/changes/<TICKET>/
```

Ví dụ:

```text
docs/changes/BT-CORE-INIT/
docs/changes/BT-AUTH-001/
docs/changes/BT-BOOKING-001/
```

---

## 📋 Quy trình SDD

1. Request
2. Specification
3. Implementation Plan
4. Task Breakdown
5. Review Checklist
6. Self Review
7. Testing
8. Report

---

# 🎯 Chức năng hệ thống

---

# 👤 1. Khách hàng (Customer)

## MVP

- Tìm kiếm chuyến xe
- Xem thông tin chuyến xe
- Chọn điểm đón / trả
- Chọn ghế / giường
- Giữ chỗ tạm thời
- Đặt vé
- Thanh toán online
- Xem vé
- Tra cứu vé
- Hủy vé

---

## Future Scope

- Lịch sử đặt vé
- Email/SMS notification
- Hoàn tiền tự động

---

# 🧑‍💼 2. Nhân viên (Staff)

## MVP

- Tra cứu chuyến xe
- Xem sơ đồ ghế
- Bán vé tại quầy
- Xác nhận thanh toán
- In vé
- Hủy vé

---

## Future Scope

- Đổi chuyến
- Đổi ghế

---

# 🚍 3. Tài xế (Driver)

## MVP

- Xem chuyến được phân công
- Xem danh sách hành khách
- Check-in bằng QR hoặc mã vé
- Xác nhận khách lên xe

---

# 🛠️ 4. Quản trị viên (Admin)

## MVP

- Quản lý:
  - Người dùng
  - Xe
  - Tuyến
  - Trạm
  - Chuyến
  - Booking
  - Vé

- Quản lý giá vé

- Xem báo cáo cơ bản

---

# 🌍 5. Tích hợp ngoài

## Planned

- Google Maps Platform
- VNPay
- MoMo
- ZaloPay
- Email/SMS Notification

---

# 🔥 Mục tiêu kỹ thuật

---

## Seat Holding System

Planned:

- Giữ ghế theo session
- Timeout tự động
- Release ghế tự động

---

## Concurrency Handling

Planned:

- Optimistic Locking
- Transaction Management
- No Double Booking

---

## Multi-channel Architecture

Đồng bộ dữ liệu giữa:

- Online
- Counter
- Driver Check-in

---

# 🧪 Kiểm thử

## API Testing

- Postman

## Performance Testing

- JMeter

---

# 🛣️ Roadmap MVP

## Phase 1

- Core Init
- Authentication
- User Management

---

## Phase 2

- Station Management
- Route Management
- Bus Management
- Trip Management

---

## Phase 3

- Seat Holding
- Booking System
- Counter Selling

---

## Phase 4

- Payment Integration
- QR Ticket
- Driver Check-in

---

# 📌 Ghi chú

- Đây là dự án học tập / đồ án tốt nghiệp.
- Hệ thống được thiết kế theo hướng production-oriented.
- Ưu tiên:
  - Data consistency
  - Concurrency safety
  - Maintainability
  - Scalability
