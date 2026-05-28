# 📑 Specification - BT-CUSTOMER-ALL-TRIPS
## Đặc tả quy định hiển thị tất cả chuyến đi

*   **Ràng buộc lọc**: Chỉ hiển thị chuyến đi thỏa mãn:
    1.  `departureTime >= serverTimeNow`.
    2.  `trip.status == SCHEDULED` hoặc `BOARDING`.
    3.  Tuyến đường của chuyến xe phải đang hoạt động (`active = true`).
*   **Định dạng Sắp xếp**: Tăng dần theo thời gian khởi hành (`departureTime ASC`).
*   **Tiêu đề phân đoạn**: Hiển thị chữ *"Các chuyến đang mở bán"* thay vì *"Kết quả tìm kiếm"*.