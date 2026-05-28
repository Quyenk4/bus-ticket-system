package com.quyen.bus_ticket_be.dto.response;

import com.fasterxml.jackson.annotation.JsonFormat;
import com.quyen.bus_ticket_be.entity.BookingStatus;
import com.quyen.bus_ticket_be.entity.BookingType;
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
public class BookingResponse {
    private UUID id;
    private String code;
    private UUID tripId;
    private String tripCode;
    private String routeName;
    private String busName;
    private String licensePlate;
    private String busLicensePlate;
    private String driverName;
    private Integer totalSeats;

    @JsonFormat(pattern = "yyyy-MM-dd HH:mm:ss")
    private LocalDateTime departureTime;

    @JsonFormat(pattern = "yyyy-MM-dd HH:mm:ss")
    private LocalDateTime estimatedArrivalTime;

    private String customerName;
    private String customerPhone;
    private String customerEmail;
    
    private BookingType bookingType;
    private String bookingTypeLabel;

    private BookingStatus status;
    private String statusLabel;

    private BigDecimal totalAmount;
    private String note;

    @JsonFormat(pattern = "yyyy-MM-dd HH:mm:ss")
    private LocalDateTime expiresAt;

    @JsonFormat(pattern = "yyyy-MM-dd HH:mm:ss")
    private LocalDateTime createdAt;

    @JsonFormat(pattern = "yyyy-MM-dd HH:mm:ss")
    private LocalDateTime updatedAt;

    private List<BookingSeatResponse> seats;
}
