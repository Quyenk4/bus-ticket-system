# 📑 Specification - BT-P2-ADMIN-CANCEL-RELEASE-SEAT
## Đặc tả nghiệp vụ và thay đổi trạng thái hủy vé nội bộ

---

### 1. Luồng xử lý nghiệp vụ (Workflow Diagram)

```mermaid
sequenceDiagram
    autonumber
    actor A as Điều hành viên (Internal)
    participant S as TicketServiceImpl
    participant T as Ticket Entity
    participant SE as TripSeat Entity
    participant B as Booking Entity

    A->>S: cancelTicket(ticketId)
    S->>T: Đọc trạng thái vé
    alt Nếu Ticket.status != ISSUED
        S-->>A: Ném lỗi TICKET_CANNOT_CANCEL
    else Nếu Trip.status == COMPLETED
        S-->>A: Ném lỗi TICKET_CANNOT_CANCEL (Chuyến đã chạy xong)
    end
    
    S->>T: Cập nhật status = CANCELLED, set cancelledAt
    S->>SE: Cập nhật status = AVAILABLE (Giải phóng ghế)
    S->>B: Đọc danh sách vé trong Booking
    alt Nếu 100% vé đã hủy
        S->>B: Cập nhật status = CANCELLED
    else Nếu hủy một phần (còn vé active)
        S->>B: Cập nhật status = PARTIALLY_CANCELLED
    end
    S-->>A: Trả về phản hồi chi tiết vé đã hủy
```

---

### 2. Thiết kế chuyển tiếp trạng thái đơn đặt vé (Booking State Transitions)

| Tổng số vé | Số vé bị hủy | Trạng thái Booking ban đầu | Trạng thái Booking sau hủy |
| :--- | :--- | :--- | :--- |
| **`N`** | **`N`** (Tất cả) | `PAID` | `CANCELLED` |
| **`N`** | **`K`** (Một phần, $K < N$) | `PAID` | `PARTIALLY_CANCELLED` |
