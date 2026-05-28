# 🎨 10 - Coding Style & Clean Code Standards

Đảm bảo mã nguồn luôn sáng sạch, dễ đọc và dễ bảo trì theo đúng phong cách của một Senior Developer.

### 1. ☕ Backend (Spring Boot)
- **Layer Separation Strategy:** - **Controller:** Đóng vai trò là cửa ngõ, chỉ nhận dữ liệu đầu vào và trả kết quả. Tuyệt đối không chứa logic nghiệp vụ hay truy vấn database trực tiếp.
  - **Service Layer:** Là trái tim của hệ thống. Phải chia nhỏ thành các Service chuyên biệt như `SeatService` (quản lý ghế), `BookingService` (quản lý đơn hàng), `PaymentService` (xử lý cổng thanh toán).
- **Data Transfer Objects (DTO):** Mọi API phải sử dụng cặp `RequestDTO` và `ResponseDTO`. Cấm tuyệt đối việc trả trực tiếp Entity ra ngoài API để tránh lộ thông tin database.
- **Clean Code Metrics:** Mỗi phương thức (Method) chỉ nên thực hiện một nhiệm vụ duy nhất (Single Responsibility). Độ dài mỗi method không vượt quá 50 dòng code.

### 2. ⚛️ Frontend (ReactJS)
- **Centralized API Handling:** Không được sử dụng `fetch` hoặc `axios` trực tiếp bên trong Component. Phải gọi thông qua các hàm định nghĩa sẵn trong thư mục `services/` sử dụng một `axios instance` cấu hình chung.
- **Naming Conventions:** - Backend: Sử dụng `camelCase` cho biến và phương thức, `PascalCase` cho Class.
  - Frontend: Sử dụng `PascalCase` cho các Components (e.g., `SeatMap.jsx`) và `camelCase` cho các hàm xử lý sự kiện.