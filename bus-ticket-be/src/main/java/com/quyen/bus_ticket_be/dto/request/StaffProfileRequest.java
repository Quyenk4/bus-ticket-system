package com.quyen.bus_ticket_be.dto.request;

import com.quyen.bus_ticket_be.entity.StaffPosition;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.UUID;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class StaffProfileRequest {

    private UUID userId;

    @Pattern(regexp = "^STF-[A-Z0-9-]+$", message = "Mã nhân viên chỉ được gồm chữ in hoa, số và dấu gạch ngang, bắt đầu bằng STF-")
    private String staffCode;

    @NotBlank(message = "Họ và tên nhân viên không được để trống")
    @Size(max = 100, message = "Họ và tên nhân viên không được quá 100 ký tự")
    private String fullName;

    @NotBlank(message = "Số điện thoại không được để trống")
    @Pattern(regexp = "^(0|\\+84)[0-9]{9,10}$", message = "Số điện thoại không hợp lệ (phải bắt đầu bằng 0 hoặc +84 và gồm 9-10 chữ số)")
    private String phone;

    @Email(message = "Định dạng email không hợp lệ")
    @Size(max = 100, message = "Email không được quá 100 ký tự")
    private String email;

    @NotNull(message = "Vị trí công việc không được để trống")
    private StaffPosition position;

    private Boolean active;
}
