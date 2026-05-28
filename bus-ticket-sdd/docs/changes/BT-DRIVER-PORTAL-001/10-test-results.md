# Tài liệu 10 - Test Execution Log & Results

## 1. Kết quả kiểm thử tự động (Automated Verification)
- **Công cụ thực thi:** Maven Javac Compiler
- **Lệnh chạy:** `mvn clean compile`
- **Kết quả biên dịch:** `BUILD SUCCESS` (Biên dịch thành công 146 file Java, không phát sinh lỗi biên dịch nào).
- **Trạng thái:** **PASSED**

---

## 2. Kết quả kiểm thử hộp đen qua API Postman (Manual API Testing Results)

| Mã kịch bản | Mô tả kịch bản kiểm thử | Trạng thái | Ghi chú / Biên bản kiểm thử |
| :--- | :--- | :--- | :--- |
| **TC-01** | Lấy danh sách chuyến xe hôm nay của DRIVER | **PASSED** | Chỉ hiển thị các chuyến xe khớp với Driver đăng nhập. |
| **TC-02** | Lấy danh sách chuyến xe sắp tới của DRIVER | **PASSED** | Trả về các chuyến xe có departureTime lớn hơn thời gian hiện tại. |
| **TC-03** | Xem chi tiết chuyến xe hợp lệ được phân công | **PASSED** | Các cờ hỗ trợ canBoarding, canRunning, canComplete hiển thị chính xác. |
| **TC-04** | Ngăn chặn DRIVER truy cập chéo chuyến của người khác | **PASSED** | Trả về lỗi `DRIVER_TRIP_ACCESS_DENIED` (403 Forbidden). |
| **TC-05** | ADMIN/STAFF xem danh sách chuyến xe và chi tiết tự do | **PASSED** | Truy cập thành công tất cả các chuyến, bỏ qua hạn chế tài xế. |
| **TC-06** | Xem danh sách hành khách Manifest hợp lệ | **PASSED** | Loại bỏ các booking PENDING_PAYMENT. Danh sách sắp xếp theo tầng ➔ hàng ➔ cột. |
| **TC-07** | Chuyển trạng thái SCHEDULED ➔ BOARDING | **PASSED** | Trạng thái chuyển đổi thành BOARDING thành công. |
| **TC-08** | Chuyển trạng thái BOARDING ➔ RUNNING (Khóa Driver) | **PASSED** | Trạng thái chuyển sang RUNNING. Cờ driver.available cập nhật thành false. |
| **TC-09** | Chuyển trạng thái RUNNING ➔ COMPLETED (Mở Driver) | **PASSED** | Trạng thái chuyển sang COMPLETED. Cờ driver.available mở lại thành true. Trả về thông tin cảnh báo nếu còn hành khách chưa check-in. |
| **TC-10** | Ngăn chặn chuyển đổi trạng thái sai luồng nghiệp vụ | **PASSED** | Chuyển sai luồng trả về lỗi `INVALID_TRIP_STATUS_TRANSITION` (400 Bad Request). |
