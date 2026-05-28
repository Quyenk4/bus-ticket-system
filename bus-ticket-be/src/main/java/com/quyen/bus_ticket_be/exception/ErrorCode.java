package com.quyen.bus_ticket_be.exception;

import org.springframework.http.HttpStatus;

public enum ErrorCode {
    ROUTE_NOT_FOUND("ROUTE_NOT_FOUND", "Tuyến đường không tồn tại", HttpStatus.NOT_FOUND),
    STATION_NOT_FOUND("STATION_NOT_FOUND", "Bến xe không tồn tại", HttpStatus.NOT_FOUND),
    DUPLICATE_CODE("DUPLICATE_CODE", "Mã code đã tồn tại", HttpStatus.BAD_REQUEST),
    INVALID_STATION_RELATION("INVALID_STATION_RELATION", "Trạm khởi hành và trạm kết thúc phải khác nhau", HttpStatus.BAD_REQUEST),
    STATION_INACTIVE("STATION_INACTIVE", "Bến xe đang tạm ngưng hoạt động, không thể tạo hoặc cập nhật tuyến đường", HttpStatus.BAD_REQUEST),
    ROUTE_CODE_INVALID("ROUTE_CODE_INVALID", "Mã tuyến đường chỉ được gồm chữ in hoa, số và dấu gạch ngang", HttpStatus.BAD_REQUEST),
    UNAUTHORIZED("UNAUTHORIZED", "Không có quyền truy cập", HttpStatus.FORBIDDEN),
    BUS_NOT_FOUND("BUS_NOT_FOUND", "Xe khách không tồn tại", HttpStatus.NOT_FOUND),
    DUPLICATE_BUS_CODE("DUPLICATE_BUS_CODE", "Mã xe khách đã tồn tại", HttpStatus.BAD_REQUEST),
    DUPLICATE_LICENSE_PLATE("DUPLICATE_LICENSE_PLATE", "Biển số xe đã tồn tại", HttpStatus.BAD_REQUEST),
    BUS_HAS_TRIPS("BUS_HAS_TRIPS", "Xe đã được xếp chuyến nên không thể thay đổi loại xe hoặc số ghế.", HttpStatus.BAD_REQUEST),
    BUS_CODE_INVALID("BUS_CODE_INVALID", "Mã xe khách chỉ gồm chữ in hoa, số và dấu gạch ngang", HttpStatus.BAD_REQUEST),
    SEAT_NOT_FOUND("SEAT_NOT_FOUND", "Ghế ngồi không tồn tại", HttpStatus.NOT_FOUND),
    DRIVER_NOT_FOUND("DRIVER_NOT_FOUND", "Tài xế không tồn tại", HttpStatus.NOT_FOUND),
    DRIVER_CODE_ALREADY_EXISTS("DRIVER_CODE_ALREADY_EXISTS", "Mã tài xế đã tồn tại", HttpStatus.BAD_REQUEST),
    DRIVER_PHONE_ALREADY_EXISTS("DRIVER_PHONE_ALREADY_EXISTS", "Số điện thoại đã tồn tại", HttpStatus.BAD_REQUEST),
    DRIVER_EMAIL_ALREADY_EXISTS("DRIVER_EMAIL_ALREADY_EXISTS", "Email đã tồn tại", HttpStatus.BAD_REQUEST),
    DRIVER_NATIONAL_ID_ALREADY_EXISTS("DRIVER_NATIONAL_ID_ALREADY_EXISTS", "CCCD/CMND đã tồn tại", HttpStatus.BAD_REQUEST),
    DRIVER_LICENSE_ALREADY_EXISTS("DRIVER_LICENSE_ALREADY_EXISTS", "Số GPLX đã tồn tại", HttpStatus.BAD_REQUEST),
    INVALID_LICENSE_EXPIRY_DATE("INVALID_LICENSE_EXPIRY_DATE", "Ngày hết hạn GPLX phải trong tương lai", HttpStatus.BAD_REQUEST),
    
    // Trip Errors
    TRIP_NOT_FOUND("TRIP_NOT_FOUND", "Chuyến xe không tồn tại", HttpStatus.NOT_FOUND),
    TRIP_CODE_ALREADY_EXISTS("TRIP_CODE_ALREADY_EXISTS", "Mã chuyến xe đã tồn tại", HttpStatus.BAD_REQUEST),
    ROUTE_NOT_AVAILABLE("ROUTE_NOT_AVAILABLE", "Tuyến đường không khả dụng hoặc đã ngừng hoạt động", HttpStatus.BAD_REQUEST),
    BUS_NOT_AVAILABLE("BUS_NOT_AVAILABLE", "Xe khách không tồn tại hoặc đã ngừng hoạt động", HttpStatus.BAD_REQUEST),
    DRIVER_NOT_AVAILABLE("DRIVER_NOT_AVAILABLE", "Tài xế đang bận không thể nhận chuyến", HttpStatus.BAD_REQUEST),
    DRIVER_NOT_ACTIVE("DRIVER_NOT_ACTIVE", "Tài xế không tồn tại hoặc đã ngừng hoạt động", HttpStatus.BAD_REQUEST),
    BUS_ALREADY_ASSIGNED("BUS_ALREADY_ASSIGNED", "Xe khách đã được phân công cho chuyến đi khác trong cùng khung giờ", HttpStatus.BAD_REQUEST),
    DRIVER_ALREADY_ASSIGNED("DRIVER_ALREADY_ASSIGNED", "Tài xế đã được phân công cho chuyến đi khác trong cùng khung giờ", HttpStatus.BAD_REQUEST),
    XE_TAI_XE_KHONG_SAN_SANG("XE_TAI_XE_KHONG_SAN_SANG", "Xe/Tài xế không có mặt tại bến xuất phát hoặc chưa sẵn sàng.", HttpStatus.BAD_REQUEST),
    INVALID_TRIP_TIME("INVALID_TRIP_TIME", "Thời gian khởi hành và kết thúc không hợp lệ", HttpStatus.BAD_REQUEST),
    INVALID_TICKET_PRICE("INVALID_TICKET_PRICE", "Giá vé phải lớn hơn hoặc bằng 0", HttpStatus.BAD_REQUEST),
    BUS_HAS_NO_ACTIVE_SEATS("BUS_HAS_NO_ACTIVE_SEATS", "Xe khách không có ghế trống nào", HttpStatus.BAD_REQUEST),
    INVALID_TRIP_STATUS("INVALID_TRIP_STATUS", "Trạng thái chuyến đi không hợp lệ", HttpStatus.BAD_REQUEST),
    INVALID_TRIP_STATUS_TRANSITION("INVALID_TRIP_STATUS_TRANSITION", "Không thể chuyển trạng thái chuyến xe theo luồng hiện tại.", HttpStatus.BAD_REQUEST),
    TRIP_CANNOT_BE_UPDATED("TRIP_CANNOT_BE_UPDATED", "Chỉ có thể cập nhật thông tin khi chuyến xe ở trạng thái SCHEDULED", HttpStatus.BAD_REQUEST),

    // Fare Errors
    FARE_NOT_FOUND("FARE_NOT_FOUND", "Bảng giá không tồn tại", HttpStatus.NOT_FOUND),
    FARE_CODE_ALREADY_EXISTS("FARE_CODE_ALREADY_EXISTS", "Mã bảng giá đã tồn tại", HttpStatus.BAD_REQUEST),
    FARE_CODE_INVALID("FARE_CODE_INVALID", "Mã bảng giá chỉ được gồm chữ in hoa, số và dấu gạch ngang", HttpStatus.BAD_REQUEST),
    FARE_ALREADY_EXISTS("FARE_ALREADY_EXISTS", "Cấu hình giá vé đã tồn tại cho tuyến đường và loại xe này.", HttpStatus.BAD_REQUEST),
    FARE_NOT_AVAILABLE("FARE_NOT_AVAILABLE", "Không tìm thấy bảng giá khả dụng", HttpStatus.BAD_REQUEST),
    INVALID_FARE_PRICE("INVALID_FARE_PRICE", "Giá vé không hợp lệ", HttpStatus.BAD_REQUEST),
    INVALID_CURRENCY("INVALID_CURRENCY", "Loại tiền tệ không hợp lệ, hệ thống chỉ hỗ trợ VND", HttpStatus.BAD_REQUEST),
    
    // Booking Errors
    BOOKING_NOT_FOUND("BOOKING_NOT_FOUND", "Booking không tồn tại", HttpStatus.NOT_FOUND),
    BOOKING_CODE_ALREADY_EXISTS("BOOKING_CODE_ALREADY_EXISTS", "Mã booking đã tồn tại", HttpStatus.BAD_REQUEST),
    BOOKING_SEAT_REQUIRED("BOOKING_SEAT_REQUIRED", "Yêu cầu chọn ít nhất một ghế", HttpStatus.BAD_REQUEST),
    BOOKING_TRIP_NOT_AVAILABLE("BOOKING_TRIP_NOT_AVAILABLE", "Chuyến xe không cho phép đặt vé lúc này", HttpStatus.BAD_REQUEST),
    SEAT_NOT_AVAILABLE("SEAT_NOT_AVAILABLE", "Ghế đã có người đặt hoặc đang được giữ", HttpStatus.BAD_REQUEST),
    SEAT_NOT_BELONG_TO_TRIP("SEAT_NOT_BELONG_TO_TRIP", "Ghế không thuộc về chuyến xe này", HttpStatus.BAD_REQUEST),
    BOOKING_CANNOT_BE_CANCELLED("BOOKING_CANNOT_BE_CANCELLED", "Không thể hủy booking ở trạng thái hiện tại", HttpStatus.BAD_REQUEST),
    BOOKING_CANNOT_BE_EXPIRED("BOOKING_CANNOT_BE_EXPIRED", "Không thể hết hạn booking ở trạng thái hiện tại", HttpStatus.BAD_REQUEST),
    BOOKING_CANNOT_BE_PAID("BOOKING_CANNOT_BE_PAID", "Không thể thanh toán booking ở trạng thái hiện tại", HttpStatus.BAD_REQUEST),
    INVALID_BOOKING_STATUS("INVALID_BOOKING_STATUS", "Trạng thái booking không hợp lệ", HttpStatus.BAD_REQUEST),
    INVALID_BOOKING_TYPE("INVALID_BOOKING_TYPE", "Loại booking không hợp lệ", HttpStatus.BAD_REQUEST),
    DUPLICATE_BOOKING_SEAT("DUPLICATE_BOOKING_SEAT", "Danh sách ghế bị trùng lặp", HttpStatus.BAD_REQUEST),
    INVALID_CUSTOMER_PHONE("INVALID_CUSTOMER_PHONE", "Số điện thoại không hợp lệ", HttpStatus.BAD_REQUEST),
    CUSTOMER_BOOKING_ACCESS_DENIED("CUSTOMER_BOOKING_ACCESS_DENIED", "Không có quyền truy cập booking này", HttpStatus.FORBIDDEN),
    
    // Payment Errors
    PAYMENT_NOT_FOUND("PAYMENT_NOT_FOUND", "Không tìm thấy giao dịch thanh toán", HttpStatus.NOT_FOUND),
    PAYMENT_ALREADY_SUCCESS("PAYMENT_ALREADY_SUCCESS", "Booking đã được thanh toán thành công", HttpStatus.BAD_REQUEST),
    PAYMENT_AMOUNT_MISMATCH("PAYMENT_AMOUNT_MISMATCH", "Số tiền thanh toán không khớp với tổng tiền booking", HttpStatus.BAD_REQUEST),
    BOOKING_NOT_PAYABLE("BOOKING_NOT_PAYABLE", "Trạng thái booking không cho phép thanh toán", HttpStatus.BAD_REQUEST),
    INVALID_PAYMENT_METHOD("INVALID_PAYMENT_METHOD", "Phương thức thanh toán không hợp lệ", HttpStatus.BAD_REQUEST),
    INVALID_PAYMENT_STATUS("INVALID_PAYMENT_STATUS", "Trạng thái thanh toán không hợp lệ", HttpStatus.BAD_REQUEST),
    PAYMENT_CODE_ALREADY_EXISTS("PAYMENT_CODE_ALREADY_EXISTS", "Mã giao dịch thanh toán đã tồn tại", HttpStatus.BAD_REQUEST),
    VNPAY_HASH_INVALID("VNPAY_HASH_INVALID", "Chữ ký bảo mật VNPay không hợp lệ", HttpStatus.BAD_REQUEST),
    
    // Ticket Errors
    TICKET_NOT_FOUND("TICKET_NOT_FOUND", "Không tìm thấy vé xe", HttpStatus.NOT_FOUND),
    TICKET_CODE_ALREADY_EXISTS("TICKET_CODE_ALREADY_EXISTS", "Mã vé xe đã tồn tại", HttpStatus.BAD_REQUEST),
    TICKET_ALREADY_EXISTS("TICKET_ALREADY_EXISTS", "Vé xe cho ghế ngồi này đã tồn tại", HttpStatus.BAD_REQUEST),
    TICKET_QR_ALREADY_EXISTS("TICKET_QR_ALREADY_EXISTS", "Mã QR của vé xe đã tồn tại", HttpStatus.BAD_REQUEST),
    TICKET_GENERATION_NOT_ALLOWED("TICKET_GENERATION_NOT_ALLOWED", "Không thể xuất vé cho Booking chưa thanh toán hoặc đã hủy/hết hạn", HttpStatus.BAD_REQUEST),
    TICKET_CANNOT_CHECK_IN("TICKET_CANNOT_CHECK_IN", "Vé xe đã được soát hoặc đã bị hủy trước đó", HttpStatus.BAD_REQUEST),
    TICKET_ALREADY_CHECKED_IN("TICKET_ALREADY_CHECKED_IN", "Vé xe đã được soát trước đó", HttpStatus.BAD_REQUEST),
    TICKET_CANNOT_CANCEL("TICKET_CANNOT_CANCEL", "Chỉ có thể hủy vé ở trạng thái mới phát hành (ISSUED)", HttpStatus.BAD_REQUEST),
    TICKET_CHECK_IN_NOT_ALLOWED_BY_TRIP_STATUS("TICKET_CHECK_IN_NOT_ALLOWED_BY_TRIP_STATUS", "Chuyến xe hiện chưa cho phép check-in.", HttpStatus.BAD_REQUEST),
    TICKET_CHECK_IN_TOO_EARLY("TICKET_CHECK_IN_TOO_EARLY", "Chỉ cho phép check-in tối đa 120 phút trước khi khởi hành", HttpStatus.BAD_REQUEST),
    
    // Check-in Errors
    INVALID_QR_PAYLOAD("INVALID_QR_PAYLOAD", "Mã QR không hợp lệ", HttpStatus.BAD_REQUEST),
    CHECK_IN_TICKET_NOT_FOUND("CHECK_IN_TICKET_NOT_FOUND", "Không tìm thấy vé từ mã QR", HttpStatus.NOT_FOUND),
    CHECK_IN_NOT_ALLOWED("CHECK_IN_NOT_ALLOWED", "Vé không đủ điều kiện check-in", HttpStatus.BAD_REQUEST),
    CHECK_IN_ALREADY_DONE("CHECK_IN_ALREADY_DONE", "Vé đã được check-in trước đó", HttpStatus.BAD_REQUEST),
    CHECK_IN_TICKET_CANCELLED("CHECK_IN_TICKET_CANCELLED", "Vé đã bị hủy", HttpStatus.BAD_REQUEST),
    CHECK_IN_TRIP_NOT_ALLOWED("CHECK_IN_TRIP_NOT_ALLOWED", "Chuyến xe hiện chưa cho phép check-in", HttpStatus.BAD_REQUEST),
    
    // Driver Portal Errors
    DRIVER_PROFILE_NOT_FOUND("DRIVER_PROFILE_NOT_FOUND", "Không tìm thấy hồ sơ tài xế tương ứng với tài khoản đăng nhập", HttpStatus.NOT_FOUND),
    DRIVER_TRIP_ACCESS_DENIED("DRIVER_TRIP_ACCESS_DENIED", "Tài xế không có quyền truy cập chuyến xe này", HttpStatus.FORBIDDEN),
    DRIVER_TRIP_NOT_FOUND("DRIVER_TRIP_NOT_FOUND", "Không tìm thấy chuyến xe", HttpStatus.NOT_FOUND),

    // User Management Errors
    USER_NOT_FOUND("USER_NOT_FOUND", "Không tìm thấy người dùng", HttpStatus.NOT_FOUND),
    USER_EMAIL_ALREADY_EXISTS("USER_EMAIL_ALREADY_EXISTS", "Email đã tồn tại", HttpStatus.BAD_REQUEST),
    DRIVER_ALREADY_LINKED("DRIVER_ALREADY_LINKED", "Hồ sơ tài xế đã được liên kết với tài khoản khác", HttpStatus.BAD_REQUEST),
    DRIVER_PROFILE_REQUIRED("DRIVER_PROFILE_REQUIRED", "Tài khoản DRIVER bắt buộc phải liên kết với hồ sơ tài xế", HttpStatus.BAD_REQUEST),
    INVALID_ROLE_TRANSITION("INVALID_ROLE_TRANSITION", "Không thể chuyển đổi vai trò theo luồng hiện tại", HttpStatus.BAD_REQUEST),
    USER_ACCOUNT_DISABLED("USER_ACCOUNT_DISABLED", "Tài khoản đã bị khóa", HttpStatus.FORBIDDEN),
    
    // Staff Profile Errors
    STAFF_PROFILE_NOT_FOUND("STAFF_PROFILE_NOT_FOUND", "Không tìm thấy hồ sơ nhân viên", HttpStatus.NOT_FOUND),
    STAFF_CODE_ALREADY_EXISTS("STAFF_CODE_ALREADY_EXISTS", "Mã nhân viên đã tồn tại", HttpStatus.BAD_REQUEST),
    STAFF_PHONE_ALREADY_EXISTS("STAFF_PHONE_ALREADY_EXISTS", "Số điện thoại nhân viên đã tồn tại", HttpStatus.BAD_REQUEST),
    STAFF_USER_ALREADY_LINKED("STAFF_USER_ALREADY_LINKED", "Tài khoản này đã được liên kết với hồ sơ nhân viên khác", HttpStatus.BAD_REQUEST),
    STAFF_USER_INVALID_ROLE("STAFF_USER_INVALID_ROLE", "Tài khoản liên kết phải có vai trò STAFF", HttpStatus.BAD_REQUEST),
    STAFF_USER_NOT_FOUND("STAFF_USER_NOT_FOUND", "Không tìm thấy tài khoản người dùng để liên kết", HttpStatus.NOT_FOUND),
    STAFF_EMAIL_MISMATCH("STAFF_EMAIL_MISMATCH", "Email hồ sơ nhân viên không khớp với email tài khoản liên kết", HttpStatus.BAD_REQUEST),
    
    // Report & Statistics Errors
    INVALID_REPORT_DATE_RANGE("INVALID_REPORT_DATE_RANGE", "Ngày bắt đầu không được lớn hơn ngày kết thúc", HttpStatus.BAD_REQUEST),
    INVALID_REPORT_GROUP_BY("INVALID_REPORT_GROUP_BY", "Kiểu nhóm báo cáo không hợp lệ", HttpStatus.BAD_REQUEST),

    // My Profile & Change Password Errors
    MY_PROFILE_NOT_FOUND("MY_PROFILE_NOT_FOUND", "Không tìm thấy thông tin tài khoản hiện tại", HttpStatus.NOT_FOUND),
    CURRENT_PASSWORD_INVALID("CURRENT_PASSWORD_INVALID", "Mật khẩu hiện tại không đúng", HttpStatus.BAD_REQUEST),
    NEW_PASSWORD_CONFIRM_MISMATCH("NEW_PASSWORD_CONFIRM_MISMATCH", "Mật khẩu xác nhận không khớp", HttpStatus.BAD_REQUEST),
    NEW_PASSWORD_SAME_AS_OLD("NEW_PASSWORD_SAME_AS_OLD", "Mật khẩu mới không được trùng mật khẩu hiện tại", HttpStatus.BAD_REQUEST),
    INVALID_PROFILE_UPDATE("INVALID_PROFILE_UPDATE", "Thông tin cập nhật hồ sơ không hợp lệ", HttpStatus.BAD_REQUEST);

    private final String code;
    private final String message;
    private final HttpStatus httpStatus;

    ErrorCode(String code, String message, HttpStatus httpStatus) {
        this.code = code;
        this.message = message;
        this.httpStatus = httpStatus;
    }

    public String getCode() {
        return code;
    }

    public String getMessage() {
        return message;
    }

    public HttpStatus getHttpStatus() {
        return httpStatus;
    }
}
