package com.quyen.bus_ticket_be.dto.request;

import jakarta.validation.constraints.NotBlank;
import lombok.*;
import java.util.UUID;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ChangeRoleRequest {
    @NotBlank(message = "Vai trò mới không được để trống")
    private String newRole;

    private UUID driverId;
}
