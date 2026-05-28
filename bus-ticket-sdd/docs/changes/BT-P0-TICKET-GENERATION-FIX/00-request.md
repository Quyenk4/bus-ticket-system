# 📝 Request - BT-P0-TICKET-GENERATION-FIX
## Tối ưu hóa hiệu năng phát hành vé xe khách (Idempotency O(1) Check)

---

### 1. Nguồn yêu cầu (Request Source)
*   **Mã số**: `BT-P0-TICKET-GENERATION-FIX`
*   **Người yêu cầu**: Khách hàng / Hệ thống Kiểm định Kiến trúc
*   **Độ ưu tiên**: 🔴 **P0 (Critical)**

---

### 2. Mô tả vấn đề (Problem Statement)
Trong quá trình xác nhận thanh toán thành công trực tuyến hoặc tại quầy, hệ thống tiến hành phát hành vé vật lý cho từng ghế được đặt trong đơn hàng thông qua phương thức `generateTicketsForBooking` thuộc lớp `TicketServiceImpl.java`.

Hiện tại, việc kiểm tra tính duy nhất (idempotency check) để đảm bảo không sinh vé trùng lặp cho cùng một ghế đang được viết bằng phương thức:
```java
ticketRepository.findAll().stream()
        .filter(t -> t.getBookingSeat().getId().equals(bs.getId()))
        .findFirst();
```
*   **Vấn đề**: Việc gọi `findAll()` sẽ tải toàn bộ vé hiện có trong cơ sở dữ liệu lên bộ nhớ máy chủ Spring Boot để lọc trên RAM. Độ phức tạp O(N) này sẽ gây ra tràn bộ nhớ đệm JVM (`OutOfMemoryError`) khi quy mô giao dịch tăng lên.

---

### 3. Yêu cầu chi tiết (Detailed Requirements)
1.  Bổ sung phương thức truy vấn tối ưu trong `TicketRepository.java` để tìm kiếm trực tiếp theo mã khóa ngoại của ghế đơn hàng (`bookingSeatId`), trả về đối tượng `Optional<Ticket>`.
2.  Thay thế hoàn toàn đoạn code duyệt quét O(N) `findAll().stream().filter(...)` bằng lời gọi trực tiếp đến Repository có độ phức tạp O(1).
3.  Đảm bảo hành vi phát hành vé giữ nguyên: nếu vé đã được phát hành thì tái sử dụng, nếu chưa thì tiến hành phát sinh vé mới.
4.  Bổ sung unit test xác thực cơ chế idempotency bảo vệ không phát sinh vé trùng lặp.
5.  Xây dựng tài liệu hồ sơ thay đổi SDD đạt 100% tiêu chuẩn.
