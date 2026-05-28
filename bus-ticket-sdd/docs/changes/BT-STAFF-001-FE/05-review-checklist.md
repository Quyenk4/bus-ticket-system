# Review Checklist (Danh sách kiểm tra trước khi hoàn tất)

## 1. Thiết kế Giao diện & Trải nghiệm Người dùng (UI/UX)
- [x] 3 thẻ thống kê hiển thị thông số chính xác và được đồng bộ màu sắc.
- [x] Badges được map màu tập trung theo `staffUtils.js` và wrap chính xác khi tràn dòng.
- [x] Trên màn hình di động nhỏ (375px), bảng danh sách bị ẩn đi và hiển thị thẻ mobile xếp chồng.
- [x] Không xảy ra hiện tượng vỡ khung, tràn ngang, hoặc menu dropdown bị che khuất trên mobile.
- [x] Hiển thị thông báo trạng thái rỗng trực quan khi không tìm thấy nhân viên phù hợp hoặc chưa có hồ sơ nào.

## 2. Bảo mật & Phân quyền (RBAC)
- [x] Chặn tuyệt đối vai trò `DRIVER` và `CUSTOMER` truy cập vào các route `/internal/admin/staff`.
- [x] Vai trò `STAFF` chỉ được xem (Read-only), ẩn hoàn toàn các nút thao tác chỉnh sửa/xóa/đổi trạng thái/liên kết tài khoản.
- [x] Vai trò `ADMIN` được cấp toàn quyền chỉnh sửa và thao tác trên hồ sơ nhân sự.

## 3. Hiệu năng & Xử lý API
- [x] Không phát sinh cuộc gọi API liên tục khi người dùng gõ từ khóa tìm kiếm trong modal liên kết tài khoản nhờ vào cache client-side.
- [x] Các dữ liệu trống (`null`, `undefined`) từ API được xử lý an toàn ở giao diện, hiển thị dấu gạch ngang (`—`) thay vì chữ thô.
- [x] Phân trang có cơ chế chuyển về trang trước khi phần tử duy nhất còn lại ở trang hiện thời bị xóa.

## 4. Ràng buộc dữ liệu & An toàn (Data Integrity)
- [x] Xác thực đầu vào số điện thoại chuẩn regex di động Việt Nam.
- [x] Tự động viết hoa mã nhân viên khi gõ phím.
- [x] Thông điệp xác nhận xóa mềm ghi rõ: "Hành động này chỉ xóa mềm hồ sơ nhân viên, không xóa tài khoản đăng nhập." để tránh nhầm lẫn cho quản trị viên.
- [x] Lọc bỏ các tài khoản của tài xế (`DRIVER`) và các tài khoản đã được liên kết với một hồ sơ nhân sự khác để ngăn ngừa việc gán trùng lặp.
