# 🗄️ Tiêu chuẩn Cơ sở dữ liệu (Database Standards)

Tài liệu này quy định cách thiết kế và tương tác với SQL Server.

---

## 1. Quy tắc đặt tên (Naming Conventions)

- **Table**: `snake_case`, số nhiều (VD: `trips`, `bookings`).
- **Column**: `snake_case` (VD: `seat_number`).
- **Foreign Key**: `fk_[table_name]_[referenced_table_name]`.
- **Index**: `idx_[table_name]_[column_name]`.

---

## 2. Các trường mặc định (Audit Fields)

Mọi bảng nghiệp vụ chính phải có:
- `created_at`: Thời gian tạo.
- `updated_at`: Thời gian cập nhật cuối.
- `created_by`: ID người tạo.
- `version`: Dùng cho Optimistic Locking.

---

## 3. Chính sách Soft Delete

- Không xóa vật lý các bản ghi quan trọng.
- Sử dụng cột `is_deleted` (bit/boolean) hoặc `deleted_at` (datetime).

---

## 4. MVP Locking Strategy 🚀

Để giải quyết vấn đề tranh chấp ghế:

### Giữ ghế (Seat Holding)
- **Pessimistic Locking**: Sử dụng `SELECT FOR UPDATE` khi xác nhận giữ ghế để đảm bảo không ai khác có thể can thiệp trong lúc xử lý.
- **Optimistic Locking**: Sử dụng cho các cập nhật trạng thái nhẹ hoặc khi không yêu cầu tính nhất quán tức thời tuyệt đối.

### Yêu cầu bắt buộc
- `seat_hold_expired_at`: Thời gian hết hạn giữ ghế.
- Cơ chế tự động release ghế hết hạn (Background Job).

---

## 5. Đảm bảo tính nhất quán (Consistency)

- **Transaction Isolation**: Sử dụng mức `READ_COMMITTED` mặc định, cân nhắc `SERIALIZABLE` cho các logic cực kỳ nhạy cảm.
- **Idempotency**: Sử dụng `idempotency_key` cho các giao dịch tài chính để tránh Duplicate Transaction.

---

## 6. Indexing

- Đánh index cho các cột thường xuyên dùng trong `WHERE`, `JOIN` và `ORDER BY`.
- Tránh đánh index quá nhiều gây chậm thao tác `INSERT/UPDATE`.
- Bắt buộc index cho: `trip_id`, `user_id`, `booking_code`.
