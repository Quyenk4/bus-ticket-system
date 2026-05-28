# Black-box Test Cases | BT-BUS-001-FE

| Test ID | Tính năng | Mô tả Test Case | Dữ liệu đầu vào | Kết quả mong đợi |
|---------|-----------|-----------------|-----------------|-------------------|
| TC_BUS_01 | Danh sách | Tải trang danh sách xe khách với vai trò ADMIN. | Truy cập `/internal/admin/buses` bằng tài khoản `admin@busticket.com`. | Bảng danh sách xe hiển thị dữ liệu phân trang. Nút "Thêm mới" xuất hiện và click được. |
| TC_BUS_02 | Tìm kiếm | Tìm kiếm xe khách theo biển số hoặc mã xe. | Gõ `51B` vào ô tìm kiếm. | Danh sách chỉ hiện các xe có biển số chứa `51B` hoặc mã xe chứa `51B`. |
| TC_BUS_03 | Thêm mới (Thành công) | Tạo một xe giường nằm mới. | Click "Thêm xe mới". Điền Mã: `TEST-BUS`, Biển số: `51B-88888`, Tên: `Xe Bus Test`, Loại: `SLEEPER`, Số ghế: `40`. Click Lưu. | Thông báo tạo thành công. Modal đóng. Danh sách được cập nhật và hiển thị xe vừa tạo. |
| TC_BUS_04 | Thêm mới (Lỗi Validation) | Tạo xe nhưng để trống trường bắt buộc. | Xóa rỗng trường Mã xe. Click Lưu. | Form báo lỗi không thể submit. Khung input hiện viền đỏ hoặc thông báo lỗi tương ứng. |
| TC_BUS_05 | Sửa thông tin (Thành công) | Cập nhật tên xe. | Click nút "Sửa" trên dòng xe bất kỳ. Sửa tên xe thành `Tên Mới`. Click Lưu. | Thông báo sửa thành công. Modal đóng. Dòng dữ liệu được cập nhật trực tiếp tại bảng. |
| TC_BUS_06 | Thay đổi Trạng thái | Vô hiệu hóa một xe đang hoạt động. | Click nút "Vô hiệu hóa". | Hộp thoại Xác nhận hiện lên. Nhấn OK => Chuyển trạng thái sang `Tạm ngưng`. Nút đổi thành "Kích hoạt". |
| TC_BUS_07 | Chi tiết Xe & Sơ đồ Ghế | Mở chi tiết xe và xem layout. | Click nút "Chi tiết" hoặc mã xe. | Chuyển sang `/internal/admin/buses/:id`. Thông tin xe hiển thị. Component `SeatLayoutVisualizer` hiển thị sơ đồ (có thể là 2 tầng, chia hàng cột). |
| TC_BUS_08 | Phân quyền (STAFF) | Truy cập trang danh sách và chi tiết bằng STAFF. | Đăng nhập tài khoản STAFF. Truy cập `/internal/admin/buses`. | Xem được danh sách và chi tiết. Nút Thêm mới, Sửa, Đổi trạng thái bị disable mờ đi. Khi di chuột vào hiện dòng chữ cảnh báo. |
