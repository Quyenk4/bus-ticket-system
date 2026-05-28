package com.quyen.bus_ticket_be.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.Instant;
import java.util.Set;
import java.util.UUID;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class MyProfileResponse {
    private UUID userId;
    private String email;
    private String fullName;
    private String phone;
    private Set<String> roles;
    private boolean active;
    private Instant createdAt;
    private Instant updatedAt;
    private String profileType; // ADMIN, STAFF, DRIVER, CUSTOMER
    private StaffProfileSummary staffProfile;
    private DriverProfileSummary driverProfile;
}
