# Kịch bản Kiểm thử Hộp đen chi tiết - BT-STAFF-001

Các kịch bản kiểm thử hộp đen (Blackbox Testing) được áp dụng tại REST Controller để xác minh chất lượng xử lý dữ liệu đầu vào và các luồng nghiệp vụ nhân sự:

| Mã Kiểm Thử | Tên Kịch Bản | Dữ Liệu Đầu Vào | Kết Quả Mong Đợi (Mong Muốn) | Kết Quả Thực Tế | Trạng Thái |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **TC-BE-STF-001** | Tạo nhân viên thành công, tự sinh mã | Họ tên = `"Trần Văn A"` <br> SĐT = `"0912345678"` <br> Mã = `[Trống]` | Giao diện cho phép tạo thành công với mã tự sinh `STF-0001` | Tạo thành công, trả về STF-0001 | ĐẠT |
| **TC-BE-STF-002** | Nhập mã nhân viên thủ công viết thường | Họ tên = `"Lê Văn B"` <br> SĐT = `"0912345679"` <br> Mã = `"stf-seller-11"` | Tạo thành công, mã nhân viên trong database tự viết hoa thành `"STF-SELLER-11"` | Viết hoa mã thành công | ĐẠT |
| **TC-BE-STF-003** | Chặn trùng mã nhân viên active | Họ tên = `"Nguyễn Văn C"` <br> Mã = `"STF-SELLER-11"` (Trùng) | Ném lỗi `400 Bad Request` kèm thông báo *"Mã nhân viên đã tồn tại"* | Trả về lỗi trùng mã nhân viên | ĐẠT |
| **TC-BE-STF-004** | Chặn trùng số điện thoại active | Họ tên = `"Nguyễn Văn D"` <br> SĐT = `"0912345678"` (Trùng) | Ném lỗi `400 Bad Request` kèm thông báo *"Số điện thoại nhân viên đã tồn tại"* | Trả về lỗi trùng số điện thoại | ĐẠT |
| **TC-BE-STF-005** | Tái sử dụng SĐT của hồ sơ bị xóa mềm | SĐT = `"0909999888"` (Trùng số của hồ sơ đã xóa mềm) | Hệ thống cho phép tạo mới thành công, không báo lỗi trùng lặp | Tạo mới thành công mượt mà | ĐẠT |
| **TC-BE-STF-006** | Chặn liên kết tài khoản DRIVER | `userId` của tài khoản vai trò `DRIVER` | Ném lỗi `400 Bad Request` kèm thông báo *"Tài khoản liên kết phải có vai trò STAFF"* | Chặn tài khoản lái xe chính xác | ĐẠT |
| **TC-BE-STF-007** | Chặn liên kết tài khoản đã gán cho hồ sơ nhân sự khác | `userId` của tài khoản đã được liên kết | Ném lỗi `400 Bad Request` kèm thông báo *"Tài khoản này đã được liên kết với hồ sơ nhân viên khác"* | Chặn liên kết trùng lặp tài khoản | ĐẠT |
| **TC-BE-STF-008** | Tìm kiếm nhân viên và ngăn chặn N+1 | `keyword = "Trần"` | Trả về trang Page thông tin nhân viên chỉ với **1 câu SQL JOIN**, nạp đầy đủ thông tin User liên kết | Hiệu năng tối ưu, 1 câu SQL duy nhất | ĐẠT |
| **TC-BE-STF-009** | Quyền hạn truy cập bị chặn (RBAC) | Đăng nhập tài khoản Khách hàng để chỉnh sửa nhân viên | Hệ thống trả về lỗi `403 Forbidden` do thiếu quyền `ADMIN` | Phân quyền an toàn tuyệt đối | ĐẠT |
