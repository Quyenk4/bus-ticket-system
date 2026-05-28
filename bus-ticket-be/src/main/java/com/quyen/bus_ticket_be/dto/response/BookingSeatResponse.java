package com.quyen.bus_ticket_be.dto.response;

import lombok.*;

import java.math.BigDecimal;
import java.util.UUID;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class BookingSeatResponse {
    private UUID id;
    private UUID tripSeatId;
    private String seatNumber;
    private BigDecimal price;
}
