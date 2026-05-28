# 📋 Implementation Plan: BT-CORE-INIT Finalization

---

## 1. Mục tiêu (Goal)
Hoàn thiện nền tảng hạ tầng (Infrastructure) và hệ thống tài liệu (SDD) cho dự án Bus Ticket System. Đảm bảo tính nhất quán giữa code và tài liệu trước khi bắt đầu các tính năng nghiệp vụ.

---

## 2. Phạm vi (Scope)
Ticket này **CHỈ** tập trung vào hạ tầng và quy chuẩn. KHÔNG triển khai bất kỳ logic nghiệp vụ nào (Booking, Seat, Auth).

---

## 3. Các thay đổi chính

### Backend Infrastructure
- Tạo `.env.example` để quản lý biến môi trường.
- Tắt `spring.jpa.open-in-view` để tối ưu hiệu suất và tránh lỗi transaction.
- Cập nhật `ApiResponse.java` theo chuẩn: `status`, `message`, `data`, `timestamp`.

### Frontend Infrastructure
- Tạo `.env.example` với `VITE_API_BASE_URL`.
- Cấu hình Axios interceptor để xử lý response theo chuẩn mới.

### SDD Documentation
- Hoàn thiện bộ 13 tài liệu (00-12) cho ticket `BT-CORE-INIT`.
- Đảm bảo tính nhất quán về format phản hồi API trong toàn bộ tài liệu.

---

## 4. Concurrency & Locking (Documentation Only)
- Chiến lược khóa (Locking strategy) được định nghĩa trong `docs/standards/database.md`.
- Pessimistic Locking cho Booking/Holding.
- Optimistic Locking cho các cập nhật dữ liệu nhẹ.
*(Lưu ý: Không triển khai code locking trong ticket này)*.

---

## 5. Definition of Done (DoD)
- [x] Đầy đủ 13 tài liệu SDD trong thư mục ticket.
- [x] Backend/Frontend chạy thành công với cấu hình .env.
- [x] Response format thống nhất: `status`, `message`, `data`, `timestamp`.
- [x] Spring context loaded thành công.
- [x] Báo cáo đầy đủ nợ kỹ thuật (Technical Debt).
