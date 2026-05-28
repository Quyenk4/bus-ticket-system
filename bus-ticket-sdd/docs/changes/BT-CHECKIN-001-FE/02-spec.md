# 02-spec.md: Đặc tả thiết kế UI/UX BT-CHECKIN-001-FE

## 1. Thiết kế Giao diện quét mã (Check-in Scanner Viewport)
Giao diện được thiết kế theo tiêu chuẩn Mobile-first, co giãn linh hoạt trên mọi kích thước màn hình để hỗ trợ tài xế thao tác một tay trên điện thoại di động:

### 1.1. Bố cục Responsive
- **Giao diện di động (Mobile View)**:
  - Tất cả các thẻ thông tin (Card) hiển thị tràn chiều rộng.
  - Các nút hành động chính (Bật camera, quét vé tiếp theo) có chiều cao tối thiểu `48px` để chạm nút dễ dàng.
  - Nút bấm `"Xác nhận check-in"` được cố định (`fixed bottom-0`) ở chân màn hình dạng sticky khi có dữ liệu Preview giúp tài xế ấn nhanh bằng ngón cái.
- **Giao diện máy tính (Desktop View)**:
  - Chia bố cục thành 2 cột cân xứng.
  - **Cột bên trái**: Hiển thị Camera Viewport quét mã QR và hộp nhập mã thủ công dự phòng.
  - **Cột bên phải**: Hiển thị thông tin xem trước của vé (Preview Card) hoặc hiển thị Banner kết quả thành công/thất bại sau soát vé.

### 1.2. UX Fallback truy cập Camera
Nếu camera không khả dụng hoặc bị từ chối cấp quyền, hệ thống tự động phát hiện lỗi qua Catch handler của `Html5Qrcode` và đưa ra thông báo rõ ràng:
- **Từ chối cấp quyền camera (NotAllowedError)**: *"Không thể truy cập camera. Vui lòng cấp quyền camera hoặc nhập mã vé thủ công."*
- **Thiết bị không có camera (NotFoundError)**: *"Thiết bị không có camera khả dụng. Vui lòng nhập mã vé thủ công."*

---

## 2. Vòng đời Camera và Tránh Quét lặp (Camera Lifecycle & Scan Lock)
Để đảm bảo camera hoạt động ổn định và không làm đơ tài nguyên thiết bị:

### 2.1. Ngăn chặn Quét lặp (Double Scan Protection)
- Sử dụng biến cờ trạng thái `isScanningLocked` (boolean).
- Ngay khi Camera bắt được mã QR, `isScanningLocked = true` được kích hoạt lập tức, đồng thời Service gọi lệnh `html5Qrcode.stop()` để tắt luồng video trước khi gửi request Preview đến Backend.
- Giúp loại bỏ hoàn toàn hiện tượng gửi hàng chục request Preview trùng lặp do Camera quét liên tiếp nhiều khung hình trong 1 giây.

### 2.2. Giải phóng luồng Camera (Camera Stream Cleanup)
- Khi nhân viên chuyển đổi trang hoặc rời khỏi màn hình `/internal/check-in`, hàm Cleanup của React `useEffect` sẽ tự động kích hoạt:
  ```javascript
  return () => {
    if (html5QrcodeRef.current && html5QrcodeRef.current.isScanning) {
      html5QrcodeRef.current.stop();
    }
  };
  ```
- Đảm bảo Camera được giải phóng hoàn toàn, tránh hiện tượng đèn camera vẫn sáng hoặc camera bị lock cứng khi vào các màn hình quản trị khác.
