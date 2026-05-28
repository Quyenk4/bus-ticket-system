package com.quyen.bus_ticket_be.dto.response;

import com.quyen.bus_ticket_be.entity.SeatType;
import lombok.Builder;
import lombok.Data;

import java.time.LocalDateTime;
import java.util.UUID;

@Data
@Builder
public class BusSeatResponse {
    private UUID id;
    private UUID busId;
    private String seatNumber;
    private Integer floorNo;
    private Integer rowIndex;
    private Integer columnIndex;
    private SeatType seatType;
    private String seatTypeLabel;
    private Boolean active;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
