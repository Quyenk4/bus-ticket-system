# 📝 Request - BT-CUSTOMER-PAYMENT-RETURN-FIX
## Sửa lỗi hiển thị và liên kết trang Payment Return

*   **Mục tiêu**: Khắc phục lỗi nút bấm bị ẩn (do dùng sai token màu Tailwind `bg-primary-600`) và liên kết điều hướng bị hỏng khi thanh toán thất bại (trỏ về `/customer/me/dashboard` không tồn tại).
*   **Phạm vi**: 
    - Thay thế màu nút bấm thành màu chuẩn `bg-[#0A2E6D] hover:bg-[#07214F]`.
    - Đổi định hướng nút thất bại từ dashboard về trang tìm chuyến `/customer/search`.
*   **Tiêu chí thành công**: Nút bấm hiển thị rõ ràng, click nút chuyển tiếp đúng trang tìm kiếm chuyến đi.