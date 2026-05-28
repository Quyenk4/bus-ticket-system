package com.quyen.bus_ticket_be.service;

import com.quyen.bus_ticket_be.dto.request.TripRequest;
import com.quyen.bus_ticket_be.dto.response.TripResponse;
import com.quyen.bus_ticket_be.dto.response.TripSeatResponse;
import com.quyen.bus_ticket_be.entity.TripStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

public interface TripService {
    Page<TripResponse> getTrips(String keyword, UUID routeId, UUID busId, UUID driverId, 
                                TripStatus status, Boolean active, 
                                LocalDateTime dateFrom, LocalDateTime dateTo, 
                                UUID departureStationId, UUID arrivalStationId, Pageable pageable);
                                
    TripResponse getTripById(UUID id);
    
    TripResponse createTrip(TripRequest request);
    
    TripResponse updateTrip(UUID id, TripRequest request);
    
    TripResponse updateTripStatus(UUID id, TripStatus status);
    
    void changeActive(UUID id, boolean active);
    
    List<TripSeatResponse> getTripSeats(UUID tripId);
}
