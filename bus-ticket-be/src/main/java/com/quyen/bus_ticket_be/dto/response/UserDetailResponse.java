package com.quyen.bus_ticket_be.dto.response;

import lombok.*;
import java.time.Instant;
import java.util.UUID;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class UserDetailResponse {
    private UUID userId;
    private String fullName;
    private String email;
    private String phoneNumber;
    private String role;
    private boolean active;
    private long bookingCount;
    private LinkedDriverInfo linkedDriverInfo;
    private Instant createdAt;
    private Instant updatedAt;
}
