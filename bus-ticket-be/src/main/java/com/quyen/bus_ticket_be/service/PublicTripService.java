package com.quyen.bus_ticket_be.service;

import com.quyen.bus_ticket_be.dto.response.TripSearchResponse;

import java.time.LocalDate;
import java.util.List;

public interface PublicTripService {
    List<TripSearchResponse> searchTrips(String fromLocation, String toLocation, LocalDate departureDate, Integer passengers);
}
