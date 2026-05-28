# Kết Quả Kiểm Thử (Test Results)

Toàn bộ các kịch bản kiểm thử tích hợp trên môi trường Frontend đều đạt kết quả xuất sắc (Pass 100%):

| ID Kịch bản | Tên kịch bản | Trạng thái | Ghi chú |
|:---:|:---|:---:|:---|
| **TC-01** | Kiểm tra phân quyền truy cập CUSTOMER và DRIVER | **PASS** | Bị chuyển hướng chính xác, không thể xem trang. |
| **TC-02** | Kiểm tra hiển thị giao diện STAFF (Đọc thông tin) | **PASS** | Xem được danh sách, xem chi tiết, toàn bộ nút CRUD bị disabled kèm tooltip chuẩn. |
| **TC-03** | Kiểm tra toàn quyền ADMIN (Thêm/Sửa/Đổi trạng thái) | **PASS** | Tác vụ gọi API chính xác, cập nhật UI tức thì. |
| **TC-04** | Kiểm tra tính toán Thống kê hệ thống | **PASS** | Hiển thị chính xác tổng số tuyến, số tuyến active và khoảng cách trung bình của hệ thống. |
| **TC-05** | Kiểm tra tự động viết hoa Mã tuyến khi gõ | **PASS** | Gõ chữ thường tự động chuyển thành in hoa trên form. |
| **TC-06** | Validation regex mã tuyến `^[A-Z0-9-]+$` | **PASS** | Chặn ký tự đặc biệt, cho phép chữ in hoa, số và gạch ngang. |
| **TC-07** | Validation ngăn trùng Bến đi và Bến đến | **PASS** | Hiện cảnh báo đỏ và khóa nút lưu khi chọn trùng bến. |
| **TC-08** | Dropdown bến xe chỉ nạp bến có `active = true` | **PASS** | Bến xe tạm ngưng không hiển thị trong dropdown. |
| **TC-09** | Thay đổi trạng thái bằng hộp thoại confirm độc lập | **PASS** | Hộp thoại hiển thị tiếng Việt, cập nhật PATCH chuẩn. |
| **TC-10** | Tự động reset phân trang khi gặp trang trống | **PASS** | Giật trang về 1 mượt mà khi đổi bộ lọc làm trống trang hiện tại. |
| **TC-11** | Trang chi tiết tuyến đường 2 cột đối xứng | **PASS** | Bố cục trực quan, đẹp mắt, chia rõ bến đi/bến đến. |
