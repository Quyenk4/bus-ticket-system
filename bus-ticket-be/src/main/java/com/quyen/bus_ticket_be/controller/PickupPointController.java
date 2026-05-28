package com.quyen.bus_ticket_be.controller;

import com.quyen.bus_ticket_be.dto.ApiResponse;
import com.quyen.bus_ticket_be.dto.request.PointRequest;
import com.quyen.bus_ticket_be.dto.response.PointResponse;
import com.quyen.bus_ticket_be.service.PickupPointService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1")
@RequiredArgsConstructor
public class PickupPointController {

    private final PickupPointService pickupPointService;

    @GetMapping("/stations/{stationId}/pickup-points")
    @PreAuthorize("hasAnyAuthority('ADMIN', 'STAFF')")
    public ApiResponse<List<PointResponse>> getPickupPointsByStation(@PathVariable UUID stationId) {
        List<PointResponse> points = pickupPointService.getPickupPointsByStation(stationId);
        return ApiResponse.success(points, "Pickup points fetched successfully");
    }

    @GetMapping("/pickup-points/{id}")
    @PreAuthorize("hasAnyAuthority('ADMIN', 'STAFF')")
    public ApiResponse<PointResponse> getPickupPointById(@PathVariable UUID id) {
        PointResponse point = pickupPointService.getPickupPointById(id);
        return ApiResponse.success(point, "Pickup point fetched successfully");
    }

    @PostMapping("/stations/{stationId}/pickup-points")
    @ResponseStatus(HttpStatus.CREATED)
    @PreAuthorize("hasAuthority('ADMIN')")
    public ApiResponse<PointResponse> createPickupPoint(
            @PathVariable UUID stationId,
            @Valid @RequestBody PointRequest request) {
        PointResponse point = pickupPointService.createPickupPoint(stationId, request);
        return ApiResponse.success(point, "Pickup point created successfully");
    }

    @PutMapping("/pickup-points/{id}")
    @PreAuthorize("hasAuthority('ADMIN')")
    public ApiResponse<PointResponse> updatePickupPoint(@PathVariable UUID id, @Valid @RequestBody PointRequest request) {
        PointResponse point = pickupPointService.updatePickupPoint(id, request);
        return ApiResponse.success(point, "Pickup point updated successfully");
    }

    @PatchMapping("/pickup-points/{id}/status")
    @PreAuthorize("hasAuthority('ADMIN')")
    public ApiResponse<Void> changePickupPointStatus(@PathVariable UUID id, @RequestParam boolean active) {
        pickupPointService.changeStatus(id, active);
        return ApiResponse.success(null, "Pickup point status updated successfully");
    }
}
