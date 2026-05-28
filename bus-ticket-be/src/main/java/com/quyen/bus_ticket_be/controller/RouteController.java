package com.quyen.bus_ticket_be.controller;

import com.quyen.bus_ticket_be.dto.ApiResponse;
import com.quyen.bus_ticket_be.dto.request.RouteRequest;
import com.quyen.bus_ticket_be.dto.response.RouteResponse;
import com.quyen.bus_ticket_be.service.RouteService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.HttpStatus;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping("/api/v1/routes")
@RequiredArgsConstructor
public class RouteController {

    private final RouteService routeService;

    @GetMapping
    @PreAuthorize("hasAnyAuthority('ADMIN', 'STAFF')")
    public ApiResponse<Page<RouteResponse>> getRoutes(
            @RequestParam(required = false) String keyword,
            @RequestParam(required = false) UUID departureStationId,
            @RequestParam(required = false) UUID arrivalStationId,
            @RequestParam(required = false) Boolean active,
            @PageableDefault(size = 20) Pageable pageable) {
        Page<RouteResponse> routes = routeService.getRoutes(keyword, departureStationId, arrivalStationId, active, pageable);
        return ApiResponse.success(routes, "Routes fetched successfully");
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAnyAuthority('ADMIN', 'STAFF')")
    public ApiResponse<RouteResponse> getRouteById(@PathVariable UUID id) {
        RouteResponse route = routeService.getRouteById(id);
        return ApiResponse.success(route, "Route fetched successfully");
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    @PreAuthorize("hasAuthority('ADMIN')")
    public ApiResponse<RouteResponse> createRoute(@Valid @RequestBody RouteRequest request) {
        RouteResponse route = routeService.createRoute(request);
        return ApiResponse.success(route, "Route created successfully");
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAuthority('ADMIN')")
    public ApiResponse<RouteResponse> updateRoute(@PathVariable UUID id, @Valid @RequestBody RouteRequest request) {
        RouteResponse route = routeService.updateRoute(id, request);
        return ApiResponse.success(route, "Route updated successfully");
    }

    @PatchMapping("/{id}/status")
    @PreAuthorize("hasAuthority('ADMIN')")
    public ApiResponse<Void> changeRouteStatus(@PathVariable UUID id, @RequestParam boolean active) {
        routeService.changeStatus(id, active);
        return ApiResponse.success(null, "Route status updated successfully");
    }
}
