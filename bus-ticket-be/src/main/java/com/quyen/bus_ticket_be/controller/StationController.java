package com.quyen.bus_ticket_be.controller;

import com.quyen.bus_ticket_be.dto.ApiResponse;
import com.quyen.bus_ticket_be.dto.request.StationRequest;
import com.quyen.bus_ticket_be.dto.response.StationResponse;
import com.quyen.bus_ticket_be.service.StationService;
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
@RequestMapping("/api/v1/stations")
@RequiredArgsConstructor
public class StationController {

    private final StationService stationService;

    @GetMapping
    @PreAuthorize("hasAnyAuthority('ADMIN', 'STAFF')")
    public ApiResponse<Page<StationResponse>> getStations(
            @RequestParam(required = false) String search,
            @RequestParam(required = false) Boolean active,
            @PageableDefault(size = 20) Pageable pageable) {
        Page<StationResponse> stations = stationService.getStations(search, active, pageable);
        return ApiResponse.success(stations, "Stations fetched successfully");
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAnyAuthority('ADMIN', 'STAFF')")
    public ApiResponse<StationResponse> getStationById(@PathVariable UUID id) {
        StationResponse station = stationService.getStationById(id);
        return ApiResponse.success(station, "Station fetched successfully");
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    @PreAuthorize("hasAuthority('ADMIN')")
    public ApiResponse<StationResponse> createStation(@Valid @RequestBody StationRequest request) {
        StationResponse station = stationService.createStation(request);
        return ApiResponse.success(station, "Station created successfully");
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAuthority('ADMIN')")
    public ApiResponse<StationResponse> updateStation(@PathVariable UUID id, @Valid @RequestBody StationRequest request) {
        StationResponse station = stationService.updateStation(id, request);
        return ApiResponse.success(station, "Station updated successfully");
    }

    @PatchMapping("/{id}/status")
    @PreAuthorize("hasAuthority('ADMIN')")
    public ApiResponse<Void> changeStationStatus(@PathVariable UUID id, @RequestParam boolean active) {
        stationService.changeStatus(id, active);
        return ApiResponse.success(null, "Station status updated successfully");
    }

    @GetMapping("/{id}/map")
    @PreAuthorize("hasAnyAuthority('ADMIN', 'STAFF')")
    public ApiResponse<StationResponse> getStationMap(@PathVariable UUID id) {
        StationResponse station = stationService.getStationById(id);
        return ApiResponse.success(station, "Station map coordinates retrieved successfully");
    }
}
