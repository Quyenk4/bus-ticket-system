package com.quyen.bus_ticket_be.dto.response;

import com.quyen.bus_ticket_be.entity.StaffPosition;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.UUID;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class StaffProfileResponse {
    private UUID id;
    private UUID userId;
    private String userEmail;
    private String staffCode;
    private String fullName;
    private String phone;
    private String email;
    private StaffPosition position;
    private String positionLabel;
    private boolean active;
    private String statusLabel;
    private LocalDateTime deletedAt;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
