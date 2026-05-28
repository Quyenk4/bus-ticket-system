# 💻 Quy chuẩn Lập trình (Coding Standards)

Tài liệu này định nghĩa các quy tắc lập trình bắt buộc cho toàn bộ hệ thống GÔN Express, bao gồm Backend (Spring Boot) và Frontend (ReactJS).

Mục tiêu:
- Đảm bảo code nhất quán, dễ bảo trì
- Đúng nghiệp vụ đặt vé xe (booking, giữ ghế, thanh toán)
- Hỗ trợ xử lý đồng thời (concurrency) và tránh lỗi đặt trùng ghế

---

## 1. Backend (Java Spring Boot)

### 1.1 Kiến trúc Phân tầng (Layered Architecture)

Hệ thống phải tuân thủ mô hình 3 lớp:

- **Controller**
  - Nhận request và trả response
  - Validate dữ liệu đầu vào (`@Valid`)
  - Không chứa business logic

- **Service**
  - Xử lý toàn bộ nghiệp vụ:
    - Giữ ghế (Seat Holding)
    - Đặt vé (Booking)
    - Thanh toán (Payment)
  - Kiểm tra điều kiện nghiệp vụ

- **Repository**
  - Truy vấn dữ liệu (CRUD)
  - Không chứa logic nghiệp vụ

---

### 1.2 Quy tắc DTO (Data Transfer Object)

- Không trả trực tiếp Entity ra API
- Sử dụng DTO cho request/response

Ví dụ:
- `BookingRequestDTO`
- `BookingResponseDTO`

**Nguyên tắc:**
- Tách biệt API và Database
- Ẩn thông tin nhạy cảm
- Dễ thay đổi schema

---

### 1.3 Validation & Exception Handling

- Sử dụng:
  - `@Valid`, `@NotNull`, `@Email`, `@Size`
- Tất cả lỗi phải xử lý qua:
  - `@ControllerAdvice` (Global Exception Handler)

**Nguyên tắc:**
- Không trả stack trace ra API
- Trả lỗi theo format thống nhất (theo `api.md`)

---

### 1.4 Xử lý Nghiệp vụ Ghế (Seat Handling) ⭐

- Khi giữ ghế:
  - Cập nhật `status = HELD`
  - Gán `expires_at`

- Khi đặt vé:
  - Chỉ cho phép nếu ghế đang `HELD` và chưa hết hạn

- Sử dụng **Optimistic Locking (`version`)** để:
  - Ngăn đặt trùng ghế
  - Xử lý đồng thời nhiều người chọn cùng ghế

---

### 1.5 Thanh toán & Idempotency

- Mỗi giao dịch phải có:
  - `transaction_id`
  - `idempotency_key`

**Nguyên tắc:**
- Không xử lý thanh toán trùng
- Chỉ khi:
  - `Payment = SUCCESS`
  
→ mới:
- Cập nhật `Booking = PAID`
- Cập nhật ghế → `BOOKED`

---

### 1.6 Logging

- Sử dụng `SLF4J` (`@Slf4j`)
- Log các hành động quan trọng:
  - Tạo booking
  - Giữ ghế
  - Thanh toán
  - Lỗi hệ thống

- Không sử dụng `System.out.println`

---

### 1.7 Quy tắc đặt tên (Naming Conventions)

- **Class:** PascalCase → `BookingService`
- **Method/Variable:** camelCase → `createBooking()`
- **Constant:** UPPER_CASE → `MAX_HOLD_TIME`
- **Database:** snake_case → `trip_seats`

---

### 1.8 Tiền tệ và Thời gian

- **Tiền tệ:** `BigDecimal`
- **Thời gian:** `LocalDateTime` (ISO-8601)

---

### 1.9 Security

- Sử dụng JWT để xác thực
- Không hardcode secret
- Kiểm tra quyền truy cập tại Service layer

---

## 2. Frontend (ReactJS)

### 2.1 Công nghệ & Style

- ReactJS (Functional Components + Hooks)
- Tailwind CSS
- Lucide React (icons)

---

### 2.2 Cấu trúc Component

- Tách nhỏ component:
  - `SeatItem`
  - `TripCard`
  - `BookingForm`

- Mỗi file chỉ chứa một component chính

---

### 2.3 Quản lý State

- `useState`: state cục bộ
- Context API / Zustand: state toàn cục
  - user
  - booking
  - selected seats

---

### 2.4 Gọi API

- Sử dụng Axios
- Tách service layer:
  - `bookingService.js`
  - `tripService.js`

**Nguyên tắc:**
- Không gọi API trực tiếp trong component
- Xử lý loading và error rõ ràng

---

## 3. Tiêu chuẩn Giao diện (UI/UX) 🎨

### 3.1 Phong cách

- Sáng – Sạch – Hiện đại
- Dễ sử dụng

---

### 3.2 Màu sắc

- Primary: `blue-600` (#2563eb)
- Background: `bg-slate-50`

---

### 3.3 UI Components

- Bo góc: `rounded-xl`
- Shadow: `shadow-md`
- Padding: `p-4`, `p-6`

---

### 3.4 Trạng thái UI

- Loading: Spinner / Skeleton
- Success: Toast màu xanh
- Error: Toast màu đỏ

---

## 4. Nguyên tắc Chung

- Không hardcode dữ liệu
- Validate tất cả input
- Code phải dễ đọc, dễ hiểu
- Comment cho logic phức tạp (đặc biệt là seat holding)
- Log các hành động quan trọng