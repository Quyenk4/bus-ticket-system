package com.quyen.bus_ticket_be.dto.response;

import com.quyen.bus_ticket_be.entity.BusType;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.UUID;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class FareResponse {

    private UUID id;
    private String code;
    
    // Route Info
    private UUID routeId;
    private String routeCode;
    private String routeName;
    private String departureStationName;
    private String arrivalStationName;
    
    private BusType busType;
    private String busTypeLabel;
    

    private BigDecimal price;
    private String currency;
    
    private boolean active;
    private LocalDateTime deletedAt;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
