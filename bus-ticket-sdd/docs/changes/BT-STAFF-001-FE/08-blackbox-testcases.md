# Blackbox Test Cases (Các kịch bản kiểm thử hộp đen)

## 1. Nhóm Kịch Bản 1: CRUD & Ràng buộc Giao diện (ADMIN)
### TC-01: Tạo mới nhân viên hợp lệ (Mã tự sinh)
1. **Mô tả**: ADMIN tạo mới nhân viên và bỏ trống mã nhân viên.
2. **Các bước**:
   - Truy cập `/internal/admin/staff`.
   - Bấm nút "+ Thêm nhân viên".
   - Nhập tên: "Nguyễn Văn Bán Vé", SĐT: "0987654321", Vị trí: "Nhân viên bán vé", Email: "banve@test.com", để trống trường Mã Nhân Viên.
   - Bấm "Thêm Nhân Viên".
3. **Kết quả mong đợi**: Hồ sơ tạo thành công, hệ thống tự sinh mã bắt đầu bằng `STF-` (ví dụ: `STF-0001`), hiển thị trên danh sách.

### TC-02: Tạo mới nhân viên với mã thủ công viết thường
1. **Mô tả**: ADMIN nhập mã nhân viên dạng chữ thường.
2. **Các bước**:
   - Bấm nút "+ Thêm nhân viên".
   - Nhập Mã Nhân Viên: "stf-custom-123".
   - Điền đầy đủ thông tin hợp lệ khác và bấm gửi.
3. **Kết quả mong đợi**: Trường mã tự động chuyển sang chữ in hoa: `STF-CUSTOM-123` khi gõ, hồ sơ lưu thành công với mã viết hoa.

### TC-03: Ràng buộc Regex Số điện thoại không hợp lệ
1. **Mô tả**: Nhập sai định dạng số điện thoại Việt Nam.
2. **Các bước**:
   - Bấm nút "+ Thêm nhân viên".
   - Nhập SĐT: "123456" hoặc "090abcdefg".
   - Bấm gửi.
3. **Kết quả mong đợi**: Form hiển thị lỗi: "Số điện thoại không hợp lệ (9-10 chữ số, bắt đầu bằng 0 hoặc +84)".

## 2. Nhóm Kịch Bản 2: Phân quyền & Responsive
### TC-04: Vai trò STAFF truy cập giao diện Quản lý nhân viên
1. **Mô tả**: STAFF đăng nhập và xem trang quản lý nhân viên.
2. **Các bước**:
   - Đăng nhập tài khoản vai trò `STAFF`.
   - Điều hướng tới `/internal/admin/staff`.
3. **Kết quả mong đợi**:
   - Không nhìn thấy nút "+ Thêm nhân viên" ở phía trên.
   - Trong bảng danh sách, không nhìn thấy nút Sửa, Đổi trạng thái, Xóa, hoặc Liên kết tài khoản. Chỉ nhìn thấy nút Xem chi tiết (Eye).
   - Truy cập trang chi tiết, không thấy bất kỳ nút thao tác hành động nào.

### TC-05: Hiển thị trên thiết bị di động nhỏ (375px)
1. **Mô tả**: Kiểm tra giao diện khi co màn hình về chiều ngang 375px.
2. **Các bước**:
   - Dùng Chrome DevTools giả lập thiết bị iPhone SE (375px).
   - Truy cập `/internal/admin/staff`.
3. **Kết quả mong đợi**:
   - Bảng `<table>` bị ẩn đi hoàn toàn.
   - Danh sách thẻ mobile xếp chồng hiển thị đẹp mắt, các badges tự xuống dòng khi chật, các nút hành động xếp ngang gọn gàng, không bị tràn màn hình.

## 3. Nhóm Kịch Bản 3: An toàn & Hiệu năng
### TC-06: Xác nhận cảnh báo khi xóa nhân viên
1. **Mô tả**: Kiểm tra cảnh báo rõ ràng khi xóa nhân sự.
2. **Các bước**:
   - Đăng nhập ADMIN. Bấm nút Xóa (Trash) của nhân viên.
3. **Kết quả mong đợi**:
   - Hộp thoại confirm hiện ra ghi rõ: "Hành động này chỉ xóa mềm hồ sơ nhân viên, không xóa tài khoản đăng nhập." để tránh nhầm lẫn.

### TC-07: Hiệu năng cache trong modal liên kết tài khoản
1. **Mô tả**: Tìm kiếm tài khoản trong modal liên kết tài khoản không kích hoạt API dư thừa.
2. **Các bước**:
   - Mở modal liên kết tài khoản cho một nhân sự.
   - Nhập từ khóa tìm kiếm từng chữ một: "s-t-a-f-f".
3. **Kết quả mong đợi**:
   - Chỉ có 1 request tải tài khoản khi modal vừa mở (`getAll({ active: true, size: 200 })`).
   - Việc gõ phím tìm kiếm không tạo thêm bất kỳ request mạng nào nhờ vào lọc client-side.
   - Lọc bỏ hoàn toàn các tài khoản có vai trò `DRIVER` hoặc đã được gán cho nhân sự khác.
