package com.quyen.bus_ticket_be.service;

import com.quyen.bus_ticket_be.dto.response.*;
import java.util.List;
import java.util.UUID;

public interface DriverPortalService {
    List<DriverTripResponse> getTodayTrips();
    List<DriverTripResponse> getUpcomingTrips();
    DriverTripResponse getTripDetail(UUID tripId);
    PassengerManifestResponse getPassengerManifest(UUID tripId);
    DriverTripSummaryResponse getTripSummary(UUID tripId);
    TripOperationResponse startBoarding(UUID tripId);
    TripOperationResponse startRunning(UUID tripId);
    TripOperationResponse completeTrip(UUID tripId);
}
