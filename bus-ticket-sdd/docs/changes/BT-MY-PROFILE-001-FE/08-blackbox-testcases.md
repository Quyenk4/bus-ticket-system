# Blackbox Test Cases (Các kịch bản kiểm thử hộp đen)

## 1. Nhóm Kịch Bản 1: Kiểm thử Chỉnh sửa & Đồng bộ hóa

### TC-01: Chỉnh sửa thông tin cá nhân và đồng bộ Header thành công
1. **Các bước**:
   - Đăng nhập tài khoản bất kỳ (ví dụ ADMIN).
   - Click chọn tên tài khoản ở Header -> Click chọn "Tài khoản của tôi".
   - Nhập Họ và tên mới: "Nguyễn Văn Cập Nhật", SĐT: "0909123456".
   - Bấm "Cập Nhật Thông Tin".
2. **Kết quả kỳ vọng**: 
   - Toast thông báo thành công hiển thị.
   - Nhãn Họ và tên hiển thị ở góc phải của thanh Header lập tức đổi sang "Nguyễn Văn Cập Nhật".
   - F5 tải lại trang -> Tên mới vẫn được giữ nguyên không bị khôi phục về tên cũ.

### TC-02: Nhập số điện thoại sai định dạng Regex
1. **Các bước**:
   - Tại ô Số Điện Thoại, nhập chuỗi: "123456" hoặc "090abcdefg".
2. **Kết quả kỳ vọng**: Nhãn báo lỗi tiếng Việt hiển thị ngay dưới ô nhập liệu: "Số điện thoại không hợp lệ (9-10 chữ số, bắt đầu bằng 0 hoặc +84)", nút Cập Nhật bị khóa/bấm lưu sẽ bị báo lỗi ngăn chặn.

---

## 2. Nhóm Kịch Bản 2: Kiểm thử Đổi mật khẩu & Bảo mật

### TC-03: Thay đổi mật khẩu thành công & Làm sạch bộ nhớ
1. **Các bước**:
   - Truy cập trang hồ sơ cá nhân -> Bấm nút "Đổi mật khẩu đăng nhập".
   - Nhập mật khẩu hiện tại, mật khẩu mới hợp lệ, và mật khẩu xác nhận khớp.
   - Bấm nút "Xác Nhận Đổi".
2. **Kết quả kỳ vọng**:
   - Toast thông báo thành công hiển thị.
   - Modal tự động đóng sau 1.5 giây.
   - Mở lại modal -> Các ô nhập liệu trống trơn, dữ liệu mật khẩu trong bộ nhớ RAM đã được dọn sạch hoàn toàn về `""`.

### TC-04: Đổi mật khẩu với mật khẩu mới trùng mật khẩu cũ
1. **Các bước**:
   - Nhập Mật khẩu mới giống hệt Mật khẩu hiện tại đang dùng. Bấm gửi.
2. **Kết quả kỳ vọng**: Giao diện hiển thị lỗi: "Mật khẩu mới không được trùng mật khẩu hiện tại.".

---

## 3. Nhóm Kịch Bản 3: Trải nghiệm di động & Phân quyền

### TC-05: Co màn hình về chiều ngang 375px (Responsive SE)
1. **Các bước**:
   - Giả lập màn hình hẹp di động 375px bằng Chrome DevTools.
   - Truy cập trang hồ sơ cá nhân.
2. **Kết quả kỳ vọng**:
   - Bố cục chuyển sang xếp chồng dọc.
   - Badges vai trò tự động wrap gọn gàng.
   - Dropdown ở Header không bị vỡ hay tràn màn hình.
   - Modal đổi mật khẩu hiển thị đầy đủ, không có thanh cuộn ngang.
