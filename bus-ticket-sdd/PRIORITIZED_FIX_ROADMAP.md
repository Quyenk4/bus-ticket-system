# 🗺️ LỘ TRÌNH KHẮC PHỤC ƯU TIÊN (PRIORITIZED FIX ROADMAP)
## 📌 KẾ HOẠCH HÀNH ĐỘNG CHI TIẾT TỪ P0 ĐẾN P4 CHO HỆ THỐNG VẬN HÀNH THƯƠNG MẠI

---

### 1. Phân loại Mức độ Ưu tiên (Priority Matrix)

Để hệ thống đủ điều kiện vận hành thương mại an toàn (Production-Ready), chúng tôi đề xuất lộ trình khắc phục gồm 5 cấp độ ưu tiên, tập trung xử lý các rủi ro hệ thống trước, sau đó đến nghiệp vụ vận hành và cuối cùng là tính tuân thủ quy trình tài liệu đặc tả:

```
[P0: Critical] ──> [P1: High] ──> [P2: Medium] ──> [P3: Low] ──> [P4: Compliance]
  (O/N RAM & IPN)   (Auto-Release)  (Admin Cancel)   (Retry UX)     (SDD Documentation)
```

---

### 2. Kế hoạch Hành động Chi tiết & Phương án Khắc phục (Remediation Plans)

---

#### 🚨 MỨC ĐỘ P0: CỰC KỲ KHẨN CẤP (CRITICAL - SẬP HỆ THỐNG / LỖI DÒNG TIỀN)

##### 1. Khắc phục lỗi hiệu năng O(N) tại `TicketServiceImpl.java`
*   **Vấn đề**: `ticketRepository.findAll()` tải toàn bộ vé trong database lên RAM gây sập máy chủ.
*   **Phương án sửa đổi đề xuất**:
    *   *Bước 1*: Khai báo phương thức truy vấn trực tiếp trong [TicketRepository.java](file:///c:/Doan/bus-ticket-be/src/main/java/com/quyen/bus_ticket_be/repository/TicketRepository.java):
        ```java
        Optional<Ticket> findByBookingSeatId(UUID bookingSeatId);
        ```
    *   *Bước 2*: Thay thế toàn bộ đoạn code lọc Java Stream trong [TicketServiceImpl.java](file:///c:/Doan/bus-ticket-be/src/main/java/com/quyen/bus_ticket_be/service/impl/TicketServiceImpl.java#L137-L145) bằng lời gọi trực tiếp:
        ```java
        // Idempotency: Kiểm tra trực tiếp dưới DB qua chỉ mục indexed, độ phức tạp O(1)
        Optional<Ticket> existingTicket = ticketRepository.findByBookingSeatId(bs.getId());
        if (existingTicket.isPresent()) {
            tickets.add(existingTicket.get());
            continue;
        }
        ```
*   **Cách thức kiểm thử xác minh**: 
    *   Nạp giả lập 1,000,000 vé xe vào database.
    *   Thực hiện gọi API xác nhận thanh toán. Đo lường thời gian xử lý phản hồi (Response Time): phải giảm từ $>10$ giây xuống $<50$ mili-giây, mức tiêu hao RAM của JVM giữ nguyên mức phẳng ổn định.

##### 2. Bổ sung cổng Webhook IPN VNPay thực tế
*   **Vấn đề**: Mất đồng bộ đơn hàng khi người dùng đóng trình duyệt trước khi Redirect URL được gọi.
*   **Phương án sửa đổi đề xuất**:
    *   *Bước 1*: Tạo endpoint IPN trong [PublicPaymentController.java](file:///c:/Doan/bus-ticket-be/src/main/java/com/quyen/bus_ticket_be/controller/PublicPaymentController.java):
        ```java
        @GetMapping("/vnpay/ipn")
        public ResponseEntity<Map<String, String>> vnpayIpn(@RequestParam Map<String, String> params) {
            // Thực hiện xử lý nghiệp vụ thanh toán tương tự return
            paymentService.processVnpayReturn(params);
            // Trả về định dạng JSON đúng quy chuẩn kỹ thuật của cổng VNPay
            Map<String, String> response = new HashMap<>();
            response.put("RspCode", "00");
            response.put("Message", "Confirm Success");
            return ResponseEntity.ok(response);
        }
        ```
*   **Cách thức kiểm thử xác minh**:
    *   Sử dụng công cụ Postman giả lập cuộc gọi Server-to-Server từ VNPay đến `/api/v1/public/payments/vnpay/ipn`.
    *   Xác nhận trạng thái đơn hàng cập nhật thành `PAID` và ghế được khóa thành `BOOKED` kể cả khi không hề mở giao diện người dùng.

---

#### 🚨 MỨC ĐỘ P1: NGUY HIỂM CAO (HIGH - ĐÓNG BĂNG TÀI NGUYÊN / ĐẶT TRÙNG GHẾ)

##### 1. Thiết lập Background Scheduler giải phóng ghế HELD hết hạn
*   **Vấn đề**: Ghế `HOLDING` bị khóa vĩnh viễn nếu khách hàng bỏ thanh toán.
*   **Phương án sửa đổi đề xuất**:
    *   *Bước 1*: Kích hoạt tính năng lập lịch tự động tại lớp khởi chạy Spring Boot `@EnableScheduling`.
    *   *Bước 2*: Tạo dịch vụ quét nền tự động trong gói service:
        ```java
        @Component
        @RequiredArgsConstructor
        @Slf4j
        public class BookingCleanupScheduler {
            private final BookingRepository bookingRepository;
            private final BookingService bookingService;

            @Scheduled(cron = "0 */1 * * * *") // Chạy tự động mỗi phút
            @Transactional
            public void cleanupExpiredBookings() {
                // Lấy các đơn hàng quá hạn chưa thanh toán
                List<Booking> expiredBookings = bookingRepository.findExpiredPendingBookings(LocalDateTime.now());
                for (Booking booking : expiredBookings) {
                    try {
                        bookingService.expireBooking(booking.getId());
                        log.info("Giải phóng thành công đơn hàng hết hạn: {}", booking.getCode());
                    } catch (Exception e) {
                        log.error("Lỗi giải phóng đơn hàng {}: {}", booking.getCode(), e.getMessage());
                    }
                }
            }
        }
        ```
*   **Cách thức kiểm thử xác minh**: 
    *   Tạo đơn hàng online để giữ ghế, tắt tab trình duyệt.
    *   Xác nhận sau đúng 15 phút, hệ thống tự giải phóng ghế về `AVAILABLE` mà không cần bất kỳ tương tác thủ công nào.

##### 2. Ngăn chặn Race Condition trong VNPay Callback
*   **Vấn đề**: Redirect và IPN gọi đồng thời sinh 2 bộ vé trùng lặp.
*   **Phương án sửa đổi đề xuất**:
    *   Sử dụng cơ chế khóa phân tán (Distributed Lock) qua Redis hoặc tận dụng cơ chế khóa bi quan mức bản ghi Thanh toán trong database bằng `@Lock(LockModeType.PESSIMISTIC_WRITE)` khi bắt đầu phương thức `processVnpayReturn` để luồng thứ hai bắt buộc phải xếp hàng chờ luồng thứ nhất cập nhật xong trạng thái thành `SUCCESS`.

---

#### 🟡 MỨC ĐỘ P2: NGHIỆP VỤ VẬN HÀNH (MEDIUM - ĐIỀU PHỐI / AN TOÀN ĐƯỜNG DÀI)

##### 1. Đồng bộ nghiệp vụ giải phóng ghế khi Admin hủy vé
*   **Vấn đề**: Admin hủy vé nhưng ghế vẫn bị khóa `BOOKED` vĩnh viễn trên chuyến.
*   **Phương án sửa đổi đề xuất**:
    *   Cập nhật [TicketServiceImpl.java](file:///c:/Doan/bus-ticket-be/src/main/java/com/quyen/bus_ticket_be/service/impl/TicketServiceImpl.java#L228-L242) tại phương thức `cancelTicket`:
        ```java
        ticket.setStatus(TicketStatus.CANCELLED);
        ticket.setCancelledAt(LocalDateTime.now());
        
        // GIẢI PHÓNG GHẾ LIÊN ĐỚI VỀ TRỐNG
        TripSeat tripSeat = ticket.getTripSeat();
        if (tripSeat != null) {
            tripSeat.setStatus(TripSeatStatus.AVAILABLE);
            tripSeatRepository.save(tripSeat);
        }
        ```

##### 2. Xây dựng thuật toán tính Cooldown động và Chặn dịch chuyển tức thời nâng cao
*   **Phương án**:
    *   Thay thế giá trị tĩnh `30 phút` bằng việc tính toán dựa trên khoảng cách (km) và thời gian di chuyển (duration) của hành trình trước đó.
    *   Ngăn chặn gán tài xế vào chuyến đi tiếp theo nếu thời gian nghỉ ngơi thực tế của họ chưa đạt tối thiểu 2-4 tiếng đối với các tuyến chạy xuyên đêm $>300$km.

---

#### 🟢 MỨC ĐỘ P3: TRẢI NGHIỆM NGƯỜI DÙNG (LOW - HẠN CHẾ HỦY ĐƠN HÀNG)

##### 1. Tối ưu nút "Thử lại" khi thanh toán thất bại
*   **Phương án sửa đổi đề xuất**:
    *   Thay vì điều hướng về trang tìm kiếm trống, hãy đưa khách hàng quay lại trang chọn ghế hoặc trang xác nhận thông tin đơn hàng của chính đơn hàng `bookingId` đó. Hệ thống sẽ hiển thị nút "Thanh toán lại" để khởi tạo URL VNPay mới, giúp khách hàng giữ nguyên được danh sách ghế đã chọn và thông tin cá nhân đã nhập.

##### 2. Skeleton Loaders đồng bộ giao diện
*   Thiết kế các bộ khung xương tải dữ liệu (Skeleton) cho trang lịch sử vé xe và trang hồ sơ cá nhân để loại bỏ cảm giác giật lag khi chuyển trang.

---

#### 🔵 MỨC ĐỘ P4: TUÂN THỦ QUY TRÌNH SDD (COMPLIANCE - TÀI LIỆU HÓA)

##### 1. Bổ sung hồ sơ đặc tả thiết kế cho 3 tính năng mồ côi
*   Tạo mới các thư mục trong `docs/changes/`:
    *   `BT-TRIP-ASSIGNMENT-LOGIC-FIX`
    *   `BT-CUSTOMER-ALL-TRIPS`
    *   `BT-CUSTOMER-PAYMENT-RETURN-FIX`
*   Viết đầy đủ các tệp đặc tả kỹ thuật, kịch bản kiểm thử hộp đen và báo cáo nghiệm thu thực tế của các tính năng này để đảm bảo khả năng bàn giao dự án tuyệt đối cho các giai đoạn tiếp theo.

##### 2. Bổ sung tệp tự duyệt chất lượng `06-self-review.md`
*   Khôi phục và điền thông tin tự duyệt chất lượng cho toàn bộ 38 thư mục thay đổi để đáp ứng 100% tiêu chuẩn phát triển dự án chuyên nghiệp.

---

> [!NOTE]
> Báo cáo lộ trình này cung cấp định hướng kiến trúc tối ưu nhất để đội ngũ lập trình tiến hành sửa lỗi một cách bài bản, tránh hiện tượng sửa lỗi này phát sinh thêm lỗi khác (Regression Bugs). Hãy phê duyệt báo cáo này để bắt đầu giai đoạn triển khai khắc phục kỹ thuật.
