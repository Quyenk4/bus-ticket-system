# 🚦 BÁO CÁO RỦI RO NGHIỆP VỤ & VẬN HÀNH THỰC TẾ (BUSINESS LOGIC ISSUES)
## 📌 PHÂN TÍCH LỖ HỔNG ĐIỀU PHỐI, BẤT ĐỐI XỨNG QUY TRÌNH VÀ AN TOÀN VẬN HÀNH

---

### 1. Lỗ hổng "Dịch chuyển tức thời" nâng cao (Advanced Driver & Bus Teleportation Risk)

Mặc dù hệ thống đã triển khai giải pháp sửa lỗi điều phối `BT-TRIP-ASSIGNMENT-LOGIC-FIX` để đảm bảo xe/tài xế phải ở đúng bến khởi hành thực tế của chuyến đi, thuật toán kiểm tra điều kiện này vẫn tồn tại một lỗ hổng vận hành thương mại cực kỳ nghiêm trọng liên quan đến **Thời gian di chuyển chuyển tiếp (Travel / Driving Time)** giữa hai chuyến đi liên tiếp.

#### 🚨 Kịch bản mô phỏng rủi ro thực tế:
1.  **Chuyến 1**: Xe 43B-0999 và Tài xế Nguyễn Văn A thực hiện chuyến đi **Đà Lạt (Bến A) $\rightarrow$ Huế (Bến B)**.
    *   *Giờ khởi hành*: 05:00 sáng.
    *   *Giờ đến dự kiến*: 13:00 trưa cùng ngày.
2.  **Hoàn thành Chuyến 1**: Lúc 13:00, tài xế kích thích hoàn thành chuyến.
    *   Hệ thống cập nhật vị trí hiện tại: **Huế (Bến B)**.
    *   Thời gian sẵn sàng tiếp theo (`availableFrom`): 13:00 + 30 phút = **13:30**.
3.  **Lập Chuyến 2**: Nhân viên điều hành tạo một chuyến đi mới trên hệ thống xuất phát từ **Đà Nẵng (Bến C) $\rightarrow$ TP.HCM** khởi hành lúc **14:00**.
    *   *Kiểm tra chéo của hệ thống*:
        *   Tài xế Nguyễn Văn A hiện tại đang ở đâu? Lúc lập lịch lúc 14:00, vị trí của Nguyễn Văn A đang ở Huế (Bến B).
        *   Tuyến mới xuất phát từ Đà Nẵng (Bến C).
        *   Huế (Bến B) $\neq$ Đà Nẵng (Bến C). Hệ thống chặn thành công không cho gán tài xế! ➡️ **Đây là trường hợp cơ bản được giải quyết.**
4.  **Tuy nhiên, kịch bản nâng cao bị vượt qua (Lỗ hổng thực tế)**:
    *   Nhân viên điều hành tạo chuyến đi mới từ **Huế (Bến B) $\rightarrow$ Đà Nẵng (Bến C)** khởi hành lúc **15:00** (Chuyến 2A). Gán Xe 43B-0999 và Tài xế A. ➡️ **Hệ thống cho phép** vì gán vị trí xuất phát trùng khớp Huế (Bến B) và khởi hành sau 13:30.
    *   Chuyến 2A này đến Đà Nẵng (Bến C) lúc **17:00** chiều.
    *   Đồng thời, nhân viên tạo Chuyến 3 đi từ **Đà Nẵng (Bến C) $\rightarrow$ Quy Nhơn** khởi hành lúc **17:15**. Gán Xe 43B-0999 và Tài xế A.
    *   *Hệ thống kiểm tra*: Lúc khởi hành Chuyến 3 (17:15), Xe và Tài xế đang ở Đà Nẵng (Bến C) sau khi hoàn thành Chuyến 2A lúc 17:00 và qua 30 phút cooldown chưa? Cooldown 30 phút tức là đến 17:30 mới được đi.
    *   Nhưng nếu người điều hành lách luật lập lịch trước khi chuyến xe 2A hoàn thành: Tại thời điểm **Tạo chuyến 3**, tài xế vẫn đang chạy chuyến 2A. Hệ thống không thể kiểm tra chính xác vị trí động của tài xế trên hành trình thực tế!
    *   Hơn thế nữa, nếu nhân viên điều hành gán Tài xế A cho một chuyến đi khởi hành từ **Đà Nẵng** chỉ 5 phút sau khi họ kết thúc chuyến tại **Huế** bằng cách sửa vị trí thủ công trên database hoặc điều phối thủ công, hệ thống hoàn toàn cho phép nếu không có cơ chế chặn dựa trên khoảng cách địa lý thực tế (GIS) hoặc thời gian di chuyển vật lý giữa 2 địa điểm.

---

### 2. Vi phạm quy chuẩn an toàn lao động & Thời gian Cooldown phi thực tế (Driver Fatigue & Cooldown Violation)

Quy định vận tải thương mại đường bộ yêu cầu tài xế xe khách đường dài phải nghỉ ngơi sau mỗi 4 tiếng lái xe liên tục và có khoảng nghỉ dài (ít nhất 4-8 tiếng) giữa các hành trình xuyên đêm để chống mỏi mệt (driver fatigue) và đảm bảo an toàn sinh mạng hành khách.

#### ⚠️ Sự thiếu sót nghiêm trọng trong mã nguồn:
*   Mã nguồn `TripServiceImpl.java` đang cấu hình cứng (hardcoded) thời gian nghỉ ngơi của cả xe và tài xế là **30 phút**:
    ```java
    driver.setAvailableFrom(LocalDateTime.now().plusMinutes(30));
    bus.setAvailableFrom(LocalDateTime.now().plusMinutes(30));
    ```
*   **Hậu quả**: 
    1.  Tài xế vừa lái một chuyến đi dài 12 tiếng suốt đêm từ Hà Nội vào Đà Nẵng chỉ được hệ thống yêu cầu nghỉ ngơi 30 phút trước khi được gán tiếp vào chuyến chạy ngược ra Hà Nội. Điều này vi phạm nghiêm trọng luật lao động và an toàn giao thông đường bộ.
    2.  Hệ thống không hề phân biệt thời gian nghỉ ngơi cần thiết dựa trên **thời gian di chuyển thực tế (duration)** của chuyến xe vừa hoàn thành. Chuyến chạy 1 tiếng hay 15 tiếng đều có chung một mức nghỉ ngơi 30 phút.

---

### 3. Đóng băng tài nguyên do thiếu Auto-Release ghế (Resource Lockup Risk)

*   **Rủi ro kinh doanh**: Khi khách hàng chọn ghế trên website công cộng, hệ thống sẽ gọi API đặt giữ ghế, chuyển trạng thái `TripSeat` thành `HOLDING` và giữ trong 15 phút chờ thanh toán VNPay.
*   **Vấn đề**: Do thiếu Background Scheduler để tự giải phóng (quét tự động mỗi 1 phút), nếu khách hàng đóng trình duyệt hoặc không thực hiện thanh toán, ghế đó sẽ **bị giam vĩnh viễn ở trạng thái `HOLDING`**.
*   **Hậu quả**: 
    *   Nhà xe không thể bán ghế này cho bất kỳ ai khác qua cả kênh Online lẫn tại Quầy Counter.
    *   Chỉ sau một ngày hoạt động, hàng trăm ghế sẽ bị khóa ảo, dẫn đến việc chuyến xe báo hết ghế nhưng thực tế xe chạy rỗng (Empty Bus / Lost Revenue).

---

### 4. Bất đối xứng nghiêm trọng quy trình Hủy Vé (Asymmetrical Ticket Cancellation Workflow)

Hệ thống có sự phân tách rõ rệt nhưng sai lệch logic giữa hai kênh Hủy vé:

```mermaid
sequenceDiagram
    autonumber
    actor C as Khách hàng (Online)
    actor A as Điều hành viên (Internal)
    participant T as Ticket Entity
    participant S as TripSeat Entity

    Note over C,S: Quy trình Khách hàng tự hủy vé
    C->>T: Yêu cầu Hủy vé (trước 2 tiếng)
    T->>T: Cập nhật status = CANCELLED
    T->>S: Kích hoạt giải phóng ghế (status = AVAILABLE)
    Note right of S: Ghế lập tức được mở bán lại cho người khác!

    Note over A,S: Quy trình Admin/Nhân viên hủy vé tại quầy
    A->>T: Yêu cầu Hủy vé (hệ thống nội bộ)
    T->>T: Cập nhật status = CANCELLED
    Note right of S: 🔴 BỎ QUA bước giải phóng ghế! Ghế vẫn ở trạng thái BOOKED vĩnh viễn!
```

*   **Hậu quả**: Khi nhân viên nội bộ thực hiện hủy vé tại quầy (ví dụ để đổi vé cho khách hoặc hoàn tiền do khách báo hủy trực tiếp), **ghế bị khóa cứng vĩnh viễn** trên chuyến xe. Không thể bán lại ghế này cho khách hàng khác, gây tổn thất doanh thu trực tiếp cho nhà xe trên mỗi chuyến đi.

---

### 5. Quy trình Hoàn tiền Thủ công cực kỳ Rủi ro (High-Risk Manual Refund Flow)

*   Khi khách hàng hủy vé thành công trực tiếp trên cổng Online, hệ thống Backend thực hiện ghi chú đơn hàng cần hoàn tiền bằng cách ghi đè ghi chú thanh toán:
    ```java
    payment.setNote("PENDING_MANUAL_REFUND");
    ```
*   **Rủi ro bảo mật & vận hành**:
    1.  **Không có thực thể Quản lý Hoàn tiền (No Refund Entity)**: Hệ thống không có bảng dữ liệu riêng để quản lý yêu cầu hoàn tiền (`RefundRequest`), dẫn đến không có trạng thái phê duyệt (Pending $\rightarrow$ Approved $\rightarrow$ Refunded $\rightarrow$ Rejected).
    2.  **Khả năng thất thoát dòng tiền**: Nhân viên tài vụ phải đọc ghi chú thủ công bằng chữ trên danh sách giao dịch để chuyển khoản trả tiền cho khách. Quy trình thủ công hoàn toàn này rất dễ bị bỏ sót giao dịch, nhập sai số tiền cần hoàn, hoặc tệ hơn là **gian lận nội bộ** (nhân viên tự ý sửa ghi chú thanh toán thành `PENDING_MANUAL_REFUND` để rút tiền mặt của nhà xe).

---

> [!CAUTION]
> Các rủi ro vận hành thực tế này không thể được phát hiện bằng các bài kiểm thử CRUD đơn giản, nhưng sẽ gây ra hậu quả nhãn tiền ngay trong ngày đầu tiên chạy thực tế (Go-Live) với lượng khách hàng thật. Cần ưu tiên thiết kế lại quy trình gán vị trí động và tự động giải phóng tài nguyên ghế bị treo.
