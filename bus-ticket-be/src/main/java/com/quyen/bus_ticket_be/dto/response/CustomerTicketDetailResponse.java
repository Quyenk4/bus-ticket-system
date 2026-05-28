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
public class CustomerTicketDetailResponse {
    private UUID ticketId;
    private String ticketCode;
    private String bookingCode;
    private String passengerName;
    private String passengerPhone;
    private String passengerEmail;
    private String routeName;
    private String departureStationName;
    private String arrivalStationName;
    private LocalDateTime departureTime;
    private LocalDateTime estimatedArrivalTime;
    private String seatNumber;
    private String busType;
    private String licensePlate;
    private String driverName;
    private String pickupPointName;
    private String pickupPointAddress;
    private String dropoffPointName;
    private String dropoffPointAddress;
    private TicketStatus ticketStatus;
    private String paymentStatus;
    private BigDecimal price;
    private String qrCodeData;
    private LocalDateTime createdAt;
    private boolean cancellable;
}
