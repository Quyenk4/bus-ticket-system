# 🗺️ Implementation Plan - BT-FINAL-UX-POLISH-001
## Kế hoạch triển khai rà soát tổng thể và làm mịn giao diện trước Demo

---

### 1. Các tệp tin chịu tác động (Affected Files)

#### Frontend Files:
*   **[CustomerHomePage.jsx](file:///c:/Doan/bus-ticket-fe/src/pages/customer/CustomerHomePage.jsx)**:
    *   Sửa đổi text tiêu đề tĩnh "Tại sao chọn".
    *   Gắn định hướng `navigate` cho các nút bấm quảng bá tính năng.
*   **[CustomerFooter.jsx](file:///c:/Doan/bus-ticket-fe/src/components/customer/CustomerFooter.jsx)**:
    *   Sửa các thẻ neo liên kết chết `a href="#"`.
    *   Cập nhật điểm đến của các thẻ `Link to` trong vòng lặp chính sách.

---

### 2. Kế hoạch xác thực và đóng gói (Step-by-step Verification)

1.  **Bước 1: Sửa đổi mã nguồn**: Thực hiện chỉnh sửa mã nguồn giao diện ở trang chủ và chân trang.
2.  **Bước 2: Xác thực đóng gói Frontend**: Chạy `npm run build` đảm bảo không phát sinh lỗi cảnh báo cú pháp từ Rolldown.
3.  **Bước 3: Chạy toàn bộ Test Suite Backend**: Thực thi `mvn test` đảm bảo 100% test cases backend hoạt động ổn định và chính xác dưới các điều kiện ràng buộc vị trí và cooldown mới.
4.  **Bước 4: Đồng bộ hóa tài liệu SDD**: Viết và lưu trữ đầy đủ 8 tệp tin nhật ký thiết kế SDD cho lát cắt tính năng đánh giá làm mịn này.
