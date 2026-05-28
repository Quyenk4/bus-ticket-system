# 📑 Specification - BT-P0-TICKET-GENERATION-FIX
## Chi tiết đặc tả kỹ thuật và mô hình sửa đổi

---

### 1. Luồng xử lý nghiệp vụ tối ưu (Optimized Process Flow)

```mermaid
sequenceDiagram
    autonumber
    participant S as TicketServiceImpl
    participant R as TicketRepository
    participant DB as Database

    S->>R: findByBookingSeatId(bookingSeatId)
    R->>DB: SELECT * FROM tickets WHERE booking_seat_id = ?
    DB-->>R: Trả về bản ghi vé (nếu có)
    R-->>S: Optional<Ticket>
    alt Nếu Optional.isPresent() (Đã có vé)
        Note over S: Trả về vé hiện tại (Idempotency)
    else Nếu Optional.isEmpty() (Chưa có vé)
        Note over S: Tạo mã vé, QR code và lưu mới
        S->>R: save(newTicket)
        R->>DB: INSERT INTO tickets
    end
```

---

### 2. Thiết kế chi tiết mã nguồn (Code Design)

#### 2.1. Lớp Repository Interface (`TicketRepository.java`)
*   Bổ sung phương thức tra cứu trực tiếp theo chỉ mục liên kết:
    ```java
    Optional<Ticket> findByBookingSeatId(UUID bookingSeatId);
    ```

#### 2.2. Lớp Dịch vụ Service Implementation (`TicketServiceImpl.java`)
*   Sửa đổi phương thức `generateTicketsForBooking`:
    *   *Cũ*:
        ```java
        Optional<Ticket> existingTicket = ticketRepository.findAll().stream()
                .filter(t -> t.getBookingSeat().getId().equals(bs.getId()))
                .findFirst();
        ```
    *   *Mới*:
        ```java
        Optional<Ticket> existingTicket = ticketRepository.findByBookingSeatId(bs.getId());
        ```
