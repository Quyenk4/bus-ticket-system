# Kế Hoạch Triển Khai (Implementation Plan)

## 1. API Integration Layer
Tạo file `src/api/busApi.js` cung cấp đầy đủ các phương thức kết nối backend:
- `getAllBuses(params)`
- `getBusById(id)`
- `getBusSeats(id)`
- `createBus(data)`
- `updateBus(id, data)`
- `updateBusStatus(id, active)`

## 2. Bus Management Page
- Thiết lập `BusManagementPage.jsx` làm trang quản lý trung tâm.
- Tích hợp bộ lọc và phân trang.
- Quản lý form `BusFormModal`.

## 3. Bus Detail Page & Seat Visualizer
- Xây dựng `BusDetailPage.jsx`.
- Gọi `getBusSeats` và truyền cho component `SeatLayoutVisualizer`.
- Tại `SeatLayoutVisualizer`, nhóm ghế theo `floorNo`, tạo grid theo max row/col, render CSS trực quan tương ứng loại xe.

## 4. Modal Form & Validation
- Code, LicensePlate tự động in hoa.
- Validation bắt buộc nhập cho các trường. Số ghế > 0.
- RBAC: Ẩn các thao tác sửa đổi với STAFF.
