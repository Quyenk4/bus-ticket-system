package com.quyen.bus_ticket_be.dto.response;

import lombok.*;
import java.util.UUID;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class AvailableDriverResponse {
    private UUID driverId;
    private String driverCode;
    private String driverName;
    private String phoneNumber;
    private String licenseNumber;
}
