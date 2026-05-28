# ⬛ Blackbox Test Cases: Seat Booking & Seat Holding

---

## 🎯 Mục tiêu
Kiểm tra toàn bộ luồng đặt vé từ góc nhìn người dùng cuối, đảm bảo:
- Đúng nghiệp vụ giữ ghế – đặt vé – thanh toán
- Không xảy ra lỗi double booking
- Trạng thái ghế hiển thị chính xác theo thời gian thực

---

## 📝 Kịch bản Test

### 🔹 Kịch bản 1: Đặt vé và thanh toán thành công

- **Bước 1:** Người dùng chọn chuyến xe Đà Lạt → Sài Gòn (ngày 20/05).  
- **Bước 2:** Chọn ghế A05 (trạng thái `AVAILABLE`).  
- **Bước 3:** Nhấn "Tiếp tục" → hệ thống giữ ghế (status → `HELD`).  
- **Bước 4:** Nhập thông tin hành khách (Tên, SĐT).  
- **Bước 5:** Chọn phương thức thanh toán (VNPAY).  
- **Bước 6:** Thanh toán thành công.  

- **Kết quả mong đợi:**  
  - Đơn đặt vé được tạo thành công  
  - Ghế A05 chuyển sang trạng thái `BOOKED`  
  - Người dùng nhận được mã vé / thông tin vé  
  - Ghế hiển thị màu xám (Đã bán) trên UI  

---

### 🔹 Kịch bản 2: Giữ ghế nhưng không thanh toán (Timeout)

- **Bước 1:** Người dùng chọn ghế B02  
- **Bước 2:** Hệ thống chuyển ghế sang trạng thái `HELD`  
- **Bước 3:** Người dùng không thực hiện thanh toán  
- **Bước 4:** Chờ quá thời gian giữ ghế (10 phút + buffer)  
- **Bước 5:** Refresh hoặc quay lại màn hình chọn ghế  

- **Kết quả mong đợi:**  
  - Ghế B02 tự động chuyển về `AVAILABLE`  
  - Không còn thuộc về session trước  
  - Người khác có thể chọn lại bình thường  

---

### 🔹 Kịch bản 3: Hai người cùng chọn 1 ghế (Concurrency)

- **Người A** và **Người B** cùng truy cập vào cùng 1 chuyến xe  

- **Bước 1:** Cả hai cùng chọn ghế A10 gần như đồng thời  
- **Bước 2:** Cả hai cùng nhấn "Tiếp tục"  

- **Kết quả mong đợi:**  
  - Chỉ **1 người duy nhất** giữ ghế thành công (`HELD`)  
  - Người còn lại nhận lỗi:
    - Thông báo: *"Ghế A10 vừa có người khác chọn"*  
    - HTTP Status: `409 Conflict`  
  - UI cập nhật lại trạng thái ghế chính xác  

---

### 🔹 Kịch bản 4: Kiểm tra điểm đón / trả

- **Bước 1:** Người dùng chọn điểm đón "Bến xe Miền Đông"  
- **Bước 2:** Hệ thống hiển thị vị trí trên bản đồ  

- **Kết quả mong đợi:**  
  - Marker hiển thị đúng tọa độ thực tế  
  - Tên điểm đón khớp với dữ liệu hệ thống  
  - Không bị lệch vị trí hoặc sai địa điểm  

---

### 🔹 Kịch bản 5: Refresh khi đang giữ ghế

- **Bước 1:** Người dùng chọn ghế C03  
- **Bước 2:** Hệ thống giữ ghế (`HELD`)  
- **Bước 3:** Người dùng nhấn F5 (reload trang)  

- **Kết quả mong đợi:**  
  - Hệ thống nhận diện lại session/user  
  - Ghế C03 vẫn thuộc về người dùng  
  - Timer giữ ghế tiếp tục chạy đúng thời gian còn lại  

---

### 🔹 Kịch bản 6: Thanh toán thất bại

- **Bước 1:** Người dùng chọn ghế D01  
- **Bước 2:** Đi đến bước thanh toán  
- **Bước 3:** Thanh toán thất bại / hủy thanh toán  

- **Kết quả mong đợi:**  
  - Đơn hàng không được tạo (hoặc ở trạng thái FAILED)  
  - Ghế vẫn ở trạng thái `HELD` cho đến khi hết hạn  
  - Sau khi hết thời gian → quay lại `AVAILABLE`  

---