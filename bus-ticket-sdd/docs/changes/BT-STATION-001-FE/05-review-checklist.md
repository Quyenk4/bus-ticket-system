# Review Checklist

## UI/UX
- [ ] Thiết kế đúng Tone màu Navy Blue + Gold?
- [ ] Card bo góc mềm, giao diện dạng Dashboard chuẩn mực?
- [ ] Label Tiếng Việt 100%?
- [ ] Tích hợp trạng thái Loading và Empty State?
- [ ] Badge hiển thị đúng màu "Đang hoạt động" / "Tạm ngưng"?

## Phân Quyền
- [ ] Nút Cập nhật/Xóa có bị disabled cho STAFF?
- [ ] Tooltip báo lỗi quyền hạn khi STAFF hover vào nút disabled?
- [ ] DRIVER/CUSTOMER không thể vào được route?

## Chức Năng
- [ ] Validate dữ liệu đầu vào cho Form Bến xe và Điểm đón/trả?
- [ ] Lat/Lng nhận dạng input là số (chưa cần gọi Maps API)?
- [ ] Hiển thị thông báo (toast/alert) khi đổi trạng thái, tạo mới, hoặc cập nhật thành công/thất bại?

## Kiến Trúc
- [ ] Axios token luôn được đính kèm vào mọi request liên quan?
- [ ] Các component đã chia tách rõ ràng hợp lý?
