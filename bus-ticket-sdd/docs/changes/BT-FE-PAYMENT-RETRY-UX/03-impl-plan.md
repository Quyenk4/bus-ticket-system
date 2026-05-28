# 🗺️ Implementation Plan - BT-FE-PAYMENT-RETRY-UX
## Kế hoạch triển khai cải tiến trải nghiệm thử lại thanh toán thất bại

---

### 1. Danh sách tệp tin thay đổi (Affected Files)

#### Frontend Components & API Services:
*   **[CustomerPaymentReturnPage.jsx](file:///c:/Doan/bus-ticket-fe/src/pages/customer/CustomerPaymentReturnPage.jsx)**: 
    *   Tích hợp `customerBookingApi` để gọi API tạo yêu cầu thanh toán mới.
    *   Bổ sung biến trạng thái phản ứng `retrying` điều khiển vòng quay loading trên nút bấm.
    *   Xây dựng phương thức `handleRetryPayment()` thực thi chuyển hướng an toàn tới VNPay Sandbox.
    *   Thiết kế giao diện cấu trúc thẻ cao cấp bo góc 3D, phối màu xanh Navy / Vàng Amber đặc trưng.
    *   Chia rõ ràng nhánh giao diện để hiển thị nút "Thanh toán lại" và chuyển nút "Tìm chuyến mới" thành dạng phụ (màu xám) hoặc chính (màu vàng) tùy ngữ cảnh.
*   **[customerBookingApi.js](file:///c:/Doan/bus-ticket-fe/src/api/customerBookingApi.js)**:
    *   Cung cấp API `createVnpayPayment: (data) => axiosClient.post('/customer/payments/vnpay/create', data)` để tái sử dụng mã đơn hàng cũ.

---

### 2. Kế hoạch từng bước và Xác thực (Step-by-step execution)

1.  **Bước 1: Kiểm tra Dịch vụ API**: Xác nhận cấu trúc tệp `customerBookingApi.js` có chứa hàm `createVnpayPayment` khớp với endpoint `/api/v1/customer/payments/vnpay/create` trên Backend.
2.  **Bước 2: Phát triển Component Giao diện**: Refactor toàn bộ tệp `CustomerPaymentReturnPage.jsx` với thiết kế UI lộng lẫy và xử lý các trạng thái nghiệp vụ.
3.  **Bước 3: Tích hợp thư viện thông báo**: Tận dụng `react-hot-toast` đã cấu hình sẵn trong dự án để thông báo chi tiết khi bắt đầu chuyển hướng hoặc phát sinh lỗi mạng.
4.  **Bước 4: Kiểm tra Biên dịch đóng gói**: Chạy lệnh `npm run build` trong thư mục `bus-ticket-fe` để đảm bảo dự án biên dịch thành công 100% không cảnh báo lỗi từ Rolldown/Vite.
