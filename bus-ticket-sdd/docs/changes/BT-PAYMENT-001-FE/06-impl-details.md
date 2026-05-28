# Chi tiết Kỹ thuật Triển khai (Technical Implementation Details)
# Mã Yêu cầu: BT-PAYMENT-001-FE - Quản lý Thanh toán phía Frontend

Tài liệu này trình bày chi tiết các giải pháp kỹ thuật, cơ chế quản lý trạng thái (state management), thiết kế giao diện và xử lý sự kiện trong phân hệ thanh toán.

---

## 1. Cơ cấu Định dạng Tiền tệ (VND Format Utility)
Thay vì sử dụng tùy chọn mặc định của `Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' })` có thể tự động chèn khoảng trắng và ký hiệu `₫` tùy theo phiên bản trình duyệt, chúng tôi tối ưu trong `src/utils/formatters.js`:
```javascript
export const formatCurrency = (amount) => {
  if (amount === undefined || amount === null) return '0đ';
  return new Intl.NumberFormat('vi-VN').format(amount) + 'đ';
};
```
Cách tiếp cận này đảm bảo định dạng đầu ra luôn thống nhất dạng: `350.000đ` (dấu chấm phân tách hàng nghìn, không có khoảng trắng thừa, và hậu tố `đ` thân thiện).

---

## 2. Quản lý trạng thái và Sắp xếp Lịch sử thanh toán của Booking
Trong `BookingDetailPage.jsx`, danh sách giao dịch thanh toán liên đới được tải thông qua API `paymentApi.getPaymentsByBooking(id)`. Danh sách này được lưu trữ trong state `payments` và được render động bằng hàm tự kích hoạt (IIFE) kèm logic sắp xếp nghiêm ngặt:
```javascript
const sorted = [...payments].sort((a, b) => {
  const timeA1 = a.paidAt ? new Date(a.paidAt).getTime() : 0;
  const timeB1 = b.paidAt ? new Date(b.paidAt).getTime() : 0;
  if (timeB1 !== timeA1) {
    return timeB1 - timeA1;
  }
  const timeA2 = a.createdAt ? new Date(a.createdAt).getTime() : 0;
  const timeB2 = b.createdAt ? new Date(b.createdAt).getTime() : 0;
  return timeB2 - timeA2;
});
```
*Mục đích*: Đảm bảo các giao dịch mới nhất luôn xuất hiện trên cùng bằng cách so sánh primary key `paidAt` (thời điểm thanh toán thực tế) và fallback key `createdAt` (thời điểm tạo giao dịch thanh toán trong hệ thống).

---

## 3. Cơ chế Khóa Chống Double Submit & modal bảo vệ
Tại `BookingDetailPage.jsx`, nhân viên click nút thanh toán sẽ kích hoạt Modal.
- **Ràng buộc trạng thái**: Nếu `booking.status === 'PAID'`, nút bấm chuyển trạng thái `disabled`, thuộc tính `title` hiển thị tooltip `"Booking đã được thanh toán"` và hàm `onClick` chặn mở modal bằng kiểm tra:
  ```javascript
  onClick={() => {
    if (isPaid) return;
    setIsPaymentModalOpen(true);
  }}
  ```
- **Chống Spam**: Hàm `handleConfirmCounterPayment` chặn các hành động nhấp chuột liên tiếp bằng cờ `submitLoading`:
  ```javascript
  const handleConfirmCounterPayment = async (e) => {
    e.preventDefault();
    if (submitLoading) return;
    setSubmitLoading(true);
    ...
  ```
  Nút bấm "Xác nhận" trong Modal đồng thời chuyển đổi sang trạng thái xoay vòng Spinner và vô hiệu hóa (`disabled={submitLoading}`).

---

## 4. Xử lý Lỗi Exception Việt hóa chuyên sâu
Dịch vụ Backend sử dụng hệ thống Exception tập trung. Giao diện frontend sẽ ánh xạ các thông điệp lỗi này sang tiếng Việt dễ hiểu cho nhân viên bán vé:
```javascript
const errMsg = err.message || (err.data && err.data.message) || '';

if (errMsg.includes('PAYMENT_ALREADY_SUCCESS') || errMsg.includes('Booking đã được thanh toán thành công') || (err.data && err.data.errorCode === 'PAYMENT_ALREADY_SUCCESS')) {
  detailedMsg = 'Booking này đã được thanh toán trước đó.';
} else if (errMsg.includes('BOOKING_NOT_PAYABLE') || errMsg.includes('Trạng thái booking không cho phép thanh toán') || (err.data && err.data.errorCode === 'BOOKING_NOT_PAYABLE')) {
  detailedMsg = 'Booking hiện không thể thanh toán.';
}
```
Cơ chế này bắt lỗi dựa trên cả chuỗi thông điệp bị từ chối trực tiếp lẫn mã lỗi `errorCode` từ dữ liệu phản hồi JSON.

---

## 5. Đồng bộ hóa Trạng thái Ghế ngồi và Booking tức thì
Sau khi kết quả gọi API `confirmCounterPayment` trả về thành công:
1. Modal thanh toán tự động đóng và các biến nhập liệu được reset.
2. Hệ thống gọi chuỗi tải lại dữ liệu trong cùng một phiên làm việc:
   ```javascript
   await fetchBooking();
   await fetchPayments();
   ```
3. Việc cập nhật `booking` state kích hoạt React re-render, dẫn đến:
   - Sơ đồ ghế tự động cập nhật các ghế tương ứng sang trạng thái `BOOKED` (màu đỏ).
   - Badge trạng thái booking ở góc trái màn hình chuyển tức thì từ `PENDING_PAYMENT` (Chờ thanh toán) sang `PAID` (Đã thanh toán).
   - Danh sách giao dịch bên cột phải xuất hiện ngay bản ghi thanh toán vừa thực hiện.
