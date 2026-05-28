package com.quyen.bus_ticket_be.controller;

import com.quyen.bus_ticket_be.dto.ApiResponse;
import com.quyen.bus_ticket_be.dto.response.TripSearchResponse;
import com.quyen.bus_ticket_be.service.PublicTripService;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/v1/public/trips")
@RequiredArgsConstructor
public class PublicTripController {

    private final PublicTripService publicTripService;

    @GetMapping("/search")
    public ApiResponse<List<TripSearchResponse>> searchTrips(
            @RequestParam(required = false) String from,
            @RequestParam(required = false) String to,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date,
            @RequestParam(required = false) Integer passengers) {
        
        List<TripSearchResponse> trips = publicTripService.searchTrips(from, to, date, passengers);
        return ApiResponse.success(trips, "Trips found");
    }
}
