# Test Plan

## Chiến lược kiểm thử Frontend

1. **Validation Testing (Client-side)**
   - Nhập SĐT thiếu/thừa số, nhập chữ, không bắt đầu bằng số 0.
   - Bỏ trống các trường bắt buộc (Mã, Tên, CCCD).
   - Nhập sai định dạng email.
   - Nhập kinh nghiệm số âm.
   - Chọn ngày hết hạn GPLX trong quá khứ.

2. **Integration Testing (API Interaction)**
   - Lọc theo keyword `Nguyễn` -> kiểm tra network request.
   - Lọc theo hạng bằng `C` -> kiểm tra Dropdown UI & request.
   - Đổi trang, test Page Parameter (Zero-indexed backend vs One-indexed frontend).

3. **Role-Based Testing (Authorization UI)**
   - Login bằng Role `ADMIN`: Create, Edit, Toggle bình thường.
   - Login bằng Role `STAFF`: Các nút Edit, Status chuyển sang màu xám/không bấm được, hiện cảnh báo Tooltip "Bạn không có quyền...".

4. **Cross-browser / Responsive**
   - Kiểm tra UI Dashboard trên Desktop/Mobile (Sidebar co/giãn).
   - Card thống kê bẻ cột.
