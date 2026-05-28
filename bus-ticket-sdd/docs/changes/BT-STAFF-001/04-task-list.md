# Danh sách Công việc Hoàn thành - BT-STAFF-001

Dưới đây là danh sách toàn bộ các đầu mục công việc đã được hoàn thành 100% cho phân hệ Quản lý Hồ sơ Nhân viên:

- [x] 1. Khởi tạo Thực thể JPA và Enum Vị trí
  - [x] Tạo enum `StaffPosition` với đầy đủ các vị trí công việc nội bộ và nhãn tiếng Việt tương ứng.
  - [x] Thiết lập lớp thực thể `StaffProfile` cấu hình khóa ngoại `user_id` và các trường kiểm soát xóa mềm.

- [x] 2. Định nghĩa DTO Hợp đồng dữ liệu
  - [x] Xây dựng `StaffProfileRequest` tích hợp validation Jakarta Bean chặt chẽ.
  - [x] Xây dựng `StaffProfileResponse` đóng gói dữ liệu và tự động ánh xạ các nhãn tiếng Việt.

- [x] 3. Xây dựng Repository và Ngăn chặn N+1
  - [x] Tạo `StaffProfileRepository` mở rộng `JpaRepository`.
  - [x] Viết truy vấn JPQL tùy chỉnh sử dụng `LEFT JOIN FETCH` để nạp đồng thời User liên kết, giải quyết vấn đề hiệu năng N+1.
  - [x] Thiết lập bộ lọc loại trừ các bản ghi bị xóa mềm (`sp.deletedAt IS NULL`).

- [x] 4. Bổ sung Mã lỗi Nghiệp vụ
  - [x] Nâng cấp `ErrorCode.java` bổ sung 7 mã lỗi mới phục vụ phân hệ nhân sự.

- [x] 5. Triển khai Service Nghiệp vụ Cốt lõi
  - [x] Xây dựng `StaffProfileService` và lớp triển khai `StaffProfileServiceImpl`.
  - [x] Phát triển logic tự động sinh mã nhân viên chuẩn hóa dạng số thứ tự tăng dần.
  - [x] Thực thi cơ chế đồng bộ hóa email theo email của User liên kết làm gốc.
  - [x] Xây dựng chốt chặn chỉ cho phép liên kết tài khoản `User` có vai trò `STAFF`.
  - [x] Tạo logic ngăn chặn xung đột tài khoản đồng thời giữa tài xế và nhân viên.
  - [x] Triển khai xóa mềm giải phóng liên kết người dùng và chặn các thao tác cập nhật trên bản ghi đã xóa.

- [x] 6. Xây dựng API Controller Bảo mật
  - [x] Tạo `StaffProfileController` với đầy đủ các endpoint RESTful được bao bọc bằng lớp chuẩn hóa `ApiResponse.success`.
  - [x] Phân quyền truy cập ở cấp độ Method sử dụng `@PreAuthorize` của Spring Security.

- [x] 7. Viết Seeder Khởi tạo Dữ liệu Mẫu
  - [x] Tạo `StaffProfileSeeder` chạy ở mức thứ tự `@Order(3)`, tự động quét và liên kết tài khoản `staff@test.com` với mã hồ sơ mẫu `STF-SELLER-001` đảm bảo tính lũy đẳng cao.

- [x] 8. Viết Kịch bản Kiểm thử Đơn vị
  - [x] Xây dựng `StaffProfileServiceTest` sử dụng JUnit 5 và Mockito kiểm thử thành công các luồng nghiệp vụ đặc thù.
