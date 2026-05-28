# Tài liệu 08 - Giao diện Black-box Test Cases

Danh sách 10 kịch bản kiểm thử hộp đen chi tiết bảo vệ toàn diện giao diện Cổng điều hành tài xế:

### TC-01: Kiểm tra Sidebar hiển thị đúng vai trò tài xế (DRIVER)
- **Đầu vào:** Đăng nhập dưới vai trò DRIVER.
- **Mong đợi:** Sidebar chỉ hiển thị hai mục: "Chuyến của tôi" và "Soát vé". Tất cả các menu quản lý quản trị khác đều bị ẩn.

### TC-02: Kiểm tra Sidebar hiển thị đúng vai trò Quản lý (ADMIN/STAFF)
- **Đầu vào:** Đăng nhập dưới vai trò ADMIN hoặc STAFF.
- **Mong đợi:** Sidebar hiển thị toàn bộ menu quản lý cũ và xuất hiện thêm mục "Điều hành chuyến xe" dẫn tới `/internal/driver/trips`.

### TC-03: Kiểm tra danh sách chuyến xe được phân công
- **Đầu vào:** Lái xe truy cập `/internal/driver/trips`.
- **Mong đợi:**
  - Hiển thị Skeleton UI trong lúc tải.
  - Lắp ráp danh sách chuyến hoạt động hôm nay và sắp tới.
  - Mỗi chuyến xe hiển thị đầy đủ thông số và thanh đo % lấp đầy ghế ngồi trực quan.

### TC-04: Kiểm tra chi tiết chuyến xe phân công
- **Đầu vào:** Tài xế bấm "Xem chi tiết" chuyến xe của mình.
- **Mong đợi:** Giao diện chi tiết chuyến xe tải thành công đầy đủ 5 thẻ chỉ số thống kê và danh sách hành khách Manifest.

### TC-05: Kiểm tra ngăn chặn truy cập chuyến xe người khác (IDOR)
- **Đầu vào:** Tài xế cố tình truy cập thủ công vào URL `/internal/driver/trips/{otherTripId}` (của lái xe khác).
- **Mong đợi:** Hiển thị màn hình báo lỗi màu đỏ trực quan: *"Tài xế không có quyền truy cập chuyến xe này"* cùng nút bấm "Tải lại / Quay lại danh sách".

### TC-06: Kiểm tra chuyển trạng thái SCHEDULED ➔ BOARDING (Đón khách)
- **Đầu vào:** Xe đang ở trạng thái `SCHEDULED`. Click nút "Bắt đầu đón khách" (hoặc "Boarding" trên mobile).
- **Mong đợi:** Nút bấm bị vô hiệu hóa lập tức trong lúc API xử lý. Sau khi gọi thành công, trang tự động làm mới trạng thái mới là `BOARDING` mà không cần F5.

### TC-07: Kiểm tra chuyển trạng thái BOARDING ➔ RUNNING (Khởi hành)
- **Đầu vào:** Xe đang ở trạng thái `BOARDING`. Click nút "Khởi hành xe".
- **Mong đợi:** Nút bấm bị vô hiệu hóa lập tức. Gọi API thành công ➔ Chuyển trạng thái xe sang `RUNNING`, lái xe chuyển sang trạng thái bận lái ➔ Làm mới dữ liệu.

### TC-08: Kiểm tra chuyển trạng thái RUNNING ➔ COMPLETED khi còn khách chưa check-in
- **Đầu vào:** Chuyến xe đang chạy (`RUNNING`) nhưng còn 2 khách chưa soát vé. Bấm nút "Hoàn thành chuyến".
- **Mong đợi:** Hệ thống bật lên Popup cảnh báo: *"Chuyến xe vẫn còn 2 hành khách chưa thực hiện soát vé"*, liệt kê rõ danh sách số ghế còn thiếu (Ví dụ: `A03`, `A07`) kèm nút "Quay lại" và "Vẫn hoàn thành". Bấm "Vẫn hoàn thành" ➔ Hoàn thành chuyến xe thành công và giải phóng tài xế ➔ Làm mới giao diện.

### TC-09: Kiểm tra liên kết Soát vé nhanh trên hành khách chưa check-in
- **Đầu vào:** Tìm hành khách có trạng thái "Chưa soát vé" (`ISSUED`) trên manifest. Click nút "Soát vé".
- **Mong đợi:** Trình duyệt chuyển hướng mượt mà sang `/internal/check-in?ticketCode=TICKET-...`, tự động điền mã vé, tập trung con trỏ chuột vào ô nhập và tự động cuộn xuống phần nhập mã thủ công.

### TC-10: Kiểm tra Responsive Layout trên màn hình nhỏ 375px
- **Đầu vào:** Giả lập kích thước màn hình 375px (iPhone SE).
- **Mong đợi:**
  - Danh sách manifest tự động chuyển thành card dọc xếp chồng.
  - Các chỉ số thống kê co giãn đều đặn.
  - Nút Soát vé ghim cứng cố định dưới đáy màn hình nổi bật, dễ thao tác.
  - Không có hiện tượng tràn màn hình ngang.
