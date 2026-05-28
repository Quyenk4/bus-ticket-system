# Danh sách File và Cấu trúc Thay đổi - BT-STAFF-001

Dưới đây là danh sách toàn bộ các file mới và sửa đổi được đóng gói trong tính năng Quản lý Hồ sơ Nhân viên:

## 1. Các File Thêm mới (New Files)
* [StaffPosition.java](file:///c:/Doan/bus-ticket-be/src/main/java/com/quyen/bus_ticket_be/entity/StaffPosition.java): Enum định nghĩa 4 vị trí công việc nội bộ và các nhãn tiếng Việt tương ứng.
* [StaffProfile.java](file:///c:/Doan/bus-ticket-be/src/main/java/com/quyen/bus_ticket_be/entity/StaffProfile.java): Lớp thực thể JPA ánh xạ bảng `staff_profiles` gán quan hệ đơn hướng `@OneToOne` với tài khoản `User`.
* [StaffProfileRequest.java](file:///c:/Doan/bus-ticket-be/src/main/java/com/quyen/bus_ticket_be/dto/request/StaffProfileRequest.java): DTO yêu cầu chứa các điều khiển validation định dạng và bắt buộc.
* [StaffProfileResponse.java](file:///c:/Doan/bus-ticket-be/src/main/java/com/quyen/bus_ticket_be/dto/response/StaffProfileResponse.java): DTO phản hồi đóng gói các thông tin nhân viên kèm nhãn nhúng trực tiếp.
* [StaffProfileRepository.java](file:///c:/Doan/bus-ticket-be/src/main/java/com/quyen/bus_ticket_be/repository/StaffProfileRepository.java): Interface truy vấn JPA, tối ưu hóa N+1 bằng `JOIN FETCH`, loại trừ các hồ sơ đã bị xóa mềm (`deletedAt IS NULL`).
* [StaffProfileService.java](file:///c:/Doan/bus-ticket-be/src/main/java/com/quyen/bus_ticket_be/service/StaffProfileService.java): Định nghĩa các giao dịch nghiệp vụ cốt lõi.
* [StaffProfileServiceImpl.java](file:///c:/Doan/bus-ticket-be/src/main/java/com/quyen/bus_ticket_be/service/impl/StaffProfileServiceImpl.java): Triển khai toàn bộ logic xác thực, sinh mã tự động, email gốc và chống trùng chéo tài xế/nhân viên.
* [StaffProfileController.java](file:///c:/Doan/bus-ticket-be/src/main/java/com/quyen/bus_ticket_be/controller/StaffProfileController.java): REST API đầu cuối kiểm soát phân quyền RBAC chặt chẽ ở cấp độ Method.
* [StaffProfileSeeder.java](file:///c:/Doan/bus-ticket-be/src/main/java/com/quyen/bus_ticket_be/seeder/StaffProfileSeeder.java): Seeder khởi tạo dữ liệu mẫu chạy ở mức thứ tự `@Order(3)` để đảm bảo liên kết an toàn.
* [StaffProfileServiceTest.java](file:///c:/Doan/bus-ticket-be/src/test/java/com/quyen/bus_ticket_be/service/StaffProfileServiceTest.java): Các kịch bản kiểm thử đơn vị JUnit 5 và Mockito.

---

## 2. Các File Sửa đổi (Modified Files)
* [ErrorCode.java](file:///c:/Doan/bus-ticket-be/src/main/java/com/quyen/bus_ticket_be/exception/ErrorCode.java): Cập nhật thêm 7 mã lỗi nghiệp vụ nhân viên và câu cảnh báo tiếng Việt.
