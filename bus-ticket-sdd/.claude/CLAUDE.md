# 🚌 Bus Ticket Management System (Online & Counter)

## 🎯 Project Overview
Hệ thống quản lý bán vé xe khách đa kênh, hỗ trợ đặt vé trực tuyến cho khách hàng và bán vé tại quầy cho nhân viên. Trọng tâm là xử lý **Real-time Seat Map** và **Seat Locking** để chống trùng ghế.

## 🛠 Tech Stack
- **Source of Truth:** `/bus-ticket-sdd` (Nguồn chân lý điều khiển dự án)
- **Backend:** Java 17, Spring Boot 3.5.14, Hibernate/JPA, Spring Security.
- **Frontend:** ReactJS + Vite, TailwindCSS, Lucide Icons.
- **Database:** SQL Server (Port: 1433 | DB: `BusTicketDB`).
- **Real-time:** WebSocket (STOMP) cho Seat Map.
- **Payment:** VNPay Sandbox.

## 🏗 System Architecture
- **Backend (Port 8080):** `/bus-ticket-be`
  - Cấu trúc: Controller -> Service -> Repository -> Entity -> DTO.
  - Auth: JWT (JSON Web Token).
- **Frontend (Port 5173):** `/bus-ticket-fe`
  - Cấu trúc: Components, Hooks, Services (Axios), Context (Auth/Booking).
- **Documentation:** `/bus-ticket-sdd`

## 🚦 Development Workflow
1. **Spec First:** Mọi tính năng phải có `spec-pack.md` trong `docs/changes/BT-XXX/` trước khi code.
2. **Review:** AI và người dùng thống nhất logic (đặc biệt là logic giữ ghế & thanh toán).
3. **Implementation:** Code BE trước -> Code FE sau -> Tích hợp.

## 🔗 Port Mapping & Local Addresses
- **Backend API:** `http://localhost:8080`
- **Frontend App:** `http://localhost:5173`
- **SQL Server:** `127.0.0.1:1433` (Server Name: `.`)
- **JDBC URL:** `jdbc:sqlserver://localhost:1433;databaseName=BusTicketDB;encrypt=true;trustServerCertificate=true`

## 🛡 Rules & Constraints
- **Naming:** BE (CamelCase), FE (PascalCase cho Components).
- **CORS:** Phải cho phép `http://localhost:5173` gọi API.
- **Safety:** Sử dụng `spring.jpa.hibernate.ddl-auto=update` để tự động tạo bảng. KHÔNG xóa database.
- **Response:** Mọi API trả về định dạng: `{ "status": 200, "message": "...", "data": {...} }`.