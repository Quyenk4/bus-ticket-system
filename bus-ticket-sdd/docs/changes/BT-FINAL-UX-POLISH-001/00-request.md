# 📝 Request - BT-FINAL-UX-POLISH-001
## Đánh giá tổng thể, làm mịn và đồng bộ hóa trải nghiệm người dùng (UX/UI Polish)

---

### 1. Nguồn yêu cầu (Request Source)
*   **Mã số**: `BT-FINAL-UX-POLISH-001`
*   **Người yêu cầu**: Trưởng bộ phận Sản phẩm / UX Architect
*   **Độ ưu tiên**: 🔴 **P0 (Critical)**

---

### 2. Mô tả vấn đề (Problem Statement)
Trước buổi Demo sản phẩm chính thức, cần tiến hành rà soát tổng thể giao diện để loại bỏ tất cả các điểm nghẽn trải nghiệm (friction), sửa các liên kết chết, hoàn thiện responsive trên di động (đặc biệt là 375px), đồng bộ hóa màu sắc/typography và chuẩn bị đầy đủ bộ tài liệu đặc tả thiết kế (SDD).

---

### 3. Yêu cầu chi tiết (Detailed Requirements)
1.  **Đồng bộ hóa giao diện cốt lõi**:
    *   Rà soát màu sắc và font chữ: Đảm bảo sử dụng bảng màu Blue/Gold đồng nhất của Quyền Chuyên Bán Vé Xe.
    *   Đảm bảo tất cả các trang tải bất đồng bộ đều có trạng thái Loading, Empty, và Error chỉn chu, ngăn ngừa màn hình trắng trống rỗng.
2.  **Khắc phục lỗi trang chủ Khách hàng**:
    *   Sửa tiêu đề phần "Tại sao chọn" thành: *"Tại Sao Chọn Quyền Bán Vé Xe?"*
    *   Kích hoạt các nút bấm chết: nút "Khám phá bản đồ" điều hướng về trang tìm chuyến `/customer/search` và nút "Tìm hiểu thêm" điều hướng về trang hỗ trợ `/customer/support`.
3.  **Loại bỏ Neo liên kết chết (`href="#"`)**:
    *   Cập nhật `CustomerFooter.jsx` thay thế tất cả `href="#"` thành địa chỉ web thực tế hoặc liên kết hỗ trợ thích hợp.
    *   Hướng các liên kết chính sách chân trang về trang hỗ trợ `/customer/support` chứa FAQ đầy đủ để đem lại giá trị sử dụng.
4.  **Kiểm soát Biên dịch đóng gói**:
    *   Biên dịch và đóng gói hoàn toàn sạch sẽ (`npm run build`) không có bất kỳ lỗi cú pháp hay import dư thừa nào.
    *   Chạy bộ kiểm thử tự động Backend (`mvn test`) đảm bảo đạt tỷ lệ pass 100%.
