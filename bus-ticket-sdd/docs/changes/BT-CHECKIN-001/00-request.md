# 00-request.md: Yêu cầu chức năng BT-CHECKIN-001

## 1. Yêu cầu Nghiệp vụ
Xây dựng nền tảng Quản lý Soát vé qua mã QR Code (`Backend Ticket Check-in Management`) cho ứng dụng `bus-ticket-be` và các tài liệu thiết kế liên quan tại `bus-ticket-sdd`.

Phân hệ này được sử dụng bởi:
- **Nhân viên quầy / soát vé tại ga (`STAFF`)**: Quét mã QR hoặc nhập mã vé thủ công để kiểm soát hành khách lên xe.
- **Tài xế (`DRIVER`)**: Soát vé trực tiếp trên xe trước khi cho khách lên xe.
- **Quản trị viên (`ADMIN`)**: Giám sát nhật ký soát vé và xử lý các trường hợp bất thường.

### 2. Quy trình Soát vé (Check-in Flow)
1. Khách hàng xuất trình vé xe có chứa mã QR.
2. STAFF hoặc DRIVER tiến hành quét mã QR.
3. Hệ thống phân tích QR Payload và giải trích ra mã vé xe (`ticketCode`).
4. Hệ thống thực hiện kiểm tra và xác thực vé:
   - Vé phải tồn tại trong cơ sở dữ liệu.
   - Trạng thái vé phải là `ISSUED` (Đã phát hành).
   - Chuyến xe phải có trạng thái cho phép check-in: `BOARDING` hoặc `RUNNING`.
5. Hệ thống hiển thị thông tin vé chi tiết để người soát vé xác nhận.
6. Khi xác nhận soát vé thành công:
   - Trạng thái vé chuyển đổi từ `ISSUED` sang `CHECKED_IN`.
   - Lưu thời gian soát vé `checkedInAt = hiện tại`.
   - Tự động ghi nhận Audit Log soát vé với kết quả `SUCCESS` trong `ticket_check_in_logs`.

### 3. Quy tắc Ràng buộc & An toàn
- **Pessimistic Locking**: Sử dụng khóa ghi bi quan (`PESSIMISTIC_WRITE`) trên thực thể `Ticket` trong quá trình xác nhận check-in để phòng chống tranh chấp đồng thời (double check-in khi quét trùng mã cùng một lúc).
- **Loại bỏ Quy tắc 120 Phút**: Không áp dụng kiểm tra khung thời gian check-in 120 phút trong vé này. Cho phép check-in hoàn toàn dựa vào trạng thái của Chuyến xe (`BOARDING` hoặc `RUNNING`).
- **Ghi nhật ký soát vé lỗi**: Mọi nỗ lực check-in thất bại (sai QR, vé đã dùng, chuyến chưa cho phép, lỗi hệ thống) đều phải được ghi nhận Audit Log với kết quả `FAILED` kèm lý do lỗi tương ứng.
