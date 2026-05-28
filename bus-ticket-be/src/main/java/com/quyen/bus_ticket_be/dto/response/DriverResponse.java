package com.quyen.bus_ticket_be.dto.response;

import com.quyen.bus_ticket_be.entity.LicenseClass;
import lombok.Builder;
import lombok.Data;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.UUID;

@Data
@Builder
public class DriverResponse {
    private UUID id;
    private String code;
    private String fullName;
    private String phone;
    private String email;
    private LocalDate dateOfBirth;
    private String gender;
    private String address;
    private String nationalId;
    private String licenseNumber;
    private LicenseClass licenseClass;
    private String licenseClassLabel;
    private LocalDate licenseExpiryDate;
    private Integer yearsOfExperience;
    private Boolean active;
    private String activeLabel;
    private Boolean available;
    private String availableLabel;
    private UUID currentStationId;
    private String currentStationName;
    private LocalDateTime availableFrom;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
