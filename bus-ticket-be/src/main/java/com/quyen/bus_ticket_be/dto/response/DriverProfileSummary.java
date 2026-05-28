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
public class DriverProfileSummary {
    private UUID driverId;
    private String code;
    private String fullName;
    private String phone;
    private String email;
    private String licenseNumber;
    private String licenseClass;
    private boolean active;
    private boolean available;
}
