# 🛠️ Xử lý Lỗi (Error Handling)

Tài liệu này hướng dẫn cách xử lý Exception và trả lỗi trong hệ thống.

---

## 1. Phân cấp Exception (Exception Hierarchy)

Hệ thống sử dụng các custom exception để phân loại lỗi:

- `BaseException`: Lớp cha cho tất cả exception.
- `BusinessException`: Lỗi do vi phạm nghiệp vụ (VD: `SeatAlreadyHeldException`).
- `ValidationException`: Lỗi dữ liệu đầu vào không hợp lệ.
- `SecurityException`: Lỗi liên quan đến quyền truy cập.

---

## 2. Global Exception Handling

Sử dụng `@ControllerAdvice` trong Spring Boot để bắt tất cả exception:

- Chuyển đổi Exception sang `ErrorResponse` format (theo `api-response-standard.md`).
- Log thông tin lỗi (chỉ log stack trace cho lỗi `500`).

---

## 3. Chiến lược Validation

- Sử dụng Hibernate Validator (`@NotNull`, `@Size`, v.v.).
- Trả về danh sách chi tiết các trường bị lỗi trong mảng `errors`.

---

## 4. Error Codes

Mỗi lỗi nghiệp vụ nên có một mã lỗi định danh duy nhất (String) để Frontend dễ xử lý:

- `SEAT_UNAVAILABLE`: Ghế không còn trống.
- `INSUFFICIENT_FUNDS`: Không đủ số dư.
- `BOOKING_EXPIRED`: Đơn hàng đã hết hạn.

---

## 5. Bảo vệ dữ liệu nhạy cảm

- **KHÔNG** trả thông tin SQL Exception, Class Name hoặc Stack Trace ra API.
- Chỉ hiển thị message thân thiện với người dùng hoặc mã lỗi chung.

---

## 6. Logging Policy

- Lỗi `4xx`: Log ở level `WARN`.
- Lỗi `5xx`: Log ở level `ERROR` kèm đầy đủ stack trace và context.
