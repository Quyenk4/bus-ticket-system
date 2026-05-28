# 00-request.md: Yêu cầu chức năng BT-CHECKIN-001-FE

## 1. Yêu cầu Nghiệp vụ
Triển khai giao diện Soát vé xe điện tử qua quét mã QR Code (`Frontend Ticket Check-in / QR Scanner`) trên cổng thông tin nội bộ (`bus-ticket-fe`) cho Nhân viên ga (`STAFF`) và Tài xế (`DRIVER`).

### 1.1. Luồng Soát vé QR (QR Scan UX Flow)
1. Nhân viên nhấp nút **"Bật Camera"** để khởi động Camera thiết bị.
2. Camera tự động nạp luồng video, mặc định ưu tiên Camera sau (`facingMode: "environment"`).
3. Ngay khi camera nhận diện được mã QR hợp lệ:
   - Hệ thống lập tức **tạm dừng/đóng camera** và kích hoạt trạng thái khóa quét `isScanningLocked` để ngăn các yêu cầu nạp xem trước trùng lặp từ cùng một khung hình.
   - Gửi yêu cầu đọc xem trước tới API `POST /check-in/preview`.
4. Hiển thị thông tin xem trước (`CheckInPreviewResponse`) chi tiết bao gồm số ghế, tên khách, tuyến đường để kiểm tra thủ công.
5. Khi người soát vé nhấp **"Xác nhận check-in"**:
   - Gửi yêu cầu check-in tới API `POST /check-in/confirm`.
   - Cập nhật và hiển thị màn hình kết quả:
     - **Thành công (Green Screen)**: Hiển thị nổi bật số ghế (chữ to), tên khách, mã chuyến xe. Có nút bấm lớn **"Quét vé tiếp theo"**.
     - **Thất bại (Red Screen)**: Hiển thị lý do lỗi bằng tiếng Việt thân thiện, nút bấm quay lại để quét tiếp.
6. Nhấp nút **"Quét vé tiếp theo"**:
   - Xóa bỏ dữ liệu xem trước cũ và kết quả soát vé trước đó.
   - Tự động kích hoạt khởi động lại Camera để tiếp tục soát vé liên tục.

### 1.2. Soát vé thủ công (Manual Input Flow)
- Hành khách bị hỏng mã QR hoặc camera thiết bị lỗi: Cho phép nhập mã vé thủ công.
- Hộp nhập văn bản tự động chuyển đổi sang chữ in hoa và cắt khoảng trắng khi nhập.
- Nút bấm **"Xác nhận check-in bằng mã vé"** gọi trực tiếp API `POST /check-in/confirm-code`.

### 1.3. Lịch sử soát vé (Check-in Logs)
- Chỉ hiển thị cho nhân viên có quyền quản trị (`ADMIN`, `STAFF`). Ẩn hoàn toàn khỏi thanh điều hướng Sidebar đối với vai trò Tài xế (`DRIVER`).
- Hiển thị bảng nhật ký chi tiết các lượt soát vé thành công/thất bại kèm thông điệp hệ thống mô tả lỗi, người soát, vai trò và vị trí ghế.
