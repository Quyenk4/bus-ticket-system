package com.quyen.bus_ticket_be.service.impl;

import com.quyen.bus_ticket_be.dto.response.TripSearchResponse;
import com.quyen.bus_ticket_be.entity.Trip;
import com.quyen.bus_ticket_be.entity.TripSeatStatus;
import com.quyen.bus_ticket_be.repository.TripRepository;
import com.quyen.bus_ticket_be.repository.TripSeatRepository;
import com.quyen.bus_ticket_be.service.PublicTripService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class PublicTripServiceImpl implements PublicTripService {

    private final TripRepository tripRepository;
    private final TripSeatRepository tripSeatRepository;

    @Override
    public List<TripSearchResponse> searchTrips(String fromLocation, String toLocation, LocalDate departureDate, Integer passengers) {
        LocalDateTime now = LocalDateTime.now();
        LocalDateTime dateFrom = null;
        LocalDateTime dateTo = null;
        
        if (departureDate != null) {
            dateFrom = departureDate.atStartOfDay();
            dateTo = departureDate.atTime(LocalTime.MAX);
            if (dateFrom.isBefore(now)) {
                dateFrom = now;
            }
        } else {
            dateFrom = now;
        }

        List<Trip> trips = tripRepository.searchPublicTrips(
                fromLocation != null && !fromLocation.trim().isEmpty() ? fromLocation.trim() : null,
                toLocation != null && !toLocation.trim().isEmpty() ? toLocation.trim() : null,
                dateFrom,
                dateTo
        );

        return trips.stream()
                .map(this::mapToSearchResponse)
                .filter(response -> passengers == null || response.getAvailableSeats() >= passengers)
                .collect(Collectors.toList());
    }

    private TripSearchResponse mapToSearchResponse(Trip trip) {
        int availableSeats = (int) tripSeatRepository.countByTripIdAndStatus(trip.getId(), TripSeatStatus.AVAILABLE);
        int totalSeats = trip.getBus().getSeatCount();

        return TripSearchResponse.builder()
                .tripId(trip.getId())
                .tripCode(trip.getCode())
                .routeName(trip.getRoute().getName())
                .departureStationName(trip.getRoute().getDepartureStation().getName())
                .arrivalStationName(trip.getRoute().getArrivalStation().getName())
                .departureTime(trip.getDepartureTime())
                .estimatedArrivalTime(trip.getEstimatedArrivalTime())
                .durationMinutes(trip.getRoute().getEstimatedDurationMinutes())
                .ticketPrice(trip.getTicketPrice())
                .totalSeats(totalSeats)
                .availableSeats(availableSeats)
                .busType(trip.getBus().getBusType().name())
                .busName(trip.getBus().getName())
                .status(trip.getStatus())
                .allowBooking(availableSeats > 0)
                .build();
    }
}
