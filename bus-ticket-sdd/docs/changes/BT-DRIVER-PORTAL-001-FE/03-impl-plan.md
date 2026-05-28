# Tài liệu 03 - UX Implementation & Architecture Design

## 1. Giao diện Tương thích Đa thiết bị (Responsive Layout Rules)

### 1.1. Mobile View (Chiều rộng màn hình tối thiểu 375px)
- **Danh sách chuyến xe:** Các card hiển thị full width (`w-full`), thiết kế bo tròn 2xl mượt mà.
- **Danh sách hành khách (Manifest):** Chuyển từ định dạng bảng (Table) sang danh sách card xếp chồng theo chiều dọc (`flex flex-col gap-4`).
- **Thanh điều khiển cố định đáy (Sticky Bottom Action Bar):** Ghim cố định ở chân màn hình điện thoại (`fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur shadow-xl`). Thanh này chứa các nút bấm Boarding, Running, Complete hoặc Soát vé nhanh với kích thước lớn (`min-h-[48px]`), đảm bảo lái xe dễ thao tác bằng một tay.

### 1.2. Desktop View (Màn hình lớn)
- **Danh sách chuyến xe:** Sắp xếp dạng lưới 3 cột (`grid grid-cols-3 gap-6`).
- **Danh sách hành khách (Manifest):** Hiển thị bảng dữ liệu ngang truyền thống có thanh tiêu đề cố định khi cuộn (`sticky top-0 w-full text-left`).
- **Thanh điều khiển:** Nằm cố định ở đầu trang bên cạnh tiêu đề chuyến đi.

---

## 2. Phòng chống click đúp (Double-click Protection)
- Trong quá trình cập nhật trạng thái chuyến xe (gửi yêu cầu PATCH lên backend), các nút Boarding, Running và Complete sẽ ngay lập tức bị vô hiệu hóa thông qua cờ trạng thái tải: `disabled={isActionLoading}`.
- Tránh tuyệt đối các sự cố gửi trùng lặp yêu cầu mạng hoặc lỗi xung đột chuyển đổi trạng thái không mong muốn.

---

## 3. Quy trình Tự động cập nhật trạng thái (Auto-Refresh Logic)
- Sau khi thực hiện thành công bất kỳ thao tác nghiệp vụ nào (Boarding, Chạy xe, Hoàn thành), hàm callback sẽ tự động kích hoạt tiến trình tải lại toàn bộ thông tin chi tiết chuyến đi, chỉ số thống kê check-in và danh sách hành khách Manifest:
  ```javascript
  await fetchTripDetails();
  ```
- Không yêu cầu người dùng phải bấm nút F5 hoặc tải lại trình duyệt thủ công, mang đến trải nghiệm thời gian thực mượt mà.
