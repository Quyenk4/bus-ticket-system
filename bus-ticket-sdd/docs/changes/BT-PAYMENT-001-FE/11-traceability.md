# Ma trận Truy vết Yêu cầu (Traceability Matrix)
# Mã Yêu cầu: BT-PAYMENT-001-FE - Quản lý Thanh toán phía Frontend

Tài liệu này ánh xạ các yêu cầu nghiệp vụ từ khách hàng tới các file nguồn, tài liệu thiết kế và các kịch bản kiểm thử tương ứng để đảm bảo tính toàn vẹn của sản phẩm.

---

## Bảng Ma trận Truy vết (Traceability Matrix Table)

| Mã Yêu cầu | Tên Yêu cầu Nghiệp vụ | File Nguồn Liên quan | Tài liệu Thiết kế | Mã Kịch bản Kiểm thử | Trạng thái |
| :---: | :--- | :--- | :---: | :---: | :---: |
| **REQ-01** | Bảng lịch sử Ledger thanh toán của hệ thống | `PaymentListPage.jsx` | `02-spec.md` (Mục 1) | **TC-09** | **Hoàn thành** |
| **REQ-02** | Bộ lọc Applied-Filter và tìm kiếm thanh toán | `PaymentListPage.jsx` | `02-spec.md` (Mục 1) | **TC-09** | **Hoàn thành** |
| **REQ-03** | Trang chi tiết giao dịch thanh toán kèm các card banner trạng thái SUCCESS/FAILED/PENDING | `PaymentDetailPage.jsx` | `02-spec.md` (Mục 2) | **TC-03** | **Hoàn thành** |
| **REQ-04** | Nút thanh toán bị khóa (disabled) kèm tooltip `"Booking đã được thanh toán"` khi trạng thái là PAID | `BookingDetailPage.jsx` | `02-spec.md` (Mục 3) | **TC-05** | **Hoàn thành** |
| **REQ-05** | Modal chọn CASH/BANK_TRANSFER tại quầy, read-only hiển thị tổng tiền | `BookingDetailPage.jsx` | `02-spec.md` (Mục 3) | **TC-02**, **TC-03** | **Hoàn thành** |
| **REQ-06** | Khuyến nghị nhập mã giao dịch kèm helper text khi chọn BANK_TRANSFER | `BookingDetailPage.jsx` | `02-spec.md` (Mục 3) | **TC-03** | **Hoàn thành** |
| **REQ-07** | Khóa chống spam double-submit (`submitLoading`) | `BookingDetailPage.jsx` | `06-impl-details.md` | **TC-04** | **Hoàn thành** |
| **REQ-08** | Định dạng tiền tệ VND chuẩn `350.000đ` | `formatters.js` | `06-impl-details.md` | **TC-09** | **Hoàn thành** |
| **REQ-09** | Việt hóa exception `PAYMENT_ALREADY_SUCCESS` và `BOOKING_NOT_PAYABLE` | `BookingDetailPage.jsx` | `06-impl-details.md` | **TC-07**, **TC-08** | **Hoàn thành** |
| **REQ-10** | Tự động đồng bộ hóa trạng thái booking và ghế ngồi lập tức sau thanh toán thành công | `BookingDetailPage.jsx` | `06-impl-details.md` | **TC-02** | **Hoàn thành** |
| **REQ-11** | Hiển thị và sắp xếp lịch sử thanh toán tại booking (`paidAt DESC`, fallback `createdAt DESC`) | `BookingDetailPage.jsx` | `06-impl-details.md` | **TC-06** | **Hoàn thành** |
| **REQ-12** | Phân quyền truy cập các màn hình thanh toán cho ADMIN và STAFF | `App.jsx`, `InternalSidebar.jsx` | `03-impl-plan.md` | **TC-01** | **Hoàn thành** |
