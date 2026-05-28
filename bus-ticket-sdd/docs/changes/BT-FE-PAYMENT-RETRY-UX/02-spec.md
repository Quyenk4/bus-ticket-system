# 📑 Specification - BT-FE-PAYMENT-RETRY-UX
## Đặc tả kỹ thuật quy trình thử lại thanh toán thất bại (Payment Failure Retry UX)

---

### 1. Sơ đồ luồng xử lý và khôi phục (Recovery Flow Diagram)

Dưới đây là sơ đồ tuần tự thể hiện các kịch bản trả kết quả thanh toán từ VNPay và hành vi của ứng dụng:

```mermaid
sequenceDiagram
    autonumber
    participant U as Người dùng (Khách hàng)
    participant FE as CustomerPaymentReturnPage
    participant BE as Backend (API)
    participant VP as Cổng VNPay Sandbox

    VP-->>U: Chuyển hướng về Return URL
    U->>FE: Tải trang Return với Query Params
    FE->>BE: GET /api/v1/public/payments/vnpay/return (Xác thực giao dịch)
    BE-->>FE: Trả về PaymentResponse (bookingId, bookingStatus, status, code, amount, note)
    
    alt Trường hợp 1: Thanh toán THÀNH CÔNG (status = SUCCESS)
        FE-->>U: Hiển thị giao diện thành công (Màu xanh lá cây)
        Note over FE, U: Hiển thị các nút: "Xem vé của tôi" và "Về trang chủ"
    else Trường hợp 2: Thanh toán THẤT BẠI (status = FAILED) & Đơn hàng vẫn còn hạn (bookingStatus = PENDING_PAYMENT)
        FE-->>U: Hiển thị giao diện thất bại kèm nút "Thanh toán lại" (Amber Gold) & "Tìm chuyến mới"
        U->>FE: Click nút "Thanh toán lại"
        FE->>FE: Bật trạng thái tải (retrying = true, hiển thị Loader2)
        FE->>BE: POST /api/v1/customer/payments/vnpay/create (bookingId)
        alt Tạo liên kết mới thành công
            BE-->>FE: Trả về paymentUrl
            FE-->>U: Chuyển hướng tự động tới VNPay Sandbox
        else Gặp lỗi khi tạo liên kết mới
            BE-->>FE: Trả về lỗi hệ thống/quá hạn
            FE-->>U: Hiển thị thông báo Toast lỗi, trả trạng thái nút về bình thường
        end
    else Trường hợp 3: Thanh toán THẤT BẠI & Đơn hàng đã hết hạn hoặc không có bookingId
        FE-->>U: Chỉ hiển thị nút "Tìm chuyến mới" (Amber Gold) dẫn về /customer/search
    end
```

---

### 2. Mô tả các trạng thái giao diện chi tiết (UI States Specification)

#### 2.1. Trạng thái Đang tải (Loading State)
*   **Điều kiện**: Khi đang thực hiện API `verifyVnpayReturn` khi vừa tải trang.
*   **Thiết kế**: 
    *   Hộp thoại màu trắng bo tròn `rounded-3xl` bóng mờ `shadow-xl` nằm trên nền xám nhẹ `bg-slate-50/50`.
    *   Icon `Loader2` màu xanh navy đậm `#0A2E6D` xoay vòng liên tục `animate-spin`.
    *   Thông báo: *"Đang xác thực giao dịch. Vui lòng không đóng trình duyệt hoặc tải lại trang."*

#### 2.2. Trạng thái Giao dịch Thành công (Success State)
*   **Điều kiện**: `paymentData.status === 'SUCCESS' || paymentData.success === true || paymentData.responseCode === '00'`.
*   **Thiết kế**:
    *   Thanh màu trang trí ở đỉnh thẻ (Gold/Blue gradient bar). Bo góc thẻ lớn `rounded-[32px]`.
    *   Icon tích xanh lá cây `CheckCircle` có quầng sáng chuyển động `blur-xl opacity-60 animate-pulse`.
    *   Hiển thị chi tiết giao dịch: Mã đơn hàng (bookingCode), Mã giao dịch (paymentCode), Số tiền (định dạng `toLocaleString('vi-VN') đ`), Mã tham chiếu VNPay (transactionRef).
    *   Nút hành động chính: **"Xem vé của tôi"** (`/customer/me/tickets`) sử dụng màu xanh đặc trưng `#0A2E6D` và nút **"Về trang chủ"** (`/customer`).

#### 2.3. Trạng thái Giao dịch Thất bại - Hỗ trợ Thanh toán lại (Failed - Retry Available)
*   **Điều kiện**: Giao dịch không thành công VÀ có `paymentData.bookingId` VÀ `paymentData.bookingStatus === 'PENDING_PAYMENT'`.
*   **Thiết kế**:
    *   Icon chữ X đỏ `XCircle` cùng thông điệp *"Thanh toán chưa thành công"*.
    *   Hiển thị thông báo lý do lỗi từ backend (`paymentData.note` hoặc `errorMsg`).
    *   Hiển thị Mã đơn hàng (`bookingCode`) để tiện theo dõi.
    *   Cảnh báo màu đỏ nhạt khuyến nghị: *"Nếu tài khoản của quý khách đã bị trừ tiền, vui lòng liên hệ tổng đài..."*
    *   Nút hành động chính: **"Thanh toán lại"** (`Amber Gold` kèm icon `CreditCard`) - khi click sẽ đổi sang icon spinner và bị disable.
    *   Nút phụ kề bên: **"Tìm chuyến mới"** đổi sang phong cách xám nhạt `bg-slate-100 text-slate-700` để nhường sự chú ý cho nút Thanh toán lại.

#### 2.4. Trạng thái Giao dịch Thất bại - Không thể Thanh toán lại (Failed - Fallback Only)
*   **Điều kiện**: Giao dịch không thành công VÀ (không có `bookingId` HOẶC `bookingStatus !== 'PENDING_PAYMENT'`).
*   **Thiết kế**:
    *   Hoàn toàn tương tự giao diện thất bại nhưng **không hiển thị** nút "Thanh toán lại".
    *   Nút **"Tìm chuyến mới"** được nâng cấp thành màu chính **Amber Gold** (`bg-amber-500 text-white`) để người dùng dễ thao tác đặt chuyến xe mới từ đầu.
