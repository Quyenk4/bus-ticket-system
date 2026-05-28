# 🔍 Traceability Matrix - BT-FE-PAYMENT-RETRY-UX
## Ma trận truy vết yêu cầu thiết kế và hiện thực hóa

---

### 1. Bản đồ ma trận truy vết (Traceability Map)

| Mã yêu cầu (Req ID) | Hồ sơ Spec (Spec ID) | Thành phần Code (Code Files) | Nhật ký Kiểm thử (Test Doc) | Báo cáo nghiệm thu |
| :--- | :--- | :--- | :--- | :--- |
| **BT-FE-PAYMENT-RETRY-UX** | `02-spec.md` | `CustomerPaymentReturnPage.jsx`<br>`customerBookingApi.js` | `10-test-results.md` | `12-report.md` |

---

### 2. Chi tiết liên kết điểm mã nguồn (Mapping Details)

#### 2.1. Nút bấm Thanh toán lại & Trạng thái tải động
*   **Yêu cầu**: Nút bấm màu Amber Gold có spinner khi đang xử lý API.
*   **Hiện thực hóa**: `CustomerPaymentReturnPage.jsx` dòng 199-211 sử dụng `retrying` boolean state, component `Loader2` quay tròn động, và gắn thuộc tính `disabled={retrying}`.
*   **Liên kết Spec**: [02-spec.md #2.3 (Failed - Retry Available)](file:///c:/Doan/bus-ticket-sdd/docs/changes/BT-FE-PAYMENT-RETRY-UX/02-spec.md#L39-L50).

#### 2.2. Cơ chế Dự phòng an toàn (Safety Fallback)
*   **Yêu cầu**: Tự động chuyển đổi vai trò và màu sắc nút "Tìm chuyến mới" khi hết hạn hoặc thiếu `bookingId`.
*   **Hiện thực hóa**: `CustomerPaymentReturnPage.jsx` dòng 212-221 phân tách điều kiện kiểm tra `paymentData?.bookingId && paymentData?.bookingStatus === 'PENDING_PAYMENT'`.
    *   Nếu thỏa mãn: Nút "Tìm chuyến mới" có màu xám nhẹ `bg-slate-100`.
    *   Nếu không thỏa mãn: Nút "Tìm chuyến mới" nâng tông màu Amber Gold `bg-amber-500 text-white`.
*   **Liên kết Spec**: [02-spec.md #2.4 (Failed - Fallback Only)](file:///c:/Doan/bus-ticket-sdd/docs/changes/BT-FE-PAYMENT-RETRY-UX/02-spec.md#L52-L57).

#### 2.3. Quy trình gọi API Tạo liên kết VNPAY mới
*   **Yêu cầu**: Bấm nút Thanh toán lại sẽ POST lên endpoint với existing bookingId.
*   **Hiện thực hóa**: `CustomerPaymentReturnPage.jsx` dòng 42-67 xây dựng hàm bất đồng bộ `handleRetryPayment()`, thực thi gọi API `customerBookingApi.createVnpayPayment` và tự động gán lại `window.location.href = response.paymentUrl`.
*   **Liên kết Spec**: [02-spec.md #1 (Sơ đồ luồng)](file:///c:/Doan/bus-ticket-sdd/docs/changes/BT-FE-PAYMENT-RETRY-UX/02-spec.md#L7-L31).
