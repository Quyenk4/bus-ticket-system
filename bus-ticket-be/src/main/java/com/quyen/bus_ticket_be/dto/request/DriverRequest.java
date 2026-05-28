package com.quyen.bus_ticket_be.dto.request;

import com.quyen.bus_ticket_be.entity.LicenseClass;
import jakarta.validation.constraints.*;
import lombok.Data;

import java.time.LocalDate;

@Data
public class DriverRequest {

    @NotBlank(message = "Mã tài xế không được để trống")
    @Pattern(regexp = "^[A-Z0-9-]+$", message = "Mã tài xế chỉ gồm chữ in hoa, số và dấu gạch ngang")
    @Size(max = 50, message = "Mã tài xế không được vượt quá 50 ký tự")
    private String code;

    @NotBlank(message = "Họ tên không được để trống")
    @Size(max = 255, message = "Họ tên không được vượt quá 255 ký tự")
    private String fullName;

    @NotBlank(message = "Số điện thoại không được để trống")
    @Pattern(regexp = "^(0|\\+84)[0-9]{9,10}$", message = "Số điện thoại không hợp lệ")
    private String phone;

    @Email(message = "Email không hợp lệ")
    @Size(max = 100, message = "Email không được vượt quá 100 ký tự")
    private String email;

    private LocalDate dateOfBirth;

    @Size(max = 20, message = "Giới tính không được vượt quá 20 ký tự")
    private String gender;

    @Size(max = 500, message = "Địa chỉ không được vượt quá 500 ký tự")
    private String address;

    @NotBlank(message = "CCCD/CMND không được để trống")
    @Size(max = 50, message = "CCCD/CMND không được vượt quá 50 ký tự")
    private String nationalId;

    @NotBlank(message = "Số giấy phép lái xe không được để trống")
    @Size(max = 50, message = "Số giấy phép lái xe không được vượt quá 50 ký tự")
    private String licenseNumber;

    @NotNull(message = "Hạng giấy phép lái xe không được để trống")
    private LicenseClass licenseClass;

    @NotNull(message = "Ngày hết hạn giấy phép lái xe không được để trống")
    @Future(message = "Ngày hết hạn giấy phép lái xe phải trong tương lai")
    private LocalDate licenseExpiryDate;

    @NotNull(message = "Số năm kinh nghiệm không được để trống")
    @Min(value = 0, message = "Số năm kinh nghiệm không được nhỏ hơn 0")
    private Integer yearsOfExperience;
}
