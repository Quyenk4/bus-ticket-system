package com.quyen.bus_ticket_be.service;

import com.quyen.bus_ticket_be.dto.request.StationRequest;
import com.quyen.bus_ticket_be.dto.response.StationResponse;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.UUID;

public interface StationService {
    Page<StationResponse> getStations(String search, Boolean active, Pageable pageable);
    StationResponse getStationById(UUID id);
    StationResponse createStation(StationRequest request);
    StationResponse updateStation(UUID id, StationRequest request);
    void changeStatus(UUID id, boolean active);
}
