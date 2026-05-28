package com.quyen.bus_ticket_be.dto.response;

import com.fasterxml.jackson.annotation.JsonFormat;
import com.quyen.bus_ticket_be.entity.BookingStatus;
import lombok.*;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CustomerBookingResponse {
    private UUID id;
    private String code;
    private UUID tripId;
    private String tripCode;
    private String routeName;
    private String departureStationName;
    private String arrivalStationName;
    private String busName;

    @JsonFormat(pattern = "yyyy-MM-dd HH:mm:ss")
    private LocalDateTime departureTime;

    @JsonFormat(pattern = "yyyy-MM-dd HH:mm:ss")
    private LocalDateTime estimatedArrivalTime;

    private String customerName;
    private String customerPhone;
    private String customerEmail;
    private BookingStatus status;
    private BigDecimal totalAmount;

    @JsonFormat(pattern = "yyyy-MM-dd HH:mm:ss")
    private LocalDateTime expiresAt;

    private List<CustomerBookingSeatResponse> seats;
}
