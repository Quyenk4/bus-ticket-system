# 🔗 Traceability Matrix: [Ticket ID]

Tài liệu này truy xuất nguồn gốc từ yêu cầu đến code và test.

---

## 1. Requirements to Implementation

| Req ID | Description | Component | Source File |
|--------|-------------|-----------|-------------|
| REQ-01 | Seat holding | Backend | `SeatService.java` |

---

## 2. Implementation to Testing

| Source File | Test Case | Status |
|-------------|-----------|--------|
| `SeatService.java` | `testHoldSeat()` | ✅ PASS |

---

## 3. API Contract Traceability

| Endpoint | Spec Pack Section | Implementation |
|----------|-------------------|----------------|
| `POST /api/seats/hold` | Section 4.1 | `SeatController.java` |
