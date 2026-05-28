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
public class TripResponse {
    private UUID id;
    private String code;
    
    // Route Info
    private UUID routeId;
    private String routeCode;
    private String routeName;
    
    // Bus Info
    private UUID busId;
    private String busCode;
    private String busName;
    private String licensePlate;
    private String busType;
    private String busTypeLabel;
    private Integer seatCount;
    
    // Driver Info
    private UUID driverId;
    private String driverCode;
    private String driverName;
    private String driverPhone;
    
    private LocalDateTime departureTime;
    private LocalDateTime estimatedArrivalTime;
    private Long ticketPrice;
    
    private TripStatus status;
    private String statusLabel;
    
    private boolean active;
    private LocalDateTime deletedAt;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    
    // Stats
    private int totalSeats;
    private int availableSeats;
    private int holdingSeats;
    private int bookedSeats;
    private int blockedSeats;
}
