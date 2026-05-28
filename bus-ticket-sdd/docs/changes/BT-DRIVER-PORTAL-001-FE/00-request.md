# Tài liệu 00 - Request Specification

## 1. Yêu cầu Nghiệp vụ Giao diện (Frontend Business Requirements)
Phân hệ **Giao diện Cổng điều hành dành cho Tài xế** (`Frontend Driver Operation Portal` - mã ticket `BT-DRIVER-PORTAL-001-FE`) được phát triển để cung cấp giao diện hiển thị chuyên biệt cho Tài xế (`DRIVER`) thực hiện điều phối chuyến đi thời gian thực trực tiếp trên màn hình thiết bị di động, đồng thời hỗ trợ Quản trị viên (`ADMIN`) và Nhân viên điều hành (`STAFF`) giám sát.

### 1.1. Yêu cầu Trải nghiệm cho Tài xế (DRIVER UX Priority)
- **Tập trung hoạt động di động (Mobile-first):** Tài xế làm việc chủ yếu trên điện thoại di động trong khoang lái xe. Giao diện phải được tối ưu hiển thị ở chiều rộng màn hình tối thiểu 375px (In-phone view), không xuất hiện thanh cuộn ngang gây cản trở thao tác.
- **Kích thước phần tử chạm lớn:** Chiều cao của toàn bộ các nút bấm hành động điều hành và chuyển hướng tối thiểu là **48px** (`min-h-[48px]`), đảm bảo dễ bấm bằng một tay khi đang trên cabin.
- **Thanh điều khiển cố định đáy di động (Sticky Bottom Actions):** Các nút hành động chính của chuyến đi và soát vé được ghim cố định ở cạnh đáy màn hình, luôn hiển thị trong tầm mắt và tầm tay lái xe ngay cả khi đang cuộn xem danh sách hành khách Manifest dài.
- **Cảnh báo an toàn điều phối:** Khi tài xế xác nhận "Hoàn thành chuyến" nhưng vẫn còn hành khách đặt vé chưa soát (`notCheckedInCount > 0`), hệ thống hiển thị popup cảnh báo chi tiết, liệt kê rõ số lượng và danh sách mã số ghế chưa soát để tránh bỏ sót hành khách trước khi kết thúc chuyến đi.

---

## 2. Phạm vi Dự án (Project Scope)

### 2.1. Nằm trong Phạm vi (In-scope)
- Xây dựng tệp API Client `driverPortalApi.js` kết nối các endpoints Backend của phân hệ.
- Thiết lập định tuyến `/internal/driver/trips` và `/internal/driver/trips/:tripId` bảo mật qua `ProtectedRoute`.
- Tinh chỉnh Sidebar hiển thị rút gọn cho vai trò `DRIVER` và hiển thị thêm cho `ADMIN`/`STAFF`.
- Phát triển màn hình Danh sách chuyến xe (`DriverPortalTripsPage.jsx`) tích hợp xương tải (Skeleton UI), bảng màu trạng thái xe chuẩn hóa và thanh tiến độ % lấp đầy ghế.
- Phát triển màn hình Chi tiết chuyến xe (`DriverPortalTripDetailPage.jsx`) tích hợp Sticky bottom actions, Passenger manifest dạng thẻ di động và cảnh báo chưa soát vé.
- Viết 12 tài liệu SDD Tiếng Việt chi tiết.

### 2.2. Nằm ngoài Phạm vi (Out-of-scope)
- Giao diện người dùng Web khách hàng (Customer Web).
- Tích hợp điều hướng bản đồ số thực tế.
- Hỗ trợ soát vé khi không có kết nối mạng (Offline check-in).
