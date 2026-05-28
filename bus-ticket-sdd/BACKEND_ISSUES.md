# 💻 BÁO CÁO ĐÁNH GIÁ KỸ THUẬT BACKEND (BACKEND ISSUES & RISKS)
## 📌 PHÂN TÍCH HIỆU NĂNG O(N), LỖ HỔNG ĐỒNG THỜI VÀ BẢO MẬT GIAO DỊCH VNPAY

---

### 1. Rủi ro Sập hệ thống do nghẽn hiệu năng O(N) (Out Of Memory & Performance Bottleneck)

Đây là lỗi thiết kế nghiêm trọng nhất trong phần xử lý giao dịch Backend, có nguy cơ trực tiếp làm sập (Crash) toàn bộ hệ thống Spring Boot khi số lượng vé bán ra tăng lên.

#### 🚨 Vùng mã nguồn chứa lỗi:
Tệp [TicketServiceImpl.java](file:///c:/Doan/bus-ticket-be/src/main/java/com/quyen/bus_ticket_be/service/impl/TicketServiceImpl.java#L137-L145) tại phương thức `generateTicketsForBooking`:
```java
// Idempotency: If ticket already exists for booking seat, skip creation and reuse existing
Optional<Ticket> existingTicket = ticketRepository.findAll().stream()
        .filter(t -> t.getBookingSeat().getId().equals(bs.getId()))
        .findFirst();

if (existingTicket.isPresent()) {
    tickets.add(existingTicket.get());
    continue;
}
```

#### 💥 Phân tích tác hại kỹ thuật:
1.  **Độ phức tạp O(N) bộ nhớ & CPU**: Khi thanh toán thành công, hệ thống tiến hành phát hành vé cho từng ghế trong đơn hàng. Để đảm bảo không phát hành trùng vé (Idempotency), dòng code trên đã gọi lệnh `ticketRepository.findAll()`. Lệnh này sẽ **tải toàn bộ các bản ghi vé xe đang có trong cơ sở dữ liệu** lên bộ nhớ RAM của ứng dụng Spring Boot, chuyển thành Java Stream và thực hiện bộ lọc (filter).
2.  **Rò rỉ bộ nhớ (Out Of Memory Error)**:
    *   *Giai đoạn đầu (Demo)*: Database chỉ có vài chục bản ghi vé xe $\rightarrow$ Hệ thống chạy mượt mà, không phát hiện ra lỗi.
    *   *Giai đoạn vận hành thật (Production)*: Sau vài tháng chạy thực tế, cơ sở dữ liệu tích lũy hơn **100,000 vé xe**. Mỗi lần có một đơn hàng mới thanh toán thành công, Spring Boot sẽ tải 100,000 bản ghi này vào bộ nhớ đệm JPA. Nếu có 10 giao dịch diễn ra đồng thời, hệ thống sẽ cố gắng tải **1,000,000 thực thể vé** lên RAM cùng một lúc.
    *   *Kết quả*: Máy chủ lập tức cạn kiệt bộ nhớ RAM, kích hoạt Java GC Overhead Limit Exceeded và **treo cứng toàn bộ ứng dụng**, làm gián đoạn mọi hoạt động đặt vé của khách hàng.

---

### 2. Rủi ro Treo thanh toán do thiếu Webhook IPN thực tế (Missing VNPay IPN Webhook Endpoint)

Tích hợp cổng thanh toán trực tuyến luôn yêu cầu một cơ chế xác nhận trạng thái giao dịch độc lập, tin cậy tuyệt đối giữa hai máy chủ (Server-to-Server).

#### 🚨 Thiết kế hiện tại của Phân hệ VNPay:
*   Mã nguồn `PublicPaymentController.java` chỉ khai báo duy nhất một cổng phản hồi:
    ```java
    @GetMapping("/vnpay/return")
    public ApiResponse<PaymentResponse> vnpayReturn(@RequestParam Map<String, String> params)
    ```
*   Đây là **Redirect URL** (Địa chỉ chuyển hướng trình duyệt của Khách hàng từ trang VNPay quay lại Website bán vé sau khi thanh toán).

#### 💥 Rủi ro Vận hành & Khiếu nại từ Khách hàng:
*   Nếu khách hàng thực hiện trừ tiền thành công trên ứng dụng Ngân hàng, nhưng trong quá trình chuyển hướng quay lại trang web:
    *   Trình duyệt của khách hàng bị đơ/tự đóng.
    *   Mất kết nối mạng 3G/4G trên thiết bị di động của khách hàng.
    *   Khách hàng nhấn nút tắt tab trước khi trang `/customer/payment-return` tải xong.
*   **Hậu quả**: Lệnh gọi API `/api/v1/public/payments/vnpay/return` **không bao giờ được thực thi**.
    *   *Phía khách hàng*: Đã bị trừ tiền trong tài khoản ngân hàng.
    *   *Phía hệ thống bán vé*: Trạng thái đơn đặt vé vẫn nằm ở `PENDING_PAYMENT`, trạng thái ghế vẫn là `HOLDING` và sẽ bị hết hạn rồi hủy đơn sau 15 phút.
    *   *Kết quả*: **Khách hàng mất tiền nhưng không nhận được vé**. Điều này gây ra làn sóng khiếu nại cực kỳ phức tạp và hủy hoại uy tín thương hiệu của nhà xe.

---

### 3. Lỗ hổng Tranh chấp đồng thời khi VNPay Callback kép (Concurrent Callback Race Condition)

Khi triển khai thực tế cổng thanh toán, VNPay sẽ gửi song song hai yêu cầu xác nhận kết quả:
1.  Redirect của trình duyệt người dùng đến URL Return.
2.  Yêu cầu Server-to-Server độc lập từ VNPay Gateway đến URL IPN của nhà xe (được gửi tự động để đảm bảo đồng bộ).

#### 🚨 Lỗ hổng Race Condition trong xử lý Callback:
Trong phương thức `processVnpayReturn` ([PaymentServiceImpl.java](file:///c:/Doan/bus-ticket-be/src/main/java/com/quyen/bus_ticket_be/service/impl/PaymentServiceImpl.java#L330-L333)):
```java
// Idempotency check
if (payment.getStatus() == PaymentStatus.SUCCESS || payment.getStatus() == PaymentStatus.FAILED) {
    return mapToResponse(payment);
}
```

*   **Phân tích lỗi**:
    *   Hai luồng xử lý (Thread A từ Redirect, Thread B từ IPN) cùng truy cập API tại cùng một mili-giây.
    *   Tại thời điểm kiểm tra điều kiện `payment.getStatus()`, cả hai luồng đều đọc trạng thái ban đầu của bản ghi thanh toán là `PENDING`.
    *   Do đó, cả hai luồng đều **bỏ qua chốt chặn an toàn (idempotency check)**.
    *   Cả hai luồng tiến hành xác thực chữ ký số, cùng chạy lệnh `payment.setStatus(PaymentStatus.SUCCESS)` và cùng gọi lệnh sinh vé xe:
        ```java
        ticketService.generateTicketsForBooking(booking.getId());
        ```
    *   **Kết quả**: Hệ thống sẽ sinh ra **2 bộ vé xe trùng lặp** cho cùng một chiếc ghế của cùng một đơn hàng, hoặc gây ra lỗi xung đột khóa ngoại cơ sở dữ liệu (Database Constraint Violation) gây sập giao dịch.

---

### 4. Thiếu hụt Lá chắn phòng thủ thứ hai - Optimistic Locking

*   **Thực trạng**: Mặc dù đặc tả kiến trúc lõi quy định rõ thực thể `TripSeat` phải áp dụng `@Version` để kích hoạt Optimistic Locking nhằm chống lại các cập nhật chồng chéo, mã nguồn Entity `TripSeat.java` **hoàn toàn bỏ trống trường này**.
*   **Hậu quả**: Nếu có bất kỳ luồng xử lý nội bộ nào (ví dụ: nhân viên Counter cập nhật khóa ghế thủ công trùng lúc khách hàng mua online) mà không gọi qua phương thức khóa Pessimistic Lock `findAllByIdInForUpdate`, cơ sở dữ liệu sẽ cho phép thực thi cả hai câu lệnh cập nhật, phá vỡ tính nhất quán dữ liệu của sơ đồ ghế.

---

> [!TIP]
> Việc tối ưu nghẽn hiệu năng O(N) và xây dựng cổng Webhook IPN chuẩn là những tác vụ kỹ thuật bắt buộc thuộc mức độ ưu tiên P0 (Critical). Chúng cần được thực hiện đầu tiên để bảo vệ tài nguyên máy chủ và đảm bảo tính sống còn của hệ thống giao dịch trực tuyến.
