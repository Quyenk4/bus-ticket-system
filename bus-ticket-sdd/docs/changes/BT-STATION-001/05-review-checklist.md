# Danh sách kiểm tra đánh giá (Review Checklist)

## Kiến trúc (Architecture)
- [ ] 3 Entity riêng biệt (`Station`, `PickupPoint`, `DropoffPoint`) đã tồn tại thay vì một Entity Point chung chung.
- [ ] Các mối quan hệ 1-N được ánh xạ chính xác giữa Station và các Point.
- [ ] `displayOrder` đã được bao gồm trong các Entity Point.

## Bảo mật & Phân quyền (Security & Authorization)
- [ ] Role ADMIN có toàn quyền khả năng CRUD.
- [ ] Role STAFF bị giới hạn ở khả năng chỉ xem.
- [ ] Role DRIVER bị từ chối truy cập.
- [ ] Role CUSTOMER bị từ chối truy cập.
- [ ] Các Endpoint được bảo vệ bằng cách sử dụng `@PreAuthorize`.

## Thiết kế API (API Design)
- [ ] Các Endpoint tuân thủ quy ước đặt tên (`/api/v1/stations`, `/api/v1/stations/{stationId}/pickup-points`, v.v.).
- [ ] Các endpoint chung chung `/points` KHÔNG được sử dụng.
- [ ] Kiểm tra dữ liệu payload của request đã được kích hoạt (ví dụ: giới hạn tọa độ, các trường bắt buộc).
- [ ] Các response sử dụng `ApiResponse<T>`.

## Triển khai UI (Internal Web) (UI Implementation)
- [ ] Quản lý bến xe nằm tại `/internal/admin/stations`.
- [ ] Ngôn ngữ tiếng Việt được sử dụng cho tất cả các nhãn (labels).
- [ ] Thiết kế phù hợp với `DESIGN_GUIDE.md` và các quy tắc thương hiệu.
- [ ] Giao diện chi tiết (Detail view) phân tách chính xác Điểm đón và Điểm trả thành các tab.

## Xóa mềm (Soft Delete)
- [ ] Các Entity sử dụng các trường `active` và `deletedAt`.
- [ ] KHÔNG thực hiện các thao tác xóa cứng (`DELETE FROM ...` hoặc `repository.delete()`).
- [ ] Các truy vấn đọc (Read queries) tự động loại trừ các bản ghi không hoạt động/đã xóa.
