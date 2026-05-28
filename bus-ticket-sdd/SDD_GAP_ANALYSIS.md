# 📑 BÁO CÁO PHÂN TÍCH KHOẢNG TRỐNG THIẾT KẾ (SDD GAP ANALYSIS)
## 📌 THỐNG KÊ CHI TIẾT SỰ LỆCH PHA GIỮA ĐẶC TẢ VÀ THỰC TẾ CODEBASE

---

### 1. Khoảng trống trong quy trình SDD Lifecycle (Process & Spec Gaps)

Quy trình phát triển phần mềm theo hướng tài liệu đặc tả (SDD-driven) yêu cầu tính kỷ luật cực kỳ nghiêm ngặt. Mỗi lát cắt tính năng (change slice) trong `docs/changes/` bắt buộc phải trải qua đầy đủ các bước lập kế hoạch, tự đánh giá chất lượng (self-review), kiểm thử độc lập và ghi nhận kết quả. Qua rà soát, chúng tôi phát hiện những lỗ hổng quy trình nghiêm trọng sau:

#### 1.1. Thiếu sót tệp Tự Kiểm duyệt (`06-self-review.md`)
*   🚨 **Thực trạng**: **Toàn bộ 38 thư mục thay đổi** (từ `BT-AUTH-001` đến `BT-TRIP-001-FE`) hoàn toàn **không tồn tại** tệp `06-self-review.md`.
*   *Tác hại*: Lập trình viên đã bỏ qua bước tự đánh giá mã nguồn chống rò rỉ dữ liệu, kiểm tra tài nguyên hệ thống, các tiêu chuẩn coding style và các tiêu chí an toàn trước khi đẩy mã nguồn lên nhánh chính. Đây là nguyên nhân trực tiếp dẫn đến việc các dòng lệnh debug thừa hay lỗi logic hiệu năng trọt lọt vào môi trường sản phẩm.

#### 1.2. Các lát cắt tính năng bị bỏ trống hoặc sơ sài
*   **`BT-INTERNAL-STABILIZATION-001` (Ổn định hiệu năng)**:
    *   *Yêu cầu*: Phải có đầy đủ 12 tệp tiêu chuẩn mô tả kế hoạch dọn dẹp console, tối ưu gói phụ thuộc và báo cáo kết quả kiểm thử tải.
    *   *Thực tế*: Chỉ có **duy nhất 1 tệp** mang tên `stabilization-summary.md` đóng vai trò tóm tắt. Hoàn toàn không có kế hoạch kiểm thử, danh sách tác vụ hay tài liệu truy vết.
*   **`BT-FARE-001-FE` (Quản lý giá vé Frontend)**:
    *   *Thực tế*: Chỉ có **6 trên tổng số 12 tệp** thiết kế tiêu chuẩn. Thiếu toàn bộ phần Kế hoạch kiểm thử (`07-test-plan.md`), Kết quả kiểm thử (`10-test-results.md`), Ma trận truy vết (`11-traceability.md`) và Báo cáo nghiệm thu (`12-report.md`).
*   **`BT-USER-001-FE` (Quản lý người dùng Frontend)**:
    *   *Thực tế*: Chỉ chứa vỏn vẹn **4 tệp** sơ sài. Hoàn toàn bỏ trống các giai đoạn thiết kế sâu, kế hoạch kiểm thử và nghiệm thu nghiệp vụ.

---

### 2. Khoảng trống Đặc tả Mô hình Dữ liệu (Data Model Gaps)

Khi đối chiếu tệp thiết kế kiến trúc lõi [data-model.md](file:///c:/Doan/bus-ticket-sdd/docs/architecture/data-model.md) với thực tế khai báo Entity trong Java Backend, chúng tôi phát hiện sự không đồng nhất nghiêm trọng tại thực thể cốt lõi nhất của hệ thống: **`TripSeat` (Ghế theo chuyến - Trái tim hệ thống chống trùng ghế)**.

| Trường thông tin (Fields) | Đặc tả SDD (data-model.md #1.5) | Khai báo thực tế (TripSeat.java) | Đánh giá & Rủi ro hệ thống |
| :--- | :--- | :--- | :--- |
| **`version`** | `Integer` (Optimistic Locking) | 🔴 **Không tồn tại** | **🚨 Cực kỳ nguy hiểm.** Mất đi lá chắn phòng thủ thứ hai (Optimistic Lock). Nếu cơ chế Pessimistic Lock bị bypass hoặc lỗi, hệ thống sẽ lập tức bị đặt trùng ghế (Double Booking) khi hàng trăm người truy cập cùng lúc. |
| **`expires_at`** | `Timestamp` (Hạn giữ ghế) | 🔴 **Không tồn tại** | **🚨 Rủi ro giam lỏng tài nguyên.** Hệ thống không lưu trữ trực tiếp thời điểm ghế hết hạn giữ ở mức bản ghi Ghế, dẫn đến việc không thể quét nhanh để giải phóng tài nguyên bị treo ở tầng DB. |
| **`held_by_session_id`** | `String` (Mã phiên giữ ghế) | 🔴 **Không tồn tại** | Thiếu thông tin định danh phiên giữ ghế của khách vãng lai, gây khó khăn cho việc đối chiếu và giải phóng tài nguyên theo Session khi người dùng tắt trình duyệt đột ngột. |
| **`held_by_user_id`** | `UUID` (Mã tài khoản giữ ghế) | 🔴 **Không tồn tại** | Không thể truy vết nhanh tài khoản nào đang chiếm dụng tài nguyên ghế khi có tranh chấp hoặc nghi ngờ gian lận mua vé số lượng lớn (hoarding). |

---

### 3. Khoảng trống Quy trình Nghiệp vụ (Flow Alignment Gaps)

Mô hình vận hành của hệ thống trên tài liệu thiết kế có những quy trình bắt buộc nhưng thực tế mã nguồn chưa đáp ứng hoặc đi ngược lại định hướng:

1.  **Cơ chế Tự động quét và Giải phóng Ghế hết hạn (Auto-Release Held Seats)**:
    *   *Đặc tả SDD*: Phải có một **Background Job** chạy chu kỳ **mỗi 1 phút** để tự động quét các ghế ở trạng thái `HELD` đã quá thời gian cho phép (10 hoặc 15 phút) và đưa trạng thái ghế về lại `AVAILABLE` để các khách hàng khác chọn mua ([data-model.md #4.3](file:///c:/Doan/bus-ticket-sdd/docs/architecture/data-model.md#L226-L230)).
    *   *Mã nguồn thực tế*: **Hoàn toàn không có bất kỳ dòng lệnh nào** cấu hình `@Scheduled` hay dịch vụ nền quét tự động giải phóng ghế trong Spring Boot Backend. Ghế chỉ được giải phóng thủ công khi nhân viên kích hoạt API hủy/hết hạn đơn hàng hoặc khi chạy bộ nạp demo dữ liệu (`DemoDataSeeder.java`). Điều này trực tiếp gây ra hiện tượng: **Bất kỳ ghế nào bị chọn giữ rồi bỏ thanh toán sẽ bị khóa vĩnh viễn ở trạng thái `HOLDING`**, làm tê liệt hệ thống bán vé sau vài giờ hoạt động.

2.  **Sự bất đối xứng trong Nghiệp vụ Hủy Vé (Asymmetrical Ticket Cancellation)**:
    *   *Khách hàng hủy vé* ([CustomerTicketServiceImpl.java](file:///c:/Doan/bus-ticket-be/src/main/java/com/quyen/bus_ticket_be/service/impl/CustomerTicketServiceImpl.java)): Giải phóng trạng thái ghế thành `AVAILABLE` và cập nhật đơn hàng thành hủy một phần/toàn bộ. ➡️ **Đúng nghiệp vụ**.
    *   *Quản trị viên hủy vé* ([TicketServiceImpl.java](file:///c:/Doan/bus-ticket-be/src/main/java/com/quyen/bus_ticket_be/service/impl/TicketServiceImpl.java)): Chỉ chuyển trạng thái vé thành `CANCELLED` mà **không hề giải phóng ghế liên đới** (giữ nguyên trạng thái `BOOKED` trên chuyến). ➡️ **Sai nghiệp vụ**. Nhà xe không thể bán lại ghế này dù vé đã bị hủy.

---

### 4. Đánh giá mức độ sai lệch tài liệu (SDD Drift Assessment)

Hệ thống đang rơi vào trạng thái **"Trôi dạt thiết kế" (Design Drift)** mức độ trung bình - cao. Các tính năng sửa lỗi quan trọng nhất không được lập hồ sơ thiết kế, trong khi các tính năng đã được thiết kế lại thiếu đi các lớp phòng thủ kỹ thuật quan trọng (Optimistic Lock, Scheduler Auto-release) khi triển khai thực tế. 

> [!WARNING]
> Cần khôi phục ngay lập tức quy trình viết tài liệu bổ sung cho các phần mã nguồn đã thay đổi nhưng chưa có hồ sơ thiết kế để đảm bảo khả năng bàn giao dự án lâu dài. Các khoảng trống đặc tả này phải được bổ sung trước khi tiến hành tối ưu hóa hệ thống.
