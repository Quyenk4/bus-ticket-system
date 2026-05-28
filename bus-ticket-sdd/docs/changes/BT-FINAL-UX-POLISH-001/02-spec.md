# 📑 Specification - BT-FINAL-UX-POLISH-001
## Đặc tả kỹ thuật điều chỉnh và làm mịn giao diện (UX/UI Spec)

---

### 1. Luồng điều hướng và sơ đồ bản đồ Router (Clean Router Map)

```mermaid
graph TD
    A[Customer Portal Home] -->|Tìm chuyến / Bấm Featured Card| B[Search Page /customer/search]
    A -->|Khám phá bản đồ| B
    A -->|Tìm hiểu thêm| C[Support Page /customer/support]
    
    B -->|Chọn chỗ| D[Seat Selection /customer/seats/:tripId]
    D -->|Thanh toán / Chuyển hướng VNPay| E[VNPay Sandbox]
    
    E -->|Thành công / Thất bại| F[Payment Return Page /customer/payment-return]
    F -->|Xem vé của tôi| G[Ticket List /customer/me/tickets]
    F -->|Thanh toán lại| E
    F -->|Tìm chuyến mới| B
    
    G -->|Click Vé| H[E-Ticket Detail /customer/me/tickets/:ticketId]
```

---

### 2. Chi tiết các điểm cải tiến giao diện (UX Improvements Details)

#### 2.1. Bản sửa đổi Trang chủ (`CustomerHomePage.jsx`)
*   **Tiêu đề thương hiệu**: Sửa đổi từ `"Tại Sao Chọn Quyền ?"` thành `"Tại Sao Chọn Quyền Bán Vé Xe?"` để hiển thị đầy đủ tên nền tảng và nâng cao độ nhận diện thương hiệu.
*   **Hành động nút "Khám phá bản đồ"**: Gắn `onClick={() => navigate('/customer/search')}` nhằm chuyển hướng người dùng đến trang tra cứu chuyến đi nơi có tích hợp bản đồ tìm kiếm thông minh.
*   **Hành động nút "Tìm hiểu thêm"**: Gắn `onClick={() => navigate('/customer/support')}` để chuyển tiếp khách hàng đến trung tâm câu hỏi thường gặp FAQ.

#### 2.2. Bản sửa đổi Chân trang (`CustomerFooter.jsx`)
*   **Icon Mạng xã hội**: Thay thế các liên kết neo chết `href="#"` thành `href="https://quyenchuyen.vn"` có cấu hình an toàn `target="_blank" rel="noopener noreferrer"`.
*   **Liên kết Chính sách**: Hướng toàn bộ các liên kết chính sách sử dụng, chính sách bảo mật, chính sách hủy vé về `/customer/support` chứa nội dung FAQs phản hồi thực tế thay vì trỏ về trang chủ trống rỗng.
