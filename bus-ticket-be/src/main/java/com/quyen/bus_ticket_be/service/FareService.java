package com.quyen.bus_ticket_be.service;

import com.quyen.bus_ticket_be.dto.request.FareRequest;
import com.quyen.bus_ticket_be.dto.response.FareResponse;
import com.quyen.bus_ticket_be.entity.BusType;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.UUID;

public interface FareService {
    Page<FareResponse> getFares(String keyword, UUID routeId, BusType busType, Boolean active, Pageable pageable);
    
    FareResponse getFareById(UUID id);
    
    FareResponse createFare(FareRequest request);
    
    FareResponse updateFare(UUID id, FareRequest request);
    
    FareResponse updateFareStatus(UUID id, boolean active);
    
    FareResponse suggestFare(UUID routeId, BusType busType);
}
