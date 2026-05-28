package com.quyen.bus_ticket_be.dto.response;

import com.quyen.bus_ticket_be.entity.SeatType;
import com.quyen.bus_ticket_be.entity.TripSeatStatus;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.UUID;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class TripSeatResponse {
    private UUID id;
    private UUID busSeatId;
    private String seatNumber;
    private Integer floorNo;
    private Integer rowIndex;
    private Integer columnIndex;
    
    private SeatType seatType;
    private String seatTypeLabel;
    
    private TripSeatStatus status;
    private String statusLabel;
    
    private Long price;
}
