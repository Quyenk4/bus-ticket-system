package com.quyen.bus_ticket_be.dto.response;

import com.quyen.bus_ticket_be.entity.TicketStatus;
import lombok.*;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.UUID;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CustomerTicketListResponse {
    private UUID ticketId;
    private String ticketCode;
    private String bookingCode;
    private String tripCode;
    private String routeName;
    private String departureStationName;
    private String arrivalStationName;
    private LocalDateTime departureTime;
    private String seatNumber;
    private TicketStatus ticketStatus;
    private String paymentStatus;
    private BigDecimal price;
    private boolean cancellable;
}
