package com.quyen.bus_ticket_be.controller;

import com.quyen.bus_ticket_be.dto.ApiResponse;
import com.quyen.bus_ticket_be.dto.response.*;
import com.quyen.bus_ticket_be.service.DriverPortalService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/driver-portal")
@RequiredArgsConstructor
public class DriverPortalController {

    private final DriverPortalService driverPortalService;

    @GetMapping("/trips/today")
    @PreAuthorize("hasAnyAuthority('ADMIN', 'STAFF', 'DRIVER')")
    public ApiResponse<List<DriverTripResponse>> getTodayTrips() {
        List<DriverTripResponse> response = driverPortalService.getTodayTrips();
        return ApiResponse.<List<DriverTripResponse>>builder()
                .status("success")
                .message("Lấy danh sách chuyến xe hôm nay thành công")
                .data(response)
                .build();
    }

    @GetMapping("/trips/upcoming")
    @PreAuthorize("hasAnyAuthority('ADMIN', 'STAFF', 'DRIVER')")
    public ApiResponse<List<DriverTripResponse>> getUpcomingTrips() {
        List<DriverTripResponse> response = driverPortalService.getUpcomingTrips();
        return ApiResponse.<List<DriverTripResponse>>builder()
                .status("success")
                .message("Lấy danh sách chuyến xe sắp tới thành công")
                .data(response)
                .build();
    }

    @GetMapping("/trips/{tripId}")
    @PreAuthorize("hasAnyAuthority('ADMIN', 'STAFF', 'DRIVER')")
    public ApiResponse<DriverTripResponse> getTripDetail(@PathVariable UUID tripId) {
        DriverTripResponse response = driverPortalService.getTripDetail(tripId);
        return ApiResponse.<DriverTripResponse>builder()
                .status("success")
                .message("Lấy chi tiết chuyến xe thành công")
                .data(response)
                .build();
    }

    @GetMapping("/trips/{tripId}/passengers")
    @PreAuthorize("hasAnyAuthority('ADMIN', 'STAFF', 'DRIVER')")
    public ApiResponse<PassengerManifestResponse> getPassengerManifest(@PathVariable UUID tripId) {
        PassengerManifestResponse response = driverPortalService.getPassengerManifest(tripId);
        return ApiResponse.<PassengerManifestResponse>builder()
                .status("success")
                .message("Lấy danh sách hành khách thành công")
                .data(response)
                .build();
    }

    @GetMapping("/trips/{tripId}/summary")
    @PreAuthorize("hasAnyAuthority('ADMIN', 'STAFF', 'DRIVER')")
    public ApiResponse<DriverTripSummaryResponse> getTripSummary(@PathVariable UUID tripId) {
        DriverTripSummaryResponse response = driverPortalService.getTripSummary(tripId);
        return ApiResponse.<DriverTripSummaryResponse>builder()
                .status("success")
                .message("Lấy tổng quan chỉ số check-in thành công")
                .data(response)
                .build();
    }

    @PatchMapping("/trips/{tripId}/boarding")
    @PreAuthorize("hasAnyAuthority('ADMIN', 'STAFF', 'DRIVER')")
    public ApiResponse<TripOperationResponse> startBoarding(@PathVariable UUID tripId) {
        TripOperationResponse response = driverPortalService.startBoarding(tripId);
        return ApiResponse.<TripOperationResponse>builder()
                .status("success")
                .message("Bắt đầu đón khách thành công")
                .data(response)
                .build();
    }

    @PatchMapping("/trips/{tripId}/running")
    @PreAuthorize("hasAnyAuthority('ADMIN', 'STAFF', 'DRIVER')")
    public ApiResponse<TripOperationResponse> startRunning(@PathVariable UUID tripId) {
        TripOperationResponse response = driverPortalService.startRunning(tripId);
        return ApiResponse.<TripOperationResponse>builder()
                .status("success")
                .message("Bắt đầu hành trình thành công")
                .data(response)
                .build();
    }

    @PatchMapping("/trips/{tripId}/completed")
    @PreAuthorize("hasAnyAuthority('ADMIN', 'STAFF', 'DRIVER')")
    public ApiResponse<TripOperationResponse> completeTrip(@PathVariable UUID tripId) {
        TripOperationResponse response = driverPortalService.completeTrip(tripId);
        return ApiResponse.<TripOperationResponse>builder()
                .status("success")
                .message("Hoàn thành chuyến xe thành công")
                .data(response)
                .build();
    }
}
