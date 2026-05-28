# 📂 Impacted Sources: BT-AUTH-001

Tài liệu này liệt kê các file nguồn bị thay đổi hoặc tạo mới cho module Authentication.

---

## 1. Backend (Spring Boot)

- [NEW] `com.quyen.bus_ticket_be.entity.User`
- [NEW] `com.quyen.bus_ticket_be.repository.UserRepository`
- [NEW] `com.quyen.bus_ticket_be.service.AuthService`
- [NEW] `com.quyen.bus_ticket_be.controller.AuthController`
- [NEW] `com.quyen.bus_ticket_be.config.SecurityConfig`
- [NEW] `com.quyen.bus_ticket_be.security.JwtTokenProvider`
- [NEW] `com.quyen.bus_ticket_be.security.JwtAuthenticationFilter`
- [NEW] `com.quyen.bus_ticket_be.dto.request.LoginRequest`
- [NEW] `com.quyen.bus_ticket_be.dto.request.RegisterRequest`
- [NEW] `com.quyen.bus_ticket_be.dto.response.AuthResponse`

---

## 2. Frontend (React)

- [NEW] `src/pages/auth/LoginPage.jsx`
- [NEW] `src/pages/auth/RegisterPage.jsx`
- [NEW] `src/services/authService.js`
- [NEW] `src/context/AuthContext.jsx`
- [MODIFY] `src/App.jsx` (Thêm Route bảo vệ)
- [MODIFY] `src/services/api.js` (Thêm Authorization header interceptor)

---

## 3. Database

- [NEW] `V2__create_users_table.sql`
