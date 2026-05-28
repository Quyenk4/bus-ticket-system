# Review Checklist

Dành cho người kiểm tra chéo (Reviewer / Examiner):

- [ ] UI đã thống nhất với module Bus/Station chưa? (Spacings, Colors, Shadow).
- [ ] Email và SĐT tài xế đã bắt buộc nhập và validate chưa?
- [ ] Tính năng đổi "Đang hoạt động" / "Tạm ngưng" có hoạt động mà không hard delete chưa?
- [ ] Nút "Sẵn sàng" / "Đang bận" (Availability) có thay đổi màu Badges chính xác không?
- [ ] Trang chi tiết có chia đúng 3 Section (Cá nhân, Bằng lái, Trạng thái) chưa?
- [ ] Chức danh STAFF có bị chặn bấm nút Chỉnh sửa / Toggle và hiện Tooltip nhắc nhở chưa?
- [ ] Search Filter param đẩy lên server có khớp đúng `keyword`, `active`, `available`, `licenseClass` chưa?
- [ ] Quá trình build `npm run build` có báo lỗi Linting / Import path nào không?
