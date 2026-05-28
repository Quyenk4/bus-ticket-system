package com.quyen.bus_ticket_be.dto.request;

import jakarta.validation.constraints.NotBlank;
import lombok.*;
import java.util.UUID;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class UserUpdateRequest {
    @NotBlank(message = "Họ tên không được để trống")
    private String fullName;

    private String phone;

    @NotBlank(message = "Vai trò không được để trống")
    private String role;

    private Boolean active;

    private UUID driverId;
}
