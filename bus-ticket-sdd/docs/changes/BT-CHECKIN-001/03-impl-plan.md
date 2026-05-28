# 03-impl-plan.md: Kế hoạch triển khai Java BT-CHECKIN-001

## 1. Tích hợp Pessimistic Locking chống Race Condition
Để giải quyết triệt để nguy cơ hai thiết bị cùng quét một mã vé cùng lúc (Double Check-in race condition), hệ thống áp dụng khóa bi quan khóa ghi (`PESSIMISTIC_WRITE`) trực tiếp tại tầng Repository:

```java
@Lock(LockModeType.PESSIMISTIC_WRITE)
@Query("SELECT t FROM Ticket t WHERE t.code = :code")
Optional<Ticket> findByCodeForUpdate(@Param("code") String code);
```

### Quy tắc hoạt động:
1. Khi có yêu cầu check-in xác nhận (`/confirm` hoặc `/confirm-code`), Service sẽ gọi `findByCodeForUpdate(code)`.
2. Spring Data JPA sẽ tạo câu lệnh SELECT ... FOR UPDATE trên cơ sở dữ liệu để khóa bản ghi vé này lại.
3. Bất kỳ yêu cầu đồng thời nào khác quét cùng mã vé này sẽ phải chờ đợi cho đến khi Transaction đầu tiên commit hoặc rollback.
4. Yêu cầu thứ hai sau khi có được khóa sẽ thấy trạng thái vé đã là `CHECKED_IN` và bị từ chối ngay lập tức với lỗi `CHECK_IN_ALREADY_DONE`.

---

## 2. Loại bỏ Quy tắc cửa sổ check-in 120 phút
Theo phê duyệt nghiệp vụ MVP, toàn bộ logic kiểm duyệt cửa sổ thời gian check-in 120 phút trước khi khởi hành bị loại bỏ hoàn toàn để giảm thiểu phiền hà tại quầy ga.

Quy trình phê duyệt chỉ kiểm tra trạng thái chuyến đi:
- Cho phép check-in khi Chuyến xe ở trạng thái `BOARDING` hoặc `RUNNING`.
- Ngăn chặn và ném lỗi `CHECK_IN_TRIP_NOT_ALLOWED` nếu chuyến xe ở các trạng thái khác (`SCHEDULED`, `COMPLETED`, `CANCELLED`).

---

## 3. Transaction & Tránh Lỗi Lazy Loading
Tất cả các hàm trong dịch vụ `CheckInServiceImpl` đều được đánh dấu bằng `@Transactional` để đảm bảo:
- Các thao tác đọc, cập nhật trạng thái vé và chèn bản ghi nhật ký Audit Log được thực thi trong một đơn vị giao dịch nguyên tử.
- Các thuộc tính Lazy Loading liên kết (như `Ticket -> Booking`, `Ticket -> Trip -> Route`) được phân tích và chuyển đổi sang DTO an toàn mà không phát sinh lỗi `LazyInitializationException` khi hệ thống cấu hình đóng phiên mở rộng (`spring.jpa.open-in-view=false`).
