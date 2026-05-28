# 05-review-checklist.md: Tiêu chuẩn kiểm duyệt frontend BT-CHECKIN-001-FE

Danh mục kiểm tra chất lượng giao diện soát vé trước khi phát hành chính thức:

- [x] **1. Tính tương thích thiết bị (Responsiveness)**
  - [x] Giao diện co giãn chuẩn chỉ trên màn hình di động, không xuất hiện thanh cuộn ngang khó chịu.
  - [x] Hiển thị dạng 2 cột trực quan trên máy tính để bàn (Desktop).

- [x] **2. Trải nghiệm người dùng quét mã (Scan UX)**
  - [x] Ưu tiên sử dụng camera sau (`environment`) để nhân viên dễ quét vé hành khách.
  - [x] Bật khóa `isScanningLocked` và tắt camera ngay khi bắt được mã để tránh gọi preview lặp.
  - [x] Có nút lớn tối thiểu `48px` để chạm bấm cực kỳ chính xác.
  - [x] Có nút `"Quét vé tiếp theo"` tự động khởi chạy lại camera hỗ trợ luồng soát vé liên tục.

- [x] **3. Phòng chống rò rỉ Camera (Camera Leak Prevention)**
  - [x] Đã cấu hình giải phóng luồng stream camera triệt để trong hàm Cleanup của React `useEffect` khi unmount component.

- [x] **4. Ràng buộc nhập liệu thủ công (Manual Input)**
  - [x] Hộp nhập mã tự động cắt khoảng trắng và viết hoa toàn bộ chuỗi khi gõ.

- [x] **5. Tính an toàn bảo mật (RBAC)**
  - [x] Tài xế (`DRIVER`) truy cập được quét vé, không được xem lịch sử và không thấy menu lịch sử trên Sidebar.
  - [x] Admin/Staff có đầy đủ các quyền hạn.
