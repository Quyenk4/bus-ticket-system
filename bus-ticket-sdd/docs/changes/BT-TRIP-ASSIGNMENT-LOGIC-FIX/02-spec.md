# 📑 Specification - BT-TRIP-ASSIGNMENT-LOGIC-FIX
## Đặc tả quy tắc nghiệp vụ (Business Rules)

*   **Quy tắc 1 (Vị trí)**: `bus.currentStationId == trip.departureStationId` hoặc là `null` (cho dữ liệu cũ/seed).
*   **Quy tắc 2 (Thời gian)**: `bus.availableFrom <= trip.departureTime` hoặc là `null`.
*   **Quy tắc 3 (Nghỉ ngơi Cooldown)**: Khi chuyển trạng thái Trip sang `COMPLETED`, `currentStation` cập nhật về trạm đến (`arrivalStation`), `availableFrom` cập nhật về `completionTime + 30 phút`.