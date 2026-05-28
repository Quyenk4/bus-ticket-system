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
public class TicketResponse {
    private UUID id;
    private String code;
    private String qrCode;
    private UUID bookingId;
    private String bookingCode;
    private UUID bookingSeatId;
    private UUID tripSeatId;
    private UUID tripId;
    private String tripCode;
    private String routeName;
    private String busName;
    private String licensePlate;
    private String driverName;
    private LocalDateTime departureTime;
    private LocalDateTime estimatedArrivalTime;
    private String passengerName;
    private String passengerPhone;
    private String seatNumber;
    private BigDecimal price;
    private TicketStatus status;
    private String statusLabel;
    private LocalDateTime issuedAt;
    private LocalDateTime checkedInAt;
    private LocalDateTime cancelledAt;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
