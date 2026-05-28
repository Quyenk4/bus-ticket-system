# Đặc tả (Specification)

## 1. Mô hình dữ liệu (Data Model)

### Bus (Xe khách)
*   `id` (UUID, PK, tự sinh)
*   `code` (String, Unique, Required, tối đa 50 ký tự, định dạng regex `^[A-Z0-9-]+$`)
*   `name` (String, Required, tối đa 100 ký tự)
*   `licensePlate` (String, Unique, Required, tối đa 20 ký tự, biển số xe)
*   `busType` (Enum: `SEAT`, `SLEEPER`, `LIMOUSINE`, Required)
*   `seatCount` (Integer, Required, số lượng ghế, phải > 0)
*   `active` (Boolean, mặc định true)
*   `deletedAt` (LocalDateTime, nullable, dùng cho cơ chế Xóa mềm)
*   `createdAt` (LocalDateTime)
*   `updatedAt` (LocalDateTime)

### BusSeat (Ghế xe khách)
*   `id` (UUID, PK, tự sinh)
*   `bus` (FK tới Bus, ManyToOne, Fetch LAZY, Required)
*   `seatNumber` (String, Required, mã số ghế như A01, B01, L1-01...)
*   `floorNo` (Integer, Required, số tầng: 1 hoặc 2)
*   `rowIndex` (Integer, Required, chỉ số hàng ghế, bắt đầu từ 0)
*   `columnIndex` (Integer, Required, chỉ số cột ghế, bắt đầu từ 0)
*   `seatType` (Enum: `NORMAL`, `VIP`, `BED`, Required)
*   `active` (Boolean, mặc định true)
*   `deletedAt` (LocalDateTime, nullable, dùng cho cơ chế Xóa mềm)
*   `createdAt` (LocalDateTime)
*   `updatedAt` (LocalDateTime)

> [!NOTE]
> Tổ hợp `(bus_id, seat_number)` được thiết lập ràng buộc duy nhất (`UniqueConstraint`) trong cơ sở dữ liệu để ngăn ngừa việc tạo trùng mã số ghế trên cùng một xe.

---

## 2. Hợp đồng API (API Contract)

Tất cả các endpoint trả về định dạng JSON chuẩn `ApiResponse<T>`.

### Các Endpoint của Xe khách (Bus Endpoints)
*   **`GET /api/v1/buses`** (Xem danh sách xe khách có phân trang, hỗ trợ tìm kiếm theo từ khóa `search` và lọc theo trạng thái `active`)
*   **`GET /api/v1/buses/{id}`** (Xem thông tin chi tiết một xe khách - không lồng danh sách ghế để tối ưu hiệu năng)
*   **`GET /api/v1/buses/{id}/seats`** (Xem danh sách sơ đồ ghế của xe khách đó, sắp xếp theo tầng `floorNo` tăng dần, hàng `rowIndex` tăng dần, cột `columnIndex` tăng dần)
*   **`POST /api/v1/buses`** (Tạo mới một xe khách và tự động sinh toàn bộ sơ đồ ghế ban đầu)
*   **`PUT /api/v1/buses/{id}`** (Cập nhật thông tin xe khách. Nếu thay đổi `busType` hoặc `seatCount`, hệ thống tự động xóa cứng các ghế cũ và sinh lại ghế mới nếu xe chưa có chuyến đi `Trip` nào gắn liền)
*   **`PATCH /api/v1/buses/{id}/status?active={true/false}`** (Thay đổi trạng thái kích hoạt hoặc Xóa mềm xe khách. Khi `active = false`, thực hiện xóa mềm xe và lan truyền soft-delete đến toàn bộ các ghế thuộc xe đó)

---

## 3. Quy tắc Phân quyền (Permission Rules)

*   **ADMIN**: Có toàn quyền thực hiện các thao tác CRUD và đổi trạng thái (`GET`, `POST`, `PUT`, `PATCH`).
*   **STAFF**: Chỉ có quyền đọc dữ liệu (`GET`), bao gồm lấy danh sách, xem chi tiết và xem sơ đồ ghế của xe khách. Các thao tác ghi sẽ bị chặn với lỗi `403 Forbidden`.
*   **DRIVER / CUSTOMER**: Bị từ chối truy cập toàn bộ các endpoint thuộc module Xe khách (HTTP 403 Forbidden).

---

## 4. Quy tắc Kiểm tra dữ liệu (Validation Rules)

*   **Mã xe khách (code)**: Bắt buộc, không quá 50 ký tự, là duy nhất và phải khớp với biểu thức chính quy Regex `^[A-Z0-9-]+$`.
*   **Tên xe khách (name)**: Bắt buộc, không quá 100 ký tự.
*   **Biển số xe (licensePlate)**: Bắt buộc, không quá 20 ký tự, là duy nhất trên hệ thống.
*   **Loại xe (busType)**: Bắt buộc, thuộc một trong ba giá trị: `SEAT`, `SLEEPER`, `LIMOUSINE`.
*   **Số lượng ghế (seatCount)**: Bắt buộc, phải lớn hơn `0`.

---

## 5. Quy tắc sinh sơ đồ ghế (Seat Map Generation Rules)

*   **Loại xe `SEAT` (Xe ghế ngồi)**:
    *   Tầng: Cố định 1 tầng (`floorNo` = 1).
    *   Số lượng cột: 4 cột (`columnIndex` từ `0` đến `3`).
    *   Mã số ghế (`seatNumber`): Định dạng `A%02d` (ví dụ: `A01`, `A02`, ... `A16`).
    *   Loại ghế (`seatType`): Cố định là `NORMAL` (Ghế thường).
    *   Tính vị trí: Hàng `rowIndex = (i - 1) / 4`, cột `columnIndex = (i - 1) % 4`.
*   **Loại xe `SLEEPER` (Xe giường nằm)**:
    *   Tầng: 2 tầng (`floorNo` = 1 hoặc 2), phân bổ đều số lượng ghế (ví dụ: 40 chỗ thì tầng 1 có 20 ghế, tầng 2 có 20 ghế. Nếu số lẻ, tầng 1 nhiều hơn tầng 2 một ghế).
    *   Số lượng cột mỗi tầng: 3 cột (`columnIndex` từ `0` đến `2`).
    *   Mã số ghế (`seatNumber`): Tầng 1 bắt đầu bằng chữ `A` (ví dụ: `A01`, `A02`...); Tầng 2 bắt đầu bằng chữ `B` (ví dụ: `B01`, `B02`...).
    *   Loại ghế (`seatType`): Cố định là `BED` (Giường nằm).
    *   Tính vị trí mỗi tầng: Hàng `rowIndex = (i - 1) / 3`, cột `columnIndex = (i - 1) % 3` (tính riêng cho từng tầng).
*   **Loại xe `LIMOUSINE` (Xe Limousine)**:
    *   Tầng: 2 tầng (`floorNo` = 1 hoặc 2), phân bổ đều số lượng ghế.
    *   Số lượng cột mỗi tầng: 2 cột (`columnIndex` từ `0` đến `1`).
    *   Mã số ghế (`seatNumber`): Tầng 1 bắt đầu bằng tiền tố `L1-` (ví dụ: `L1-01`, `L1-02`...); Tầng 2 bắt đầu bằng tiền tố `L2-` (ví dụ: `L2-01`, `L2-02`...).
    *   Loại ghế (`seatType`): Cố định là `VIP` (Ghế VIP).
    *   Tính vị trí mỗi tầng: Hàng `rowIndex = (i - 1) / 2`, cột `columnIndex = (i - 1) % 2`.

---

## 6. Xử lý Lỗi (Error Handling)

Hệ thống trả về các mã lỗi nghiệp vụ tập trung thông qua `AppException` và `ErrorCode`:
*   `BUS_NOT_FOUND` (HTTP 404): Không tìm thấy xe khách theo ID.
*   `DUPLICATE_BUS_CODE` (HTTP 400): Mã xe khách đã tồn tại trên hệ thống.
*   `DUPLICATE_LICENSE_PLATE` (HTTP 400): Biển số xe đã tồn tại trên hệ thống.
*   `BUS_HAS_TRIPS` (HTTP 400): Không thể sửa đổi loại xe hoặc thay đổi số lượng ghế để tái sinh sơ đồ ghế của xe đã có chuyến đi (`Trip`).
*   `BUS_CODE_INVALID` (HTTP 400): Mã xe khách chỉ gồm chữ in hoa, số và dấu gạch ngang (không hợp lệ Regex).
