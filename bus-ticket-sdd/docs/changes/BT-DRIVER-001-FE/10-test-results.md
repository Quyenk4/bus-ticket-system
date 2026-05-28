# Test Results

## 1. Môi trường Build
- **Script**: `npm run build`
- **Thời gian**: ~2.5 giây.
- **Kết quả**: Thành công (`✓ 1827 modules transformed.`). 
- **Cảnh báo**: 0 Error, không cảnh báo dư thừa.

## 2. Kết quả Manual Test (Thực tế)
- **UI Render**: Bảng dữ liệu hiển thị tốt, Form Modal bật lên mượt mà (animation).
- **Validation Form**: Các logic regex và kiểm tra ngày quá khứ / kinh nghiệm số âm bắt chặt chẽ.
- **Tương tác**: Các Toggle (Status & Availability) trả alert success nhanh nhạy, tự reload List data không cần F5.
- **RBAC**: STAFF bị khóa nút Edit / Disable action đúng như yêu cầu hệ thống.
