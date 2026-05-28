package com.quyen.bus_ticket_be.service.impl;

import com.quyen.bus_ticket_be.dto.response.*;
import com.quyen.bus_ticket_be.entity.*;
import com.quyen.bus_ticket_be.exception.AppException;
import com.quyen.bus_ticket_be.exception.ErrorCode;
import com.quyen.bus_ticket_be.repository.*;
import com.quyen.bus_ticket_be.service.DriverPortalService;
import com.quyen.bus_ticket_be.service.TripService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class DriverPortalServiceImpl implements DriverPortalService {

    private final TripRepository tripRepository;
    private final DriverRepository driverRepository;
    private final TicketRepository ticketRepository;
    private final TripService tripService;

    private Driver getCurrentDriverIfDriverRole() {
        var authentication = SecurityContextHolder.getContext().getAuthentication();
        if (authentication == null) {
            throw new AppException(ErrorCode.UNAUTHORIZED);
        }
        
        String email = authentication.getName();
        boolean isDriver = authentication.getAuthorities().stream()
                .anyMatch(a -> a.getAuthority().equals("DRIVER"));
                
        if (isDriver) {
            return driverRepository.findByEmailAndDeletedAtIsNull(email)
                    .orElseThrow(() -> new AppException(ErrorCode.DRIVER_PROFILE_NOT_FOUND));
        }
        return null;
    }

    private void validateDriverAccess(Trip trip, Driver driver) {
        if (driver != null && (trip.getDriver() == null || !trip.getDriver().getId().equals(driver.getId()))) {
            throw new AppException(ErrorCode.DRIVER_TRIP_ACCESS_DENIED);
        }
    }

    @Override
    @Transactional(readOnly = true)
    public List<DriverTripResponse> getTodayTrips() {
        Driver driver = getCurrentDriverIfDriverRole();
        LocalDateTime start = LocalDate.now().atStartOfDay();
        LocalDateTime end = LocalDate.now().atTime(LocalTime.MAX);
        
        List<Trip> trips;
        if (driver != null) {
            trips = tripRepository.findByDriverIdAndDepartureTimeBetween(driver.getId(), start, end);
        } else {
            trips = tripRepository.findByDepartureTimeBetween(start, end);
        }
        
        return trips.stream().map(this::mapToTripResponse).collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public List<DriverTripResponse> getUpcomingTrips() {
        Driver driver = getCurrentDriverIfDriverRole();
        LocalDateTime now = LocalDateTime.now();
        
        List<Trip> trips;
        if (driver != null) {
            trips = tripRepository.findByDriverIdAndDepartureTimeAfter(driver.getId(), now);
        } else {
            trips = tripRepository.findByDepartureTimeAfter(now);
        }
        
        return trips.stream().map(this::mapToTripResponse).collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public DriverTripResponse getTripDetail(UUID tripId) {
        Trip trip = tripRepository.findById(tripId)
                .orElseThrow(() -> new AppException(ErrorCode.DRIVER_TRIP_NOT_FOUND));
        
        Driver driver = getCurrentDriverIfDriverRole();
        validateDriverAccess(trip, driver);
        
        return mapToTripResponse(trip);
    }

    @Override
    @Transactional(readOnly = true)
    public PassengerManifestResponse getPassengerManifest(UUID tripId) {
        Trip trip = tripRepository.findById(tripId)
                .orElseThrow(() -> new AppException(ErrorCode.DRIVER_TRIP_NOT_FOUND));
                
        Driver driver = getCurrentDriverIfDriverRole();
        validateDriverAccess(trip, driver);
        
        List<Ticket> tickets = ticketRepository.findByTripIdSortedForManifest(tripId);
        
        List<PassengerManifestItemResponse> items = tickets.stream().map(t -> 
            PassengerManifestItemResponse.builder()
                    .ticketId(t.getId())
                    .ticketCode(t.getCode())
                    .bookingCode(t.getBooking() != null ? t.getBooking().getCode() : null)
                    .passengerName(t.getPassengerName())
                    .passengerPhone(t.getPassengerPhone())
                    .seatNumber(t.getSeatNumber())
                    .ticketStatus(t.getStatus())
                    .ticketStatusLabel(t.getStatus() == TicketStatus.ISSUED ? "Đã phát hành" :
                                       t.getStatus() == TicketStatus.CHECKED_IN ? "Đã check-in" : "Đã hủy")
                    .checkedInAt(t.getCheckedInAt())
                    .price(t.getPrice())
                    .build()
        ).collect(Collectors.toList());
        
        int totalPassengers = (int) tickets.stream().filter(t -> t.getStatus() != TicketStatus.CANCELLED).count();
        int checkedInCount = (int) tickets.stream().filter(t -> t.getStatus() == TicketStatus.CHECKED_IN).count();
        int notCheckedInCount = (int) tickets.stream().filter(t -> t.getStatus() == TicketStatus.ISSUED).count();
        
        return PassengerManifestResponse.builder()
                .tripId(trip.getId())
                .tripCode(trip.getCode())
                .routeName(trip.getRoute().getName())
                .departureTime(trip.getDepartureTime())
                .status(trip.getStatus().name())
                .totalPassengers(totalPassengers)
                .checkedInCount(checkedInCount)
                .notCheckedInCount(notCheckedInCount)
                .passengers(items)
                .build();
    }

    @Override
    @Transactional(readOnly = true)
    public DriverTripSummaryResponse getTripSummary(UUID tripId) {
        Trip trip = tripRepository.findById(tripId)
                .orElseThrow(() -> new AppException(ErrorCode.DRIVER_TRIP_NOT_FOUND));
                
        Driver driver = getCurrentDriverIfDriverRole();
        validateDriverAccess(trip, driver);
        
        int totalSeats = trip.getBus().getSeatCount();
        int bookedSeats = (int) ticketRepository.countByTripIdAndStatusIn(tripId, List.of(TicketStatus.ISSUED, TicketStatus.CHECKED_IN));
        int checkedInCount = (int) ticketRepository.countByTripIdAndStatus(tripId, TicketStatus.CHECKED_IN);
        int notCheckedInCount = (int) ticketRepository.countByTripIdAndStatus(tripId, TicketStatus.ISSUED);
        int cancelledCount = (int) ticketRepository.countByTripIdAndStatus(tripId, TicketStatus.CANCELLED);
        
        double occupancyRate = totalSeats > 0 ? (double) bookedSeats / totalSeats * 100 : 0.0;
        
        return DriverTripSummaryResponse.builder()
                .totalPassengers(bookedSeats)
                .checkedInCount(checkedInCount)
                .notCheckedInCount(notCheckedInCount)
                .cancelledTicketCount(cancelledCount)
                .bookedSeatsCount(bookedSeats)
                .occupancyRate(occupancyRate)
                .build();
    }

    @Override
    @Transactional
    public TripOperationResponse startBoarding(UUID tripId) {
        return changeTripStatus(tripId, TripStatus.BOARDING, "Bắt đầu đón khách lên xe thành công");
    }

    @Override
    @Transactional
    public TripOperationResponse startRunning(UUID tripId) {
        return changeTripStatus(tripId, TripStatus.RUNNING, "Bắt đầu hành trình di chuyển thành công");
    }

    @Override
    @Transactional
    public TripOperationResponse completeTrip(UUID tripId) {
        Trip trip = tripRepository.findById(tripId)
                .orElseThrow(() -> new AppException(ErrorCode.DRIVER_TRIP_NOT_FOUND));
                
        Driver driver = getCurrentDriverIfDriverRole();
        validateDriverAccess(trip, driver);
        
        long notCheckedInCount = ticketRepository.countByTripIdAndStatus(tripId, TicketStatus.ISSUED);
        
        TripStatus oldStatus = trip.getStatus();
        
        tripService.updateTripStatus(tripId, TripStatus.COMPLETED);
        
        String message = "Kết thúc hành trình chuyến đi thành công";
        if (notCheckedInCount > 0) {
            message = String.format("Kết thúc hành trình chuyến đi thành công. Lưu ý: có %d hành khách chưa check-in.", notCheckedInCount);
        }
        
        return TripOperationResponse.builder()
                .tripId(tripId)
                .tripCode(trip.getCode())
                .oldStatus(oldStatus)
                .newStatus(TripStatus.COMPLETED)
                .message(message)
                .updatedAt(LocalDateTime.now())
                .build();
    }

    private TripOperationResponse changeTripStatus(UUID tripId, TripStatus newStatus, String successMessage) {
        Trip trip = tripRepository.findById(tripId)
                .orElseThrow(() -> new AppException(ErrorCode.DRIVER_TRIP_NOT_FOUND));
                
        Driver driver = getCurrentDriverIfDriverRole();
        validateDriverAccess(trip, driver);
        
        TripStatus oldStatus = trip.getStatus();
        
        tripService.updateTripStatus(tripId, newStatus);
        
        return TripOperationResponse.builder()
                .tripId(tripId)
                .tripCode(trip.getCode())
                .oldStatus(oldStatus)
                .newStatus(newStatus)
                .message(successMessage)
                .updatedAt(LocalDateTime.now())
                .build();
    }

    private DriverTripResponse mapToTripResponse(Trip trip) {
        int totalSeats = trip.getBus().getSeatCount();
        int bookedSeats = (int) ticketRepository.countByTripIdAndStatusIn(trip.getId(), List.of(TicketStatus.ISSUED, TicketStatus.CHECKED_IN));
        int checkedInCount = (int) ticketRepository.countByTripIdAndStatus(trip.getId(), TicketStatus.CHECKED_IN);
        int notCheckedInCount = (int) ticketRepository.countByTripIdAndStatus(trip.getId(), TicketStatus.ISSUED);
        
        double occupancyRate = totalSeats > 0 ? (double) bookedSeats / totalSeats * 100 : 0.0;
        
        TripStatus currentStatus = trip.getStatus();
        boolean canBoarding = currentStatus == TripStatus.SCHEDULED;
        boolean canRunning = currentStatus == TripStatus.BOARDING;
        boolean canComplete = currentStatus == TripStatus.RUNNING;
        
        return DriverTripResponse.builder()
                .tripId(trip.getId())
                .tripCode(trip.getCode())
                .routeName(trip.getRoute().getName())
                .departureStationName(trip.getRoute().getDepartureStation().getName())
                .arrivalStationName(trip.getRoute().getArrivalStation().getName())
                .busName(trip.getBus().getName())
                .licensePlate(trip.getBus().getLicensePlate())
                .driverName(trip.getDriver() != null ? trip.getDriver().getFullName() : "N/A")
                .departureTime(trip.getDepartureTime())
                .estimatedArrivalTime(trip.getEstimatedArrivalTime())
                .status(trip.getStatus())
                .statusLabel(trip.getStatus() == TripStatus.SCHEDULED ? "Đã lên lịch" :
                             trip.getStatus() == TripStatus.BOARDING ? "Đang đón khách" :
                             trip.getStatus() == TripStatus.RUNNING ? "Đang chạy" :
                             trip.getStatus() == TripStatus.COMPLETED ? "Hoàn thành" : "Đã hủy")
                .totalSeats(totalSeats)
                .bookedSeats(bookedSeats)
                .checkedInCount(checkedInCount)
                .notCheckedInCount(notCheckedInCount)
                .occupancyRate(occupancyRate)
                .canBoarding(canBoarding)
                .canRunning(canRunning)
                .canComplete(canComplete)
                .build();
    }
}
