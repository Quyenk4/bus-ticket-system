# Self-Review | BT-STATION-001-FE

## Checklist
- [x] Giao diện sử dụng đúng tông màu Navy Blue + Gold đồng bộ với branding chung.
- [x] Layout sử dụng cấu trúc `InternalLayout` chứa `Sidebar` (bên trái), `Header` (bên trên) và `Content Area` (ở giữa).
- [x] Các nhãn (Label) và thông điệp hiển thị hoàn toàn bằng Tiếng Việt 100%.
- [x] Tích hợp đầy đủ trạng thái Loading (hiệu ứng xoay tròn và opacity) cùng Empty State (hình ảnh minh họa và thông báo) khi không có dữ liệu.
- [x] Các Badge trạng thái hiển thị đúng màu sắc trực quan (Xanh lục cho "Đang hoạt động", Xám cho "Tạm ngưng").
- [x] Logic phân quyền hoạt động hoàn hảo:
  - ADMIN có toàn quyền thực hiện các thao tác CRUD.
  - STAFF bị vô hiệu hóa (disabled) các nút hành động (Tạo mới, Cập nhật, Vô hiệu hóa/Kích hoạt), đồng thời khi hover hiển thị tooltip báo lỗi quyền hạn bằng Tiếng Việt ("Bạn không có quyền thực hiện chức năng này").
  - CUSTOMER và DRIVER bị chặn ngay lập tức thông qua `ProtectedRoute` khi cố gắng truy cập cổng nội bộ `/internal/admin/stations`.
- [x] Validate dữ liệu biểu mẫu (Form Validation) chặt chẽ cho cả Bến xe và Điểm đón/trả:
  - Bến xe: Bắt buộc nhập `code`, `name`, `address`, `province`. Kinh độ và Vĩ độ phải là số hợp lệ nếu nhập.
  - Điểm đón/trả: Bắt buộc nhập `name`, `address`, `displayOrder` (phải là số nguyên >= 0). Kinh độ và Vĩ độ phải là số hợp lệ nếu nhập.
- [x] Không tích hợp Google Maps API theo đúng yêu cầu; tọa độ chỉ là các trường nhập số văn bản thông thường.
- [x] Trang chi tiết Bến xe (`StationDetailPage`) được thiết kế dạng trang riêng biệt (`/internal/admin/stations/:id`) với cấu trúc Tabs rõ ràng cho Điểm đón và Điểm trả, tạo không gian mở rộng tối đa.
- [x] Hệ thống thông báo thành công/thất bại trực quan, tức thì sau mỗi tác vụ CRUD.
- [x] Axios Client đính kèm Bearer Token chính xác trên mọi API request.
- [x] Dự án pass `npm run build` thành công mà không có bất kỳ lỗi build nào.

## Kiến trúc & Trách nhiệm Component
- Component được thiết kế tách biệt và tái sử dụng tốt:
  - `StationTable.jsx` độc lập hiển thị danh sách bến xe và quản lý tương tác.
  - `PickupPointTable.jsx` và `DropoffPointTable.jsx` hiển thị chuyên biệt các điểm đón/trả.
  - `StationFormModal.jsx` và `PointFormModal.jsx` cô lập logic nhập liệu và validation biểu mẫu.
  - `StatusBadge.jsx` chuẩn hóa nhãn trạng thái trực quan.
