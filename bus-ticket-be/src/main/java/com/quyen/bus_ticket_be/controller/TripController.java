package com.quyen.bus_ticket_be.controller;

import com.quyen.bus_ticket_be.dto.ApiResponse;
import com.quyen.bus_ticket_be.dto.request.TripRequest;
import com.quyen.bus_ticket_be.dto.response.TripResponse;
import com.quyen.bus_ticket_be.dto.response.TripSeatResponse;
import com.quyen.bus_ticket_be.entity.TripStatus;
import com.quyen.bus_ticket_be.service.TripService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.HttpStatus;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/trips")
@RequiredArgsConstructor
public class TripController {

    private final TripService tripService;

    @GetMapping
    @PreAuthorize("hasAnyAuthority('ADMIN', 'STAFF')")
    public ApiResponse<Page<TripResponse>> getTrips(
            @RequestParam(required = false) String keyword,
            @RequestParam(required = false) UUID routeId,
            @RequestParam(required = false) UUID busId,
            @RequestParam(required = false) UUID driverId,
            @RequestParam(required = false) TripStatus status,
            @RequestParam(required = false) Boolean active,
            @RequestParam(required = false) LocalDateTime departureDateFrom,
            @RequestParam(required = false) LocalDateTime departureDateTo,
            @RequestParam(required = false) UUID departureStationId,
            @RequestParam(required = false) UUID arrivalStationId,
            @PageableDefault(size = 20) Pageable pageable) {
        Page<TripResponse> trips = tripService.getTrips(keyword, routeId, busId, driverId, status, active, departureDateFrom, departureDateTo, departureStationId, arrivalStationId, pageable);
        return ApiResponse.success(trips, "Trips fetched successfully");
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAnyAuthority('ADMIN', 'STAFF')")
    public ApiResponse<TripResponse> getTripById(@PathVariable UUID id) {
        TripResponse trip = tripService.getTripById(id);
        return ApiResponse.success(trip, "Trip fetched successfully");
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    @PreAuthorize("hasAuthority('ADMIN')")
    public ApiResponse<TripResponse> createTrip(@Valid @RequestBody TripRequest request) {
        TripResponse trip = tripService.createTrip(request);
        return ApiResponse.success(trip, "Trip created successfully");
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAuthority('ADMIN')")
    public ApiResponse<TripResponse> updateTrip(@PathVariable UUID id, @Valid @RequestBody TripRequest request) {
        TripResponse trip = tripService.updateTrip(id, request);
        return ApiResponse.success(trip, "Trip updated successfully");
    }

    @PatchMapping("/{id}/status")
    @PreAuthorize("hasAuthority('ADMIN')")
    public ApiResponse<TripResponse> updateTripStatus(@PathVariable UUID id, @RequestParam TripStatus status) {
        TripResponse trip = tripService.updateTripStatus(id, status);
        return ApiResponse.success(trip, "Trip status updated successfully");
    }

    @PatchMapping("/{id}/active")
    @PreAuthorize("hasAuthority('ADMIN')")
    public ApiResponse<Void> changeTripActive(@PathVariable UUID id, @RequestParam boolean active) {
        tripService.changeActive(id, active);
        return ApiResponse.success(null, "Trip active status updated successfully");
    }

    @GetMapping("/{id}/seats")
    @PreAuthorize("hasAnyAuthority('ADMIN', 'STAFF')")
    public ApiResponse<List<TripSeatResponse>> getTripSeats(@PathVariable UUID id) {
        List<TripSeatResponse> seats = tripService.getTripSeats(id);
        return ApiResponse.success(seats, "Trip seats fetched successfully");
    }
}
