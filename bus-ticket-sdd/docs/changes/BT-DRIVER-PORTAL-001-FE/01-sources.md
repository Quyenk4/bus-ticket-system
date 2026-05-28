# Tài liệu 01 - Data Sources & DTO Mappings

## 1. Kết nối Backend APIs
Giao diện cổng điều hành tài xế kết nối trực tiếp với 8 endpoints backend chuyên biệt thông qua tệp tin API client `driverPortalApi.js` sử dụng thư viện `axiosClient` toàn cục.

Cấu trúc luồng nhận diện dữ liệu chính phản hồi từ DTO Backend:

```mermaid
graph TD
    A[driverPortalApi.js] -->|getTodayTrips| B[DriverTripResponse]
    A -->|getUpcomingTrips| B[DriverTripResponse]
    A -->|getTripDetail| B[DriverTripResponse]
    A -->|getPassengerManifest| C[PassengerManifestResponse]
    A -->|getTripSummary| D[DriverTripSummaryResponse]
```

---

## 2. Ánh xạ trạng thái và Màu sắc chuẩn hệ thống (Status Badges Mapping)
Để đảm bảo tính trực quan và đồng bộ trong trải nghiệm người dùng, các trạng thái của Chuyến xe (`TripStatus`) và Vé (`TicketStatus`) được dịch nghĩa tiếng Việt và gán màu badge tương ứng:

### 2.1. Trạng thái Chuyến xe (TripStatus)
- `SCHEDULED` (Đã lên lịch): **Màu Xanh Dương** (`bg-blue-50 text-blue-700 border-blue-200`). Đại diện cho chuyến xe chuẩn bị vận hành.
- `BOARDING` (Đang đón khách): **Màu Vàng/Cam** (`bg-amber-50 text-amber-700 border-amber-200`). Lái xe đang soát khách lên.
- `RUNNING` (Đang chạy): **Màu Xanh Lá** (`bg-emerald-50 text-emerald-700 border-emerald-200`). Xe đang trên hành trình di chuyển.
- `COMPLETED` (Hoàn thành): **Màu Xám** (`bg-gray-100 text-gray-700 border-gray-200`). Chuyến xe kết thúc an toàn.
- `CANCELLED` (Đã hủy): **Màu Đỏ** (`bg-red-50 text-red-700 border-red-200`).

### 2.2. Trạng thái Vé hành khách (TicketStatus)
- `ISSUED` (Chưa soát vé): **Màu Xanh Dương** (`bg-blue-50 text-blue-700`). Hiển thị nút bấm **[Soát vé]** nhanh.
- `CHECKED_IN` (Đã check-in): **Màu Xanh Lá** (`bg-emerald-50 text-emerald-700`). Không hiển thị nút bấm soát vé.
- `CANCELLED` (Đã hủy): **Màu Xám** (`bg-gray-50 text-gray-500`). Không hiển thị nút bấm soát vé.
