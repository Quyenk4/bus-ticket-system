# Tài liệu 01 - Data Sources & Mappings

## 1. Bản đồ Thực thể dữ liệu (Data Entities Mapping)
Nghiệp vụ Cổng điều hành tài xế tương tác chủ yếu với 5 thực thể chính trong Cơ sở dữ liệu:

```mermaid
classDiagram
    direction LR
    class Trip {
        +UUID id
        +String code
        +TripStatus status
        +LocalDateTime departureTime
        +LocalDateTime estimatedArrivalTime
    }
    class Driver {
        +UUID id
        +String code
        +String fullName
        +String email
        +boolean available
    }
    class Ticket {
        +UUID id
        +String code
        +String passengerName
        +TicketStatus status
    }
    class Route {
        +UUID id
        +String name
    }
    class Bus {
        +UUID id
        +String name
        +int seatCount
    }
    Trip --> Driver : Assigned to
    Trip --> Route : Belongs to
    Trip --> Bus : Uses
    Ticket --> Trip : Booked for
```

---

## 2. Liên kết Tài khoản và Hồ sơ Tài xế (Assigned Driver Check)
Do hệ thống phân quyền của Spring Security sử dụng mã định danh JWT chứa thông tin email người dùng (`email`), hệ thống thực hiện ánh xạ động sang thực thể tài xế nội bộ thông qua truy vấn:
`driverRepository.findByEmailAndDeletedAtIsNull(email)`

- **DRIVER Role:** Dịch vụ kiểm tra chương trình (programmatic checking) ở lớp Service đảm bảo tài xế đang đăng nhập trùng khớp với tài xế được gán cho chuyến đi:
  `trip.getDriver().getId().equals(driver.getId())`
  Nếu không khớp, ném ngoại lệ `DRIVER_TRIP_ACCESS_DENIED`.
- **ADMIN / STAFF Roles:** Bỏ qua kiểm tra này, có toàn quyền thao tác.

---

## 3. Lọc danh sách hành khách Manifest (Manifest Filtering)
Danh sách hành khách di chuyển (`Passenger Manifest`) được kết xuất trực tiếp từ bảng `tickets`.
- **Chỉ hiển thị các vé ở trạng thái hợp lệ:** `ISSUED` (Đã phát hành), `CHECKED_IN` (Đã soát vé) và `CANCELLED` (Đã hủy).
- **Loại trừ nghiêm ngặt:** Các giao dịch đặt chỗ chưa thanh toán hoặc đang giữ chỗ tạm thời (`PENDING_PAYMENT`). Lý do là các giao dịch chưa thành công này không đại diện cho hành khách hợp lệ trên chuyến xe thực tế.
