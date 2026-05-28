# 07-test-plan.md: Kế hoạch kiểm thử giao diện BT-CHECKIN-001-FE

Kế hoạch kiểm nghiệm tích hợp hệ thống giao diện soát vé:

## 1. Kế hoạch kịch bản kiểm thử trên di động
Phân hệ soát vé chủ yếu hoạt động trên môi trường di động thực tế, cần được kiểm chứng qua các ca kiểm thử sau:
- **Kiểm thử camera vật lý**: Mở camera sau, di chuyển quét các mã QR chuẩn. Đảm bảo tốc độ nhận diện cao, tắt camera tức thì và nạp Preview nhanh.
- **Kiểm thử phân quyền camera**: Chặn quyền camera trên trình duyệt di động, kiểm tra thông báo cảnh báo thân thiện hiển thị chuẩn xác, không bị trắng màn hình.

---

## 2. Kế hoạch kịch bản đối soát nhật ký
- Kiểm tra an toàn bảo mật trên Router: Truy cập thủ công bằng tài khoản Driver vào `/internal/check-in/logs` xem có bị bảo vệ `ProtectedRoute` chặn và chuyển hướng về trang `/internal` hay không.
- Thử nghiệm các bộ lọc tìm kiếm chéo (Mã vé, Chuyến xe, Ghế ngồi, Trạng thái thành công/thất bại) trên trang lịch sử xem dữ liệu hiển thị có thay đổi chính xác.
- Nhấp chuyển trang phân trang, đảm bảo dữ liệu mới được nạp mượt mà, hiển thị spinner xoay và skeleton đẹp mắt trong thời gian tải dữ liệu.
