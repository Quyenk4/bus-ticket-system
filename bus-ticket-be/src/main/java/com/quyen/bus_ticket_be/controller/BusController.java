package com.quyen.bus_ticket_be.controller;

import com.quyen.bus_ticket_be.dto.ApiResponse;
import com.quyen.bus_ticket_be.dto.request.BusRequest;
import com.quyen.bus_ticket_be.dto.response.BusResponse;
import com.quyen.bus_ticket_be.dto.response.BusSeatResponse;
import com.quyen.bus_ticket_be.service.BusService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.HttpStatus;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/buses")
@RequiredArgsConstructor
public class BusController {

    private final BusService busService;

    @GetMapping
    @PreAuthorize("hasAnyAuthority('ADMIN', 'STAFF')")
    public ApiResponse<Page<BusResponse>> getBuses(
            @RequestParam(required = false) String keyword,
            @RequestParam(required = false) Boolean active,
            @RequestParam(required = false) com.quyen.bus_ticket_be.entity.BusType busType,
            @RequestParam(required = false) UUID departureStationId,
            @RequestParam(required = false) @org.springframework.format.annotation.DateTimeFormat(iso = org.springframework.format.annotation.DateTimeFormat.ISO.DATE_TIME) java.time.LocalDateTime departureTime,
            @PageableDefault(size = 20) Pageable pageable) {
        Page<BusResponse> buses = busService.getBuses(keyword, active, busType, departureStationId, departureTime, pageable);
        return ApiResponse.success(buses, "Buses fetched successfully");
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAnyAuthority('ADMIN', 'STAFF')")
    public ApiResponse<BusResponse> getBusById(@PathVariable UUID id) {
        BusResponse bus = busService.getBusById(id);
        return ApiResponse.success(bus, "Bus fetched successfully");
    }

    @GetMapping("/{id}/seats")
    @PreAuthorize("hasAnyAuthority('ADMIN', 'STAFF')")
    public ApiResponse<List<BusSeatResponse>> getBusSeats(@PathVariable("id") UUID busId) {
        List<BusSeatResponse> seats = busService.getBusSeats(busId);
        return ApiResponse.success(seats, "Bus seats fetched successfully");
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    @PreAuthorize("hasAuthority('ADMIN')")
    public ApiResponse<BusResponse> createBus(@Valid @RequestBody BusRequest request) {
        BusResponse bus = busService.createBus(request);
        return ApiResponse.success(bus, "Bus created successfully");
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAuthority('ADMIN')")
    public ApiResponse<BusResponse> updateBus(@PathVariable UUID id, @Valid @RequestBody BusRequest request) {
        BusResponse bus = busService.updateBus(id, request);
        return ApiResponse.success(bus, "Bus updated successfully");
    }

    @PatchMapping("/{id}/status")
    @PreAuthorize("hasAuthority('ADMIN')")
    public ApiResponse<Void> changeBusStatus(@PathVariable UUID id, @RequestParam boolean active) {
        busService.changeStatus(id, active);
        return ApiResponse.success(null, "Bus status updated successfully");
    }

    @PatchMapping("/{busId}/seats/{seatId}/status")
    @PreAuthorize("hasAuthority('ADMIN')")
    public ApiResponse<BusSeatResponse> changeBusSeatStatus(
            @PathVariable UUID busId,
            @PathVariable UUID seatId,
            @RequestParam boolean active) {
        BusSeatResponse seat = busService.changeSeatStatus(busId, seatId, active);
        return ApiResponse.success(seat, "Bus seat status updated successfully");
    }
}
