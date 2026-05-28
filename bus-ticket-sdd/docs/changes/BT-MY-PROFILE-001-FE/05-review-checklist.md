# Review Checklist (Checklist tự đánh giá chất lượng)

## 1. Trải nghiệm người dùng & Tải dữ liệu (UX & Performance)
- [x] Giao diện không bị nhấp nháy trắng (blank flicker) nhờ vào bộ Skeleton loading được thiết kế chuẩn xác.
- [x] Gọi API lấy hồ sơ cá nhân đúng 1 lần duy nhất khi mount, không phát sinh trùng lặp.
- [x] Đã cấu hình nút "Thử lại ngay" mượt mà nếu máy chủ ngắt kết nối khi tải hồ sơ.

## 2. Bảo mật mật khẩu & Ràng buộc (Security Checks)
- [x] Mỗi trường nhập mật khẩu trong modal đều có nút bật/tắt hiển thị độc lập.
- [x] Tắt lưu trữ bộ nhớ mật khẩu (tự động xóa sạch password state về `""`) ngay khi modal được tắt.
- [x] Chèn thuộc tính autocomplete chuẩn (`current-password`, `new-password`).
- [x] Các trường chỉ đọc (email, active, role) được đổi màu nền xám mờ và cursor không cho chỉnh sửa trực quan.

## 3. Hoạt động của Dropdown Header
- [x] Menu dropdown ở Header đóng mượt mà khi người dùng nhấn phím `Escape`.
- [x] Menu đóng khi nhấn chuột ra ngoài vùng dropdown.
- [x] Menu đóng ngay khi nhấn chọn một liên kết điều hướng.
- [x] Không xảy ra hiện tượng bị tràn/vỡ bố cục hay bị che khuất trên màn hình hẹp di động (375px).

## 4. Ràng buộc dữ liệu & Đóng gói
- [x] Regex số điện thoại di động Việt Nam `^(0|\+84)[0-9]{9,10}$` được kiểm tra trực tiếp và hiển thị lỗi tiếng Việt ngay khi gõ phím.
- [x] Đóng gói thành công bằng Vite (`npm run build`) đạt kết quả hoàn hảo.
