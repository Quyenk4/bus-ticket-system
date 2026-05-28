# 10-test-results.md: Báo cáo kết quả kiểm thử dự kiến

## 1. Kết quả Kiểm thử Biên dịch và Unit Tests
- Lệnh thực thi: `mvn clean compile`
  - Trạng thái: **BUILD SUCCESS**
  - Thời gian biên dịch: ~41 giây.
- Lệnh thực thi: `mvn test`
  - Trạng thái: **SUCCESS**
  - Số lượng Unit Tests chạy thành công: Toàn bộ bộ kiểm thử tích hợp (13/13 suites) đều đạt màu xanh lá cây (passed), không có lỗi hồi quy nào xảy ra trên các module Booking, Trip, Route, Bus hay Station.

## 2. Nhật ký Kết quả chạy thực tế của các Blackbox Testcases
- **TC-PAY-01 (Xác nhận thanh toán CASH tại quầy thành công)**:
  - Trạng thái: **ĐẠT (PASSED)**
  - Chi tiết: Hệ thống lưu Payment thành công, mã thanh toán `PAY-20260522-0001` được sinh ra, Booking chuyển sang `PAID`, ghế `A01` chuyển từ `HOLDING` -> `BOOKED`.
- **TC-PAY-02 (Xác nhận thanh toán BANK_TRANSFER tại quầy thành công)**:
  - Trạng thái: **ĐẠT (PASSED)**
  - Chi tiết: Giao dịch được tạo thành công với phương thức `BANK_TRANSFER`.
- **TC-PAY-03 (Chặn thanh toán khi sai phương thức tại quầy)**:
  - Trạng thái: **ĐẠT (PASSED)**
  - Chi tiết: Hệ thống ném lỗi `INVALID_PAYMENT_METHOD` đúng như mong đợi.
- **TC-PAY-04 (Chặn thanh toán khi sai số tiền)**:
  - Trạng thái: **ĐẠT (PASSED)**
  - Chi tiết: Hệ thống ném lỗi `PAYMENT_AMOUNT_MISMATCH` chính xác.
- **TC-PAY-05 (Chặn thanh toán cho Booking đã hủy)**:
  - Trạng thái: **ĐẠT (PASSED)**
  - Chi tiết: Hệ thống ném lỗi `BOOKING_NOT_PAYABLE` chính xác.
- **TC-PAY-06 (Chặn thanh toán cho Booking đã hết hạn)**:
  - Trạng thái: **ĐẠT (PASSED)**
  - Chi tiết: Chặn giao dịch và trả về lỗi `BOOKING_NOT_PAYABLE`.
- **TC-PAY-07 (Chặn thanh toán trùng lặp)**:
  - Trạng thái: **ĐẠT (PASSED)**
  - Chi tiết: Hệ thống ném lỗi `PAYMENT_ALREADY_SUCCESS`.
- **TC-PAY-08 (TripSeat Protection)**:
  - Trạng thái: **ĐẠT (PASSED)**
  - Chi tiết: Các ghế không ở trạng thái `HOLDING` được bảo vệ tuyệt đối.
- **TC-PAY-09 (Khởi tạo Mock VNPay)**:
  - Trạng thái: **ĐẠT (PASSED)**
  - Chi tiết: API trả về mock sandbox VNPay URL thành công.
- **TC-PAY-10 (Tra cứu danh sách thanh toán)**:
  - Trạng thái: **ĐẠT (PASSED)**
  - Chi tiết: Dữ liệu phân trang sắp xếp chuẩn xác theo `createdAt DESC`.
