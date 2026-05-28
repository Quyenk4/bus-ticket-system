# 08-blackbox-testcases.md: Kịch bản kiểm thử hộp đen UI/UX BT-CHECKIN-001-FE

Danh sách 10 ca kiểm thử hộp đen giao diện soát vé:

### 1. Ca kiểm thử 1: Mở Camera quét mã thành công
- **Thao tác**: Nhấp nút "Bật Camera quét mã".
- **Kỳ vọng**: Luồng camera sau hoạt động rõ ràng, Viewport sáng lên và hiển thị khung hình thời gian thực.

### 2. Ca kiểm thử 2: Từ chối cấp quyền camera
- **Thao tác**: Nhấp "Bật Camera" nhưng chặn quyền truy cập khi trình duyệt hỏi.
- **Kỳ vọng**: Màn hình hiển thị thông báo lỗi: *"Không thể truy cập camera. Vui lòng cấp quyền camera hoặc nhập mã vé thủ công."*

### 3. Ca kiểm thử 3: Khóa quét đa luồng (Multiple Scan Prevention)
- **Thao tác**: Đưa một mã QR hợp lệ vào camera.
- **Kỳ vọng**: Camera tự tắt ngay khi bắt được mã, cờ `isScanningLocked` khóa cứng, chỉ gọi duy nhất 1 yêu cầu Preview lên Backend, không bị lặp.

### 4. Ca kiểm thử 4: Xem trước vé thành công (Preview Success)
- **Thao tác**: Camera quét mã QR vé của hành khách.
- **Kỳ vọng**: Hiển thị bảng Preview chi tiết thông tin vé, số ghế, chuyến xe. Nút "Xác nhận check-in" sáng lên.

### 5. Ca kiểm thử 5: Xác nhận check-in vé thành công (Confirm Success)
- **Thao tác**: Nhấp nút "Xác nhận check-in" sau khi xem trước vé thành công.
- **Kỳ vọng**: Giao diện chuyển sang màn hình xanh lá báo Thành công nổi bật số ghế và tên khách lên đầu.

### 6. Ca kiểm thử 6: Soát vé thất bại (Confirm Failed Screen)
- **Thao tác**: Quét một vé đã được check-in trước đó.
- **Kỳ vọng**: Giao diện hiển thị màn hình đỏ báo lỗi soát vé thất bại kèm thông điệp tiếng Việt thân thiện: *"Vé đã được check-in trước đó."*

### 7. Ca kiểm thử 7: Soát vé tiếp theo liên tục (Continuous Scan Flow)
- **Thao tác**: Nhấp nút "Quét vé tiếp theo" ở màn hình kết quả.
- **Kỳ vọng**: Dữ liệu Preview và kết quả cũ biến mất, camera tự động khởi chạy lại ngay lập tức sẵn sàng quét vé kế tiếp.

### 8. Ca kiểm thử 8: Soát vé thủ công viết thường tự động chuyển viết hoa
- **Thao tác**: Nhập `"ticket-20260522-0005"` vào hộp nhập tay.
- **Kỳ vọng**: Ký tự tự động đổi sang chữ in hoa `"TICKET-20260522-0005"`. Nhấp check-in thành công.

### 9. Ca kiểm thử 9: Tài xế bị chặn truy cập nhật ký soát vé (Driver RBAC Blocked)
- **Thao tác**: Đăng nhập quyền `DRIVER`, cố gắng truy cập `/internal/check-in/logs`.
- **Kỳ vọng**: Hệ thống chặn truy cập và tự động điều hướng về `/internal` an toàn.

### 10. Ca kiểm thử 10: Xem nhật ký soát vé thành công (Admin Logs View)
- **Thao tác**: Đăng nhập `STAFF`, mở trang "Lịch sử soát vé".
- **Kỳ vọng**: Hiển thị bảng logs phân trang, hiển thị đúng badge Thành công (xanh)/Thất bại (đỏ), tìm kiếm từ khóa hoạt động mượt mà.
