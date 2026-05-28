# 🔍 BÁO CÁO KHOẢNG TRỐNG TRUY VẾT KIẾN TRÚC (TRACEABILITY GAPS & ORPHAN AUDIT)
## 📌 KHẢO SÁT TÍNH TUÂN THỦ QUY TRÌNH SDD VÀ CÁC TÍNH NĂNG "MỒ CÔI" TRONG CODEBASE

---

### 1. Nguyên tắc Truy vết Kiến trúc lõi (The Traceability Principle)

Theo tiêu chuẩn phát triển phần mềm **SDD (Software Design Document)** tích hợp hệ thống kiểm soát chất lượng nâng cao, **mọi dòng lệnh** được đưa vào codebase (cả Backend và Frontend) bắt buộc phải tuân theo vòng đời khép kín:

$$\text{Yêu cầu của Khách} \rightarrow \text{Tài liệu Đặc tả Spec} \rightarrow \text{Kế hoạch Thực thi} \rightarrow \text{Mã nguồn} \rightarrow \text{Kịch bản Kiểm thử} \rightarrow \text{Báo cáo Nghiệm thu}$$

Bất kỳ tính năng nào xuất hiện trong mã nguồn nhưng **không có hồ sơ thiết kế** trong thư mục đặc tả hệ thống `docs/changes/` sẽ bị phân loại là **Tính năng mồ côi (Orphan Implementation)**. Tính năng mồ côi tạo ra rủi ro cực lớn về bảo trì, gây đứt gãy sự hiểu biết của đội ngũ vận hành và làm mất đi khả năng kiểm soát chất lượng.

---

### 2. Danh sách các Tính năng Mồ côi cực kỳ Quan trọng (Orphaned Implementations)

Cuộc kiểm thử đã phát hiện **ba tính năng lõi cực kỳ quan trọng** đã được lập trình hoàn tất, hoạt động trên mã nguồn Backend và Frontend nhưng **hoàn toàn trống rỗng hồ sơ đặc tả** (không tồn tại thư mục thiết kế tương ứng trong `docs/changes/`):

#### 2.1. Lát cắt tính năng `BT-TRIP-ASSIGNMENT-LOGIC-FIX` (Sửa logic điều phối xe/tài xế)
*   **Mã nguồn thực tế**:
    *   *Backend*: Các thuộc tính `currentStation` và `availableFrom` trong `Bus.java` và `Driver.java`; các phương thức kiểm tra an toàn điều phối `validateBusAssignment` và `validateDriverAssignment` trong `TripServiceImpl.java`; trạng thái cập nhật vị trí tự động tại phương thức `updateTripStatus`.
    *   *Frontend*: Hộp thoại cập nhật chuyến xe `TripFormModal.jsx` với luồng vô hiệu hóa dropdown chọn xe/tài xế và cơ chế tải dữ liệu động từ máy chủ.
*   **Khoảng trống truy vết**: 🔴 **Không tồn tại bất kỳ tệp tin thiết kế nào.**
    *   Không có tài liệu thiết kế nghiệp vụ điều phối, không có kịch bản kiểm thử chống teleportation, không có báo cáo nghiệm thu tính năng. Điều này dẫn đến việc kiến trúc sư hệ thống tiếp theo không thể hiểu tại sao lại có sự xuất hiện của `availableFrom` và cơ chế tính toán 30 phút cooldown.

#### 2.2. Lát cắt tính năng `BT-CUSTOMER-ALL-TRIPS` (Xem tất cả chuyến xe khả dụng)
*   **Mã nguồn thực tế**:
    *   *Backend*: Phương thức truy vấn `searchPublicTrips` trong `TripRepository.java` hỗ trợ trả về tất cả chuyến đi khi các tham số tìm kiếm điểm đi/đến bằng rỗng.
    *   *Frontend*: Nút bấm "Xem tất cả chuyến" trên giao diện trang chủ `CustomerHomePage.jsx` và logic tự động kích hoạt truy vấn danh sách chuyến xe đang mở bán trên `CustomerSearchPage.jsx` khi không nhận được tham số URL.
*   **Khoảng trống truy vết**: 🔴 **Không tồn tại thư mục thiết kế trong `docs/changes/`.**
    *   Thiếu vắng đặc tả nghiệp vụ phân loại chuyến xe (chỉ hiển thị chuyến chưa khởi hành, đang mở bán, bỏ qua chuyến đã hủy). Nếu sau này có thay đổi về quy định hiển thị chuyến, lập trình viên sẽ sửa đổi mò mẫm không có cơ sở thiết kế gốc.

#### 2.3. Lát cắt tính năng `BT-CUSTOMER-PAYMENT-RETURN-FIX` (Sửa lỗi và Redesign trang kết quả thanh toán)
*   **Mã nguồn thực tế**:
    *   *Frontend*: Trang phản hồi kết quả thanh toán `CustomerPaymentReturnPage.jsx` với thiết kế bo tròn thẻ vàng-xanh cao cấp, hiển thị chi tiết mã giao dịch, số tiền chuyển khoản và thông báo cảnh báo lỗi kèm tổng đài hỗ trợ.
*   **Khoảng trống truy vết**: 🔴 **Không tồn tại thư mục thiết kế.**
    *   Mặc dù tính năng này đã cải thiện đáng kể mặt mỹ thuật giao diện (Premium UI/UX), việc thiếu đặc tả trạng thái phản hồi của cổng VNPay (mã phản hồi `00` là thành công, các mã khác là lỗi) khiến phân hệ này trở thành một "hộp đen" kỹ thuật đối với đội kiểm thử tự động.

---

### 3. Bảng ma trận đối chiếu Tính tuân thủ SDD (Compliance & Traceability Matrix)

Dưới đây là bảng thống kê tổng hợp trạng thái tài liệu đặc tả của toàn bộ các lát cắt tính năng liên quan đến đợt nâng cấp hệ thống bán vé:

| Mã thay đổi (Ticket Code) | Tính năng nghiệp vụ | Có mã nguồn (Code)? | Có hồ sơ thiết kế (SDD)? | Có tệp tự duyệt (06-self-review.md)? | Đánh giá Tuân thủ Quy trình |
| :--- | :--- | :---: | :---: | :---: | :--- |
| **`BT-TRIP-001`** | Lập lịch chuyến xe | ✅ Có | ✅ Có | 🔴 Không | ⚠️ Thiếu tự kiểm duyệt chất lượng. |
| **`BT-BOOKING-001`** | Quy trình Đặt vé | ✅ Có | ✅ Có | 🔴 Không | ⚠️ Thiếu tự kiểm duyệt chất lượng. |
| **`BT-PAYMENT-001`** | Xác nhận thanh toán | ✅ Có | ✅ Có | 🔴 Không | ⚠️ Thiếu tự kiểm duyệt chất lượng. |
| **`BT-TRIP-ASSIGNMENT-LOGIC-FIX`** | Chống dịch chuyển tức thời | ✅ Có | 🔴 Không | 🔴 Không | 🚨 **VI PHẠM (MỒ CÔI)**: Không có tài liệu. |
| **`BT-CUSTOMER-ALL-TRIPS`** | Xem tất cả chuyến xe | ✅ Có | 🔴 Không | 🔴 Không | 🚨 **VI PHẠM (MỒ CÔI)**: Không có tài liệu. |
| **`BT-CUSTOMER-PAYMENT-RETURN-FIX`** | Giao diện kết quả VNPay | ✅ Có | 🔴 Không | 🔴 Không | 🚨 **VI PHẠM (MỒ CÔI)**: Không có tài liệu. |
| **`BT-FARE-001-FE`** | Quản lý giá vé FE | ✅ Có | ⚠️ Sơ sài | 🔴 Không | 🚨 **VI PHẠM**: Thiếu 6 tệp đặc tả cốt lõi. |
| **`BT-USER-001-FE`** | Quản lý người dùng FE | ✅ Có | ⚠️ Sơ sài | 🔴 Không | 🚨 **VI PHẠM**: Thiếu 8 tệp đặc tả cốt lõi. |

---

### 4. Kết luận & Khuyến nghị nâng cao chất lượng dự án (Recommendation)

Sự tồn tại của các tính năng mồ côi và khoảng trống lớn trong quy trình tự đánh giá (`06-self-review.md`) là một hồi chuông cảnh báo về tính kiểm soát của hệ thống. 

> [!IMPORTANT]
> Khuyến nghị lập tức thành lập các thư mục thiết kế bổ sung cho 3 tính năng mồ côi nêu trên. Nội dung tài liệu phải mô tả chính xác những gì đã được viết trong mã nguồn thực tế để tái lập sự đồng bộ tuyệt đối cho dự án trước khi tiến hành nghiệm thu kỹ thuật (Acceptance Testing).
