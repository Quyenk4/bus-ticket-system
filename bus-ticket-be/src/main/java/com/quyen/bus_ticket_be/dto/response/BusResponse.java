package com.quyen.bus_ticket_be.dto.response;

import com.quyen.bus_ticket_be.entity.BusType;
import lombok.Builder;
import lombok.Data;

import java.time.LocalDateTime;
import java.util.UUID;

@Data
@Builder
public class BusResponse {
    private UUID id;
    private String code;
    private String name;
    private String licensePlate;
    private BusType busType;
    private String busTypeLabel;
    private Integer seatCount;
    private Boolean active;
    private UUID currentStationId;
    private String currentStationName;
    private LocalDateTime availableFrom;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
