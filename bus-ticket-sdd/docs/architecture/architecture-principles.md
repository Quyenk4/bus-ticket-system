# 🏛️ Kiến trúc Hệ thống (Architecture Principles)

Tài liệu này định nghĩa các nguyên tắc cốt lõi trong thiết kế kiến trúc của hệ thống GÔN Express.

---

## 1. Kiến trúc Phân tầng (Layered Architecture)

Hệ thống tuân thủ nghiêm ngặt mô hình 3 lớp để đảm bảo Separation of Concerns (SoC):

- **Controller Layer**: 
  - Chịu trách nhiệm nhận request, validate input (`@Valid`).
  - Chuyển đổi DTO sang Service layer.
  - **KHÔNG** chứa logic nghiệp vụ.
- **Service Layer**: 
  - Trái tim của hệ thống. Chứa toàn bộ logic nghiệp vụ (Booking, Seat Holding).
  - Quản lý transaction boundary (`@Transactional`).
- **Repository Layer**: 
  - Tương tác với Database (SQL Server).
  - Thực hiện các truy vấn dữ liệu và khóa (Locking).

---

## 2. DTO Pattern (Data Transfer Object)

- **Nguyên tắc**: Tuyệt đối không trả trực tiếp JPA Entity ra ngoài API.
- **Mục tiêu**:
  - Tách biệt schema database và contract API.
  - Tránh lộ thông tin nhạy cảm.
  - Giảm thiểu rủi ro khi thay đổi cấu trúc DB.

---

## 3. API-First Approach

- Thiết kế API spec trước khi triển khai code.
- Mọi thay đổi API phải được cập nhật trong `api.md` và `api-response-standard.md`.

---

## 4. Quản lý Giao dịch (Transaction Boundary)

- Transaction phải được định nghĩa tại **Service Layer**.
- Đảm bảo tính nguyên tử (Atomicity) cho các thao tác phức tạp như: `Hold Seat` + `Create Booking`.

---

## 5. Phát triển dựa trên Ticket (Modular Ticket-based Development)

- Mỗi tính năng được phát triển theo quy trình SDD thông qua các thay đổi trong thư mục `docs/changes/`.
- Mỗi ticket phải có spec-pack, implementation plan và test plan rõ ràng.

---

## 6. Khả năng mở rộng (Scalability & Maintainability)

- **Scalability**: Thiết kế stateless API để có thể scale ngang.
- **Maintainability**: Code clean, tuân thủ `coding.md`, có documentation đầy đủ.
