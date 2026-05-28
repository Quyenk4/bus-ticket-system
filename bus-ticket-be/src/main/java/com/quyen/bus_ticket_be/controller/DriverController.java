package com.quyen.bus_ticket_be.controller;

import com.quyen.bus_ticket_be.dto.ApiResponse;
import com.quyen.bus_ticket_be.dto.request.DriverRequest;
import com.quyen.bus_ticket_be.dto.response.DriverResponse;
import com.quyen.bus_ticket_be.entity.LicenseClass;
import com.quyen.bus_ticket_be.service.DriverService;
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
@RequestMapping("/api/v1/drivers")
@RequiredArgsConstructor
public class DriverController {

    private final DriverService driverService;

    @GetMapping
    @PreAuthorize("hasAnyAuthority('ADMIN', 'STAFF')")
    public ApiResponse<Page<DriverResponse>> getDrivers(
            @RequestParam(required = false) String keyword,
            @RequestParam(required = false) Boolean active,
            @RequestParam(required = false) Boolean available,
            @RequestParam(required = false) LicenseClass licenseClass,
            @RequestParam(required = false) UUID departureStationId,
            @RequestParam(required = false) @org.springframework.format.annotation.DateTimeFormat(iso = org.springframework.format.annotation.DateTimeFormat.ISO.DATE_TIME) java.time.LocalDateTime departureTime,
            @PageableDefault(size = 20) Pageable pageable) {
        Page<DriverResponse> drivers = driverService.getDrivers(keyword, active, available, licenseClass, departureStationId, departureTime, pageable);
        return ApiResponse.success(drivers, "Drivers fetched successfully");
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAnyAuthority('ADMIN', 'STAFF')")
    public ApiResponse<DriverResponse> getDriverById(@PathVariable UUID id) {
        DriverResponse driver = driverService.getDriverById(id);
        return ApiResponse.success(driver, "Driver fetched successfully");
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    @PreAuthorize("hasAuthority('ADMIN')")
    public ApiResponse<DriverResponse> createDriver(@Valid @RequestBody DriverRequest request) {
        DriverResponse driver = driverService.createDriver(request);
        return ApiResponse.success(driver, "Driver created successfully");
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAuthority('ADMIN')")
    public ApiResponse<DriverResponse> updateDriver(@PathVariable UUID id, @Valid @RequestBody DriverRequest request) {
        DriverResponse driver = driverService.updateDriver(id, request);
        return ApiResponse.success(driver, "Driver updated successfully");
    }

    @PatchMapping("/{id}/status")
    @PreAuthorize("hasAuthority('ADMIN')")
    public ApiResponse<Void> changeDriverStatus(@PathVariable UUID id, @RequestParam boolean active) {
        driverService.changeStatus(id, active);
        return ApiResponse.success(null, "Driver status updated successfully");
    }

    @PatchMapping("/{id}/availability")
    @PreAuthorize("hasAuthority('ADMIN')")
    public ApiResponse<Void> changeDriverAvailability(@PathVariable UUID id, @RequestParam boolean available) {
        driverService.changeAvailability(id, available);
        return ApiResponse.success(null, "Driver availability updated successfully");
    }
}
