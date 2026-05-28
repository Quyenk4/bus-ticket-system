package com.quyen.bus_ticket_be.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import lombok.Data;

@Data
public class UpdateMyProfileRequest {
    @NotBlank(message = "Họ và tên không được để trống")
    @Size(max = 100, message = "Họ và tên không vượt quá 100 ký tự")
    private String fullName;

    @Pattern(regexp = "^(0|\\+84)[0-9]{9,10}$", message = "Số điện thoại không hợp lệ (9-10 chữ số, bắt đầu bằng 0 hoặc +84)")
    private String phone;

    private String address; // optional
    
    // Explicitly declaring read-only/ignored fields to safely prevent parameter pollution/escalation
    private String email;
    private java.util.Set<String> roles;
    private Boolean active;
}
