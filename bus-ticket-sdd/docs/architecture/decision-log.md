# 📜 Nhật ký Quyết định (Decision Log)

Tài liệu này ghi lại các quyết định kiến trúc quan trọng và lý do đằng sau chúng.

---

## ADR 001: Lựa chọn Tech Stack

- **Quyết định**: Sử dụng Java Spring Boot, React + Vite, SQL Server.
- **Bối cảnh**: Hệ thống cần tính ổn định cao, xử lý transaction tốt và phổ biến trong doanh nghiệp.
- **Lý do**:
  - **Spring Boot**: Mạnh về xử lý transaction, đa luồng và bảo mật.
  - **SQL Server**: Phù hợp với môi trường doanh nghiệp, hỗ trợ ACID tốt.
  - **React + Vite**: Tốc độ phát triển nhanh, cộng đồng lớn.

---

## ADR 002: Kiến trúc Phân tầng & DTO Pattern

- **Quyết định**: Áp dụng Layered Architecture và DTO.
- **Lý do**: Đảm bảo code dễ bảo trì, tách biệt tầng API và tầng dữ liệu.
- **Hệ quả**: Cần viết nhiều code boilerplate hơn nhưng an toàn hơn.

---

## ADR 003: Chiến lược Khóa (Locking Strategy)

- **Quyết định**: 
  - **Optimistic Locking**: Dùng cho các cập nhật nhẹ (thông tin user, chuyến xe).
  - **Pessimistic Locking**: Dùng cho xác nhận giữ ghế và đặt vé để tránh race condition tuyệt đối.
- **Lý do**: Trong hệ thống đặt vé, việc đặt trùng ghế là lỗi nghiêm trọng nhất (Double Booking).

---

## ADR 004: Trì hoãn Websocket

- **Quyết định**: Sử dụng Long Polling hoặc Refresh thủ công cho MVP thay vì Websocket.
- **Lý do**: Giảm độ phức tạp hạ tầng ban đầu. Websocket sẽ được cân nhắc ở phase sau.

---

## ADR 005: Quy trình SDD + AIDD

- **Quyết định**: Mọi thay đổi code phải bắt đầu từ Specification (SDD) và sử dụng AI Agent (AIDD) để thực thi.
- **Lý do**: Đảm bảo tài liệu luôn khớp với code, giảm thiểu "AI hallucination".
- **Lợi ích**: Tốc độ phát triển nhanh và tính nhất quán cao.
