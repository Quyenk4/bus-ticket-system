package com.quyen.bus_ticket_be.dto.response;

import com.quyen.bus_ticket_be.entity.TripStatus;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.UUID;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class TripSearchResponse {
    private UUID tripId;
    private String tripCode;
    
    // Route Info
    private String routeName;
    private String departureStationName;
    private String arrivalStationName;
    
    // Time & Duration
    private LocalDateTime departureTime;
    private LocalDateTime estimatedArrivalTime;
    private Integer durationMinutes;
    
    // Pricing & Capacity
    private Long ticketPrice;
    private int totalSeats;
    private int availableSeats;
    
    // Bus Info
    private String busType;
    private String busName;
    
    // Status
    private TripStatus status;
    private boolean allowBooking;
}
