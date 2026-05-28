package com.quyen.bus_ticket_be.controller;

import com.quyen.bus_ticket_be.dto.ApiResponse;
import com.quyen.bus_ticket_be.dto.request.PointRequest;
import com.quyen.bus_ticket_be.dto.response.PointResponse;
import com.quyen.bus_ticket_be.service.DropoffPointService;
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
public class DropoffPointController {

    private final DropoffPointService dropoffPointService;

    @GetMapping("/stations/{stationId}/dropoff-points")
    @PreAuthorize("hasAnyAuthority('ADMIN', 'STAFF')")
    public ApiResponse<List<PointResponse>> getDropoffPointsByStation(@PathVariable UUID stationId) {
        List<PointResponse> points = dropoffPointService.getDropoffPointsByStation(stationId);
        return ApiResponse.success(points, "Dropoff points fetched successfully");
    }

    @GetMapping("/dropoff-points/{id}")
    @PreAuthorize("hasAnyAuthority('ADMIN', 'STAFF')")
    public ApiResponse<PointResponse> getDropoffPointById(@PathVariable UUID id) {
        PointResponse point = dropoffPointService.getDropoffPointById(id);
        return ApiResponse.success(point, "Dropoff point fetched successfully");
    }

    @PostMapping("/stations/{stationId}/dropoff-points")
    @ResponseStatus(HttpStatus.CREATED)
    @PreAuthorize("hasAuthority('ADMIN')")
    public ApiResponse<PointResponse> createDropoffPoint(
            @PathVariable UUID stationId,
            @Valid @RequestBody PointRequest request) {
        PointResponse point = dropoffPointService.createDropoffPoint(stationId, request);
        return ApiResponse.success(point, "Dropoff point created successfully");
    }

    @PutMapping("/dropoff-points/{id}")
    @PreAuthorize("hasAuthority('ADMIN')")
    public ApiResponse<PointResponse> updateDropoffPoint(@PathVariable UUID id, @Valid @RequestBody PointRequest request) {
        PointResponse point = dropoffPointService.updateDropoffPoint(id, request);
        return ApiResponse.success(point, "Dropoff point updated successfully");
    }

    @PatchMapping("/dropoff-points/{id}/status")
    @PreAuthorize("hasAuthority('ADMIN')")
    public ApiResponse<Void> changeDropoffPointStatus(@PathVariable UUID id, @RequestParam boolean active) {
        dropoffPointService.changeStatus(id, active);
        return ApiResponse.success(null, "Dropoff point status updated successfully");
    }
}
