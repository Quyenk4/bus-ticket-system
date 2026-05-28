package com.quyen.bus_ticket_be.dto.response;

import lombok.Builder;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.UUID;

@Data
@Builder
public class StationResponse {
    private UUID id;
    private String code;
    private String name;
    private String address;
    private String province;
    private BigDecimal latitude;
    private BigDecimal longitude;
    private String mapUrl;
    private Boolean active;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
