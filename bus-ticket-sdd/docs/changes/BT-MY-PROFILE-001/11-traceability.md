# Traceability Matrix (Ma trận truy vết)

Ma trận dưới đây liên kết các yêu cầu nghiệp vụ của ticket `BT-MY-PROFILE-001` với các thành phần mã nguồn đã thay đổi và các ca kiểm thử tương ứng:

| Mã Yêu Cầu | Nội dung yêu cầu | File mã nguồn thay đổi | Test Case | Trạng thái |
|---|---|---|---|---|
| **REQ-01** | Tạo các DTO nghiệp vụ và tóm tắt | [MyProfileResponse.java](file:///c:/Doan/bus-ticket-be/src/main/java/com/quyen/bus_ticket_be/dto/response/MyProfileResponse.java), [StaffProfileSummary.java](file:///c:/Doan/bus-ticket-be/src/main/java/com/quyen/bus_ticket_be/dto/response/StaffProfileSummary.java), [DriverProfileSummary.java](file:///c:/Doan/bus-ticket-be/src/main/java/com/quyen/bus_ticket_be/dto/response/DriverProfileSummary.java), [UpdateMyProfileRequest.java](file:///c:/Doan/bus-ticket-be/src/main/java/com/quyen/bus_ticket_be/dto/request/UpdateMyProfileRequest.java), [ChangePasswordRequest.java](file:///c:/Doan/bus-ticket-be/src/main/java/com/quyen/bus_ticket_be/dto/request/ChangePasswordRequest.java) | **TC-01** đến **TC-12** | **Completed** |
| **REQ-02** | Khai báo 5 mã lỗi tiếng Việt | [ErrorCode.java](file:///c:/Doan/bus-ticket-be/src/main/java/com/quyen/bus_ticket_be/exception/ErrorCode.java) | **TC-09**, **TC-10**, **TC-11** | **Completed** |
| **REQ-03** | Phương thức truy vấn JPA tìm theo User ID | [StaffProfileRepository.java](file:///c:/Doan/bus-ticket-be/src/main/java/com/quyen/bus_ticket_be/repository/StaffProfileRepository.java) | **TC-02** | **Completed** |
| **REQ-04** | Thứ tự ưu tiên vai trò `ADMIN > STAFF > DRIVER > CUSTOMER` | [MyProfileServiceImpl.java](file:///c:/Doan/bus-ticket-be/src/main/java/com/quyen/bus_ticket_be/service/impl/MyProfileServiceImpl.java) | **TC-01**, **TC-02**, **TC-04**, **TC-06** | **Completed** |
| **REQ-05** | An toàn null (null-safety) khi tài khoản thiếu hồ sơ liên kết | [MyProfileServiceImpl.java](file:///c:/Doan/bus-ticket-be/src/main/java/com/quyen/bus_ticket_be/service/impl/MyProfileServiceImpl.java) | **TC-03**, **TC-05** | **Completed** |
| **REQ-06** | Đồng bộ tự động `fullName` và `phone` sang hồ sơ | [MyProfileServiceImpl.java](file:///c:/Doan/bus-ticket-be/src/main/java/com/quyen/bus_ticket_be/service/impl/MyProfileServiceImpl.java) | **TC-07** | **Completed** |
| **REQ-07** | Đảm bảo tính bất biến của email/role/active | [MyProfileServiceImpl.java](file:///c:/Doan/bus-ticket-be/src/main/java/com/quyen/bus_ticket_be/service/impl/MyProfileServiceImpl.java) | **TC-08** | **Completed** |
| **REQ-08** | Kiểm soát đổi mật khẩu và băm bằng BCrypt | [MyProfileServiceImpl.java](file:///c:/Doan/bus-ticket-be/src/main/java/com/quyen/bus_ticket_be/service/impl/MyProfileServiceImpl.java) | **TC-12** | **Completed** |
| **REQ-09** | Chống sử dụng lại mật khẩu cũ | [MyProfileServiceImpl.java](file:///c:/Doan/bus-ticket-be/src/main/java/com/quyen/bus_ticket_be/service/impl/MyProfileServiceImpl.java) | **TC-10** | **Completed** |
| **REQ-10** | Giới hạn độ dài mật khẩu mới tối đa 72 ký tự | [MyProfileServiceImpl.java](file:///c:/Doan/bus-ticket-be/src/main/java/com/quyen/bus_ticket_be/service/impl/MyProfileServiceImpl.java) | **TC-12** | **Completed** |
| **REQ-11** | Tạo các endpoints điều khiển và phân quyền | [MyProfileController.java](file:///c:/Doan/bus-ticket-be/src/main/java/com/quyen/bus_ticket_be/controller/MyProfileController.java) | — | **Completed** |
