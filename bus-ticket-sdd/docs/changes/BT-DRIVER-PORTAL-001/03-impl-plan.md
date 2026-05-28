# Tài liệu 03 - Implementation Details & Arch Design

## 1. Bản vẽ Thiết kế Kiến trúc (Architecture Diagrams)

```mermaid
sequenceDiagram
    autonumber
    actor Driver as Tài xế (DRIVER)
    participant Ctrl as DriverPortalController
    participant Serv as DriverPortalServiceImpl
    participant TripServ as TripService
    participant Repo as TripRepository
    
    Driver->>Ctrl: PATCH /api/v1/driver-portal/trips/{id}/running
    Note over Ctrl: Xác thực quyền JWT: DRIVER
    Ctrl->>Serv: startRunning(tripId)
    Serv->>Repo: findById(tripId)
    Repo-->>Serv: Trả về thông tin chuyến xe
    Serv->>Serv: validateDriverAccess(trip, driver)
    Note over Serv: Kiểm tra trip.driver.id == driver.id
    
    Serv->>TripServ: updateTripStatus(tripId, RUNNING)
    Note over TripServ: Cập nhật trạng thái chuyến xe & giải phóng tài xế
    TripServ-->>Serv: Cập nhật thành công
    
    Serv-->>Ctrl: TripOperationResponse
    Ctrl-->>Driver: HTTP 200 OK (Thành công)
```

---

## 2. Thiết kế chi tiết hàm Phân quyền động (validateDriverAccess)
Hàm kiểm soát quyền truy cập tài xế được cài đặt an toàn tại lớp dịch vụ (Service Layer):
```java
private void validateDriverAccess(Trip trip, Driver driver) {
    if (driver != null && (trip.getDriver() == null || !trip.getDriver().getId().equals(driver.getId()))) {
        throw new AppException(ErrorCode.DRIVER_TRIP_ACCESS_DENIED);
    }
}
```
- **Ý nghĩa:** Nếu đối tượng `driver` khác `null` (tức người dùng hiện tại có vai trò `DRIVER`), hệ thống sẽ đối chiếu mã định danh của tài xế được phân công trên chuyến xe `trip.getDriver().getId()`. Nếu không khớp, trả về ngoại lệ phân quyền `DRIVER_TRIP_ACCESS_DENIED` giúp ngăn chặn triệt để lỗ hổng truy cập chéo dữ liệu (IDOR - Insecure Direct Object Reference).

---

## 3. Sắp xếp danh sách hành khách Manifest tối ưu
Hành khách được sắp xếp trên giao diện của tài xế theo thứ tự vật lý của ghế ngồi trên xe để thuận tiện soát vé khi đi dọc hàng ghế:
```sql
ORDER BY ts.floorNo ASC, ts.rowIndex ASC, ts.columnIndex ASC, t.seatNumber ASC
```
- **Mục đích:** Sắp xếp trước theo số tầng ghế (1 hoặc 2), tiếp đến số hàng ghế và số cột ghế. Cuối cùng sử dụng mã số ghế làm khóa dự phòng (fallback). Cách này tối ưu hóa tối đa hành trình soát vé di chuyển của tài xế hoặc phụ xe.
