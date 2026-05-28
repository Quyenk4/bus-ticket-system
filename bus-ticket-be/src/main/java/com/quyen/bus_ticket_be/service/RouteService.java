package com.quyen.bus_ticket_be.service;

import com.quyen.bus_ticket_be.dto.request.RouteRequest;
import com.quyen.bus_ticket_be.dto.response.RouteResponse;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.UUID;

public interface RouteService {
    Page<RouteResponse> getRoutes(String keyword, UUID departureStationId, UUID arrivalStationId, Boolean active, Pageable pageable);
    RouteResponse getRouteById(UUID id);
    RouteResponse createRoute(RouteRequest request);
    RouteResponse updateRoute(UUID id, RouteRequest request);
    void changeStatus(UUID id, boolean active);
}
