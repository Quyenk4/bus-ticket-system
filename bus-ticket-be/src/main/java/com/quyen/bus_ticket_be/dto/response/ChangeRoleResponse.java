package com.quyen.bus_ticket_be.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.util.UUID;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ChangeRoleResponse {
    private UUID userId;
    private String oldRole;
    private String newRole;
    private String message;
}
