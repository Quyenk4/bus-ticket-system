# Kế hoạch Kiểm thử Giao diện Bản đồ - BT-MAP-001-FE

Kịch bản kiểm thử giao diện và tương tác hệ thống bản đồ trên Frontend tập trung vào ba phần cốt lõi: Ràng buộc biểu mẫu nhập liệu, Hiển thị bản đồ tương tác và Khả năng thích ứng giao diện di động.

---

## 1. Kiểm thử Nghiệp vụ và Biểu mẫu (Form Gating Tests)
Thực thi kiểm thử tại cửa sổ thêm mới/chỉnh sửa Bến xe và Điểm đón/trả khách:
1. **Kiểm thử tọa độ hợp lệ**: Nhập Vĩ độ `21.028511` và Kinh độ `105.804817` (Hà Nội) -> Form phải cho phép lưu thành công mà không có cảnh báo.
2. **Kiểm thử vĩ độ vượt ngưỡng**: Nhập Vĩ độ `95.0` -> Phải hiển thị lỗi tức thì: `"Vĩ độ phải nằm trong khoảng từ -90 đến 90"`.
3. **Kiểm thử kinh độ vượt ngưỡng**: Nhập Kinh độ `-185.0` -> Phải hiển thị lỗi: `"Kinh độ phải nằm trong khoảng từ -180 đến 180"`.
4. **Kiểm thử nửa cặp tọa độ (Vĩ độ có, Kinh độ trống)**: Chỉ điền Vĩ độ, bỏ trống Kinh độ -> Nhấp Lưu -> Phải hiển thị cảnh báo lỗi: `"Cần nhập đầy đủ cả Vĩ độ và Kinh độ"`.
5. **Kiểm thử nửa cặp tọa độ (Kinh độ có, Vĩ độ trống)**: Chỉ điền Kinh độ, bỏ trống Vĩ độ -> Nhấp Lưu -> Phải hiển thị cảnh báo lỗi tương tự.

---

## 2. Kiểm thử Tương tác Bản đồ trực quan (Visual Map & Interactions Tests)
1. **Kiểm thử Trang Chi tiết Bến xe**:
   * Truy cập bến xe đã điền tọa độ hợp lệ -> Bản đồ Leaflet phải khởi tạo thành công và ghim biểu tượng màu Xanh dương chuẩn xác tại vị trí.
   * Click chuột vào biểu tượng ghim -> Phải hiển thị bong bóng Popup chứa đúng tên bến xe và địa chỉ chi tiết.
   * Click nút `"Mở Google Maps"` -> Phải mở tab trình duyệt mới điều hướng tới Google Maps chỉ đường chuẩn xác.
2. **Kiểm thử Trang Chi tiết Tuyến đường**:
   * Xem chi tiết tuyến đường Hà Nội - Hải Phòng -> Bản đồ phải tự động thu phóng hiển thị đầy đủ cả 2 điểm ghim Bến đi và Bến đến cùng lúc mà không bị khuất điểm nào.
3. **Kiểm thử Trang Chi tiết Chuyến xe**:
   * Xem chuyến xe chạy tuyến Hà Nội - Hải Phòng có 3 điểm đón và 2 điểm trả khách dọc đường -> Bản đồ phải hiển thị gộp toàn bộ các Marker, phân biệt rõ bằng các màu sắc tương ứng theo bảng Chú giải (Legend) ở dưới.

---

## 3. Kiểm thử An toàn di động & Đóng gói (Mobile & Compatibility Tests)
1. **Responsive Viewport Test**: Thu nhỏ màn hình trình duyệt về chiều rộng di động (`375px`) -> Giao diện chi tiết bến xe phải chuyển từ dạng 2 cột song song sang 1 cột xếp chồng dọc mượt mà, bản đồ Leaflet tự điều chỉnh độ rộng hiển thị full-width mà không làm tràn khung màn hình.
2. **Mobile Drawer Safety Check**: Trên thiết bị di động, khi nhấp vào bất kỳ mục menu nào trong Sidebar Drawer điều hướng -> Trình quản trị phải tự động thu gọn/đóng thanh Drawer menu lại để nhường không gian hiển thị rộng rãi cho giao diện bản đồ, tránh tình trạng menu đè lên bản đồ Leaflet.
3. **Vite Production Compile Check**: Chạy lệnh `npm run build` để kiểm tra khả năng biên dịch tất cả các tệp đóng gói của Leaflet và ESM. Đảm bảo toàn bộ tài nguyên hình ảnh SVG nhúng, mã JS đóng gói không sinh ra bất kỳ lỗi cảnh báo hoặc ngoại lệ nghiêm trọng nào.
