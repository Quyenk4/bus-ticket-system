# 🔍 Traceability Matrix - BT-P0-TICKET-GENERATION-FIX
## Ma trận truy vết tính năng và kiểm định chất lượng

---

### 1. Bản đồ ma trận truy vết (Traceability Map)

| Mã yêu cầu | Hồ sơ Spec | Thành phần Code | Tệp tin kiểm thử | Báo cáo nghiệm thu |
| :--- | :--- | :--- | :--- | :--- |
| `BT-P0-TICKET-GENERATION-FIX` | `02-spec.md` | `TicketRepository.java`<br>`TicketServiceImpl.java` | `TicketServiceTest.java` | `12-report.md` |

---

### 2. Chi tiết điểm gán mã nguồn (Implementation Mapping Details)

#### 2.1. Tầng Repository
*   **Điểm thay đổi**: Thêm phương thức `findByBookingSeatId` tra cứu O(1).
*   **Liên kết Spec**: [data-model.md #1.7](file:///c:/Doan/bus-ticket-sdd/docs/architecture/data-model.md#L124) - Mối quan hệ BookingSeat.

#### 2.2. Tầng Service
*   **Điểm thay đổi**: Loại bỏ `findAll().stream().filter(...)`.
*   **Liên kết Spec**: Đảm bảo an toàn luồng giao dịch đồng thời và tối ưu bộ nhớ heap JVM.
*   **Hàm kiểm thử**: `generateTickets_Idempotent_ReusesExistingTicket()` verifies that mock returns existing ticket and save is never called.
