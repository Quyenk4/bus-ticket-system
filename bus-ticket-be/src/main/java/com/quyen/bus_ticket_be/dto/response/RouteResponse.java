package com.quyen.bus_ticket_be.dto.response;

import lombok.Builder;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.UUID;

@Data
@Builder
public class RouteResponse {
    private UUID id;
    private String code;
    private String name;
    private UUID departureStationId;
    private String departureStationCode;
    private String departureStationName;
    private String departureStationProvince;
    private String departureStationAddress;
    private BigDecimal departureStationLatitude;
    private BigDecimal departureStationLongitude;
    private UUID arrivalStationId;
    private String arrivalStationCode;
    private String arrivalStationName;
    private String arrivalStationProvince;
    private String arrivalStationAddress;
    private BigDecimal arrivalStationLatitude;
    private BigDecimal arrivalStationLongitude;
    private BigDecimal distanceKm;
    private Integer estimatedDurationMinutes;
    private Boolean active;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
