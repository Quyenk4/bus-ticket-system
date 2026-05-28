# Tài liệu 07 - Test Strategy & Plan

## 1. Phương pháp Kiểm thử Giao diện (Testing Methodology)
Để bảo chứng tính đúng đắn và an toàn của giao diện điều hành tài xế, quy trình kiểm thử kết hợp hai chiến lược:

1. **Kiểm thử đóng gói tự động (Automated Verification):**
   - Đảm bảo toàn bộ mã nguồn JSX và cấu hình routing biên dịch hoàn hảo thông qua tiến trình đóng gói sản phẩm của Vite.
   - Lệnh thực thi: `npm run build`

2. **Kiểm thử trải nghiệm trên thiết bị di động giả lập (Browser Responsive Emulation):**
   - Sử dụng công cụ Chrome DevTools chế độ giả lập thiết bị di động (iPhone SE - 375px) để kiểm tra các phần tử UI.
   - Xác thực các nút điều khiển ghim chân (sticky bottom bar) và các card manifest không gây tràn ngang.

---

## 2. Các chỉ số chất lượng yêu cầu (Quality Gates)
- **Vite Build Gate:** Tiến trình đóng gói kết thúc thành công 100%, không sinh ra cảnh báo (warnings) hoặc lỗi biên dịch nghiêm trọng.
- **Sidebar Visibility Gate:** Tài xế không nhìn thấy các menu cấu hình hệ thống hoặc báo cáo quản trị.
- **IDOR Protection Gate:** Tài xế cố tình truy cập vào URL `/internal/driver/trips/{otherTripId}` (của tài xế khác) sẽ hiển thị màn hình báo lỗi "Không có quyền truy cập" hoặc được backend chặn trả về mã lỗi 403 Forbidden.
- **Completed Alert Gate:** Khi bấm "Hoàn thành chuyến" khi còn khách, popup phải hiển thị đầy đủ danh sách ghế còn thiếu.
