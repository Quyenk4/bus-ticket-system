# Kịch Bản Kiểm Thử Hộp Đen (Black-box Test Cases)

## Kịch bản 1: Kiểm thử Phân quyền truy cập (RBAC)
- **Bước thực hiện:**
  1. Đăng nhập bằng tài khoản `CUSTOMER` hoặc `DRIVER`. Cố gắng truy cập trực tiếp đường dẫn `/internal/admin/routes`.
  2. Đăng nhập bằng tài khoản `STAFF`. Truy cập `/internal/admin/routes` và `/internal/admin/routes/1`.
  3. Đăng nhập bằng tài khoản `ADMIN`. Truy cập các trang trên.
- **Kết quả kỳ vọng:**
  1. Hệ thống chặn truy cập ngay lập tức và chuyển hướng người dùng ra ngoài.
  2. STAFF truy cập được nhưng nút "Thêm tuyến đường mới", nút Sửa, nút Đổi trạng thái đều bị vô hiệu hóa (hiển thị màu xám, không click được) và di chuột qua hiển thị tooltip: *"Bạn không có quyền thực hiện chức năng này"*.
  3. ADMIN truy cập bình thường và thực hiện click được các nút hành động.

## Kịch bản 2: Kiểm thử Validation trong Form Tạo mới/Chỉnh sửa
- **Bước thực hiện:**
  1. Mở modal tạo mới tuyến đường. Nhập mã tuyến có chữ thường (ví dụ: `hcm-dl`).
  2. Nhập mã tuyến chứa ký tự đặc biệt không cho phép (ví dụ: `HCM@DL`).
  3. Chọn Bến đi là "Bến xe Miền Đông" và Bến đến cũng là "Bến xe Miền Đông".
  4. Nhập Khoảng cách âm (ví dụ: `-50`) hoặc Thời gian âm/bằng không (ví dụ: `0`).
- **Kết quả kỳ vọng:**
  1. Mã tuyến tự động chuyển thành in hoa (`HCM-DL`).
  2. Hệ thống báo lỗi dưới ô nhập: *"Mã tuyến chỉ gồm chữ in hoa, số và dấu gạch ngang"*.
  3. Hệ thống báo lỗi dưới ô chọn bến: *"Bến khởi hành và bến kết thúc không được trùng nhau"*.
  4. Hệ thống báo lỗi giá trị không hợp lệ. Nút Lưu bị khóa lại.

## Kịch bản 3: Thay đổi trạng thái hoạt động độc lập (UX Status Change)
- **Bước thực hiện:**
  1. Tại bảng danh sách hoặc trang chi tiết, ADMIN click nút hành động đổi trạng thái (Kích hoạt lại / Vô hiệu hóa).
  2. Khi hộp thoại xác nhận hiện ra, click "Hủy".
  3. Thực hiện lại và click "OK".
- **Kết quả kỳ vọng:**
  1. Hiện hộp thoại `window.confirm` với nội dung tiếng Việt chuẩn xác.
  2. Trạng thái giữ nguyên không đổi.
  3. Trạng thái tuyến đường được cập nhật ngay lập tức (StatusBadge chuyển màu tương ứng), danh sách được cập nhật và số liệu thống kê tự động tính toán lại.
