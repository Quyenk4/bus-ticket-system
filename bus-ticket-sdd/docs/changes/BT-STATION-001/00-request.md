# BT-STATION-001: Quản lý bến xe & Điểm đón/Điểm trả (Station & Pickup/Dropoff Point Management)

## 1. Yêu cầu nghiệp vụ (Business Request)
Triển khai cấu trúc dữ liệu nền tảng và API để Quản lý bến xe (Stations), Điểm đón (Pickup Points), và Điểm trả (Dropoff Points) trong Hệ thống vé xe buýt (Bus Ticket System). Module này rất cần thiết cho việc định nghĩa tuyến đường, lên lịch chuyến đi, đặt vé và điểm danh của tài xế trong tương lai.

## 2. Phạm vi (Scope)
*   **Backend:**
    *   Tạo các Entity: `Station`, `PickupPoint`, `DropoffPoint`.
    *   Triển khai các Repository hỗ trợ Xóa mềm (Soft Delete).
    *   Tạo các REST API cho các thao tác CRUD.
    *   Triển khai Phân quyền (role-based access control) (ADMIN: toàn quyền CRUD, STAFF: chỉ xem).
*   **Frontend (Internal Web):**
    *   Tạo giao diện (UI) để Quản lý bến xe (Station Management) tại đường dẫn `/internal/admin/stations`.
    *   Tạo giao diện (UI) để quản lý Điểm đón/Điểm trả trong chế độ xem chi tiết của một Station.

## 3. Ngoài phạm vi (Out of Scope)
*   Tích hợp Google Maps API để phân tích vị trí địa lý hoặc hiển thị bản đồ.
*   Quản lý tuyến đường (kết nối các bến xe).
*   Quản lý chuyến đi (Trip management).
*   Customer Web UI để tìm kiếm bến xe.

## 4. Tiêu chí nghiệm thu (Acceptance Criteria)
*   [ ] Cấu trúc cơ sở dữ liệu (Database schema) phản ánh các Entity `Station`, `PickupPoint`, và `DropoffPoint` với mối quan hệ 1-N.
*   [ ] Chiến lược Xóa mềm (Soft Delete) được triển khai đầy đủ (không có xóa cứng).
*   [ ] Các REST API tuân thủ quy ước đặt tên và các tiêu chuẩn `ApiResponse<T>` hiện có.
*   [ ] Các quy tắc Kiểm tra dữ liệu (Validation) (mã code duy nhất, giới hạn tọa độ) được thực thi.
*   [ ] Internal Web UI cung cấp các tính năng CRUD được giới hạn cho role ADMIN.
*   [ ] Role STAFF chỉ có thể xem dữ liệu bến xe và điểm.
*   [ ] Các role CUSTOMER và DRIVER không có quyền truy cập vào các endpoint quản lý này.
