# 🗺️ Implementation Plan - BT-TRIP-ASSIGNMENT-LOGIC-FIX
## Kế hoạch thực thi chỉnh sửa logic điều động

1.  **Backend**: Thêm trường và ánh xạ JPA trong thực thể Bus/Driver, sửa đổi logic kiểm tra trong hàm `createTrip`/`updateTrip`.
2.  **Controller**: Thêm bộ lọc `departureStationId` và `departureTime` khi liệt kê xe/tài xế.
3.  **Frontend**: Cấu trúc lại `TripFormModal.jsx`, vô hiệu hóa dropdown xe/tài xế cho tới khi chọn xong Tuyến đi và Giờ đi.