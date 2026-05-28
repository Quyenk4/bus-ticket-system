# 08-blackbox-testcases.md: Ca Kiểm thử Kiểm tra Giao diện BT-REPORT-001-FE

| ID Ca kiểm thử | Chức năng kiểm tra | Hành động thực hiện | Kết quả mong đợi (Expected Output) |
|---|---|---|---|
| TC-FE-001 | Phân quyền ADMIN | Đăng nhập tài khoản admin@test.com / 123456 | Thấy menu Báo cáo, truy cập được trang, nạp đủ 10 thẻ tổng quan hôm nay và tháng này. |
| TC-FE-002 | Phân quyền STAFF | Đăng nhập tài khoản staff@test.com / 123456 | Thấy menu Báo cáo, truy cập được trang thành công. |
| TC-FE-003 | Phân quyền DRIVER | Đăng nhập tài khoản driver@test.com / 123456 | Không thấy menu. Truy cập cứng URL bị đẩy lùi về trang `/internal`. |
| TC-FE-004 | Phân quyền CUSTOMER | Đăng nhập tài khoản customer@test.com / 123456 | Không thấy menu. Truy cập cứng URL bị đẩy lùi về trang đăng nhập. |
| TC-FE-005 | Cảnh báo khoảng ngày | Đặt Từ ngày lớn hơn Đến ngày, bấm Áp dụng bộ lọc | Hiện thông báo cảnh báo "Ngày bắt đầu không được lớn hơn ngày kết thúc" ngay trên màn hình. |
| TC-FE-006 | Phím tắt khoảng ngày | Bấm chọn phím tắt "7 ngày qua" | Ngày đầu vào tự chuyển về đúng 7 ngày trước đến hôm nay và tự động kích hoạt truy cập API tải dữ liệu mới. |
| TC-FE-007 | Xử lý dữ liệu rỗng | Truy cập khoảng thời gian hoàn toàn không phát sinh hoạt động | Biểu đồ Recharts ẩn đi, thay thế bằng khung thông tin "Không có dữ liệu báo cáo". Bảng số liệu báo rỗng thân thiện, không bị lỗi ứng dụng. |
| TC-FE-008 | Hiển thị di động | Co hẹp chiều ngang trình duyệt xuống dưới `400px` | Khung Grid tự chuyển sang 1 cột xếp dọc, các biểu đồ Recharts tự điều chỉnh tỉ lệ co giãn vừa khít, các bảng xuất hiện thanh cuộn ngang nội bộ. |
