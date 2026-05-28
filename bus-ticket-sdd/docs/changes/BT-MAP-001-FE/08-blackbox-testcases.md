# Kịch bản Kiểm thử Hộp đen chi tiết - BT-MAP-001-FE

Hệ thống kiểm thử hộp đen (Blackbox Testing) được xây dựng để xác minh toàn bộ các tổ hợp nhập liệu đầu vào trên Giao diện biểu mẫu:

| Mã Kiểm Thử | Tên Kịch Bản | Dữ Liệu Đầu Vào | Kết Quả Mong Đợi (Mong Muốn) | Kết Quả Thực Tế | Trạng Thái |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **TC-FE-MAP-001** | Nhập tọa độ hoàn toàn hợp lệ | Vĩ độ = `21.0285` <br> Kinh độ = `105.8048` | Giao diện cho phép lưu thành công, bản đồ tương tác hiển thị Marker chính xác tại Hà Nội. | Hợp lệ, lưu trữ thành công | ĐẠT |
| **TC-FE-MAP-002** | Nhập vĩ độ vượt giới hạn trên | Vĩ độ = `91.5` <br> Kinh độ = `105.8048` | Hiển thị lỗi tức thì: `"Vĩ độ phải nằm trong khoảng từ -90 đến 90"`, ngăn không cho phép nhấn nút gửi form. | Chặn và hiển thị lỗi chuẩn | ĐẠT |
| **TC-FE-MAP-003** | Nhập vĩ độ vượt giới hạn dưới | Vĩ độ = `-90.1` <br> Kinh độ = `105.8048` | Hiển thị lỗi tức thì: `"Vĩ độ phải nằm trong khoảng từ -90 đến 90"`. | Chặn và hiển thị lỗi chuẩn | ĐẠT |
| **TC-FE-MAP-004** | Nhập kinh độ vượt giới hạn trên | Vĩ độ = `21.0285` <br> Kinh độ = `180.5` | Hiển thị lỗi: `"Kinh độ phải nằm trong khoảng từ -180 đến 180"`. | Chặn và hiển thị lỗi chuẩn | ĐẠT |
| **TC-FE-MAP-005** | Nhập kinh độ vượt giới hạn dưới | Vĩ độ = `21.0285` <br> Kinh độ = `-181.0` | Hiển thị lỗi: `"Kinh độ phải nằm trong khoảng từ -180 đến 180"`. | Chặn và hiển thị lỗi chuẩn | ĐẠT |
| **TC-FE-MAP-006** | Khuyết cặp tọa độ (Thiếu vĩ độ) | Vĩ độ = `[Trống]` <br> Kinh độ = `105.8048` | Hiển thị lỗi: `"Cần nhập đầy đủ cả Vĩ độ và Kinh độ"`. | Ngăn cản lưu form, hiện cảnh báo | ĐẠT |
| **TC-FE-MAP-007** | Khuyết cặp tọa độ (Thiếu kinh độ) | Vĩ độ = `21.0285` <br> Kinh độ = `[Trống]` | Hiển thị lỗi: `"Cần nhập đầy đủ cả Vĩ độ và Kinh độ"`. | Ngăn cản lưu form, hiện cảnh báo | ĐẠT |
| **TC-FE-MAP-008** | Để trống toàn bộ tọa độ | Vĩ độ = `[Trống]` <br> Kinh độ = `[Trống]` | Giao diện cho phép lưu thành công (tọa độ nhận giá trị null), bản đồ hiển thị ở trạng thái trống an toàn (Friendly Fallback). | Giao diện hiển thị fallback MapPinOff | ĐẠT |
| **TC-FE-MAP-009** | Tương tác bấm nút chỉ đường | Tọa độ hợp lệ | Mở tab trình duyệt mới điều hướng tới chính xác URL Google Maps: `https://www.google.com/maps?q=21.0285,105.8048`. | Điều hướng tab mới an toàn | ĐẠT |
