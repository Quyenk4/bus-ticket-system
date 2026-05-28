package com.quyen.bus_ticket_be.dto.response;

import com.quyen.bus_ticket_be.entity.SeatType;
import com.quyen.bus_ticket_be.entity.TripSeatStatus;
import lombok.*;

import java.util.UUID;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CustomerTripSeatResponse {
    private UUID id;
    private String seatNumber;
    private Integer floorNo;
    private Integer rowIndex;
    private Integer columnIndex;
    private SeatType seatType;
    private TripSeatStatus status;
    private Long price;
    private boolean available;
    private String driverName;
    private String licensePlate;
}
