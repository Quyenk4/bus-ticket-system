package com.quyen.bus_ticket_be.service.impl;

import com.quyen.bus_ticket_be.dto.request.TripRequest;
import com.quyen.bus_ticket_be.dto.response.TripResponse;
import com.quyen.bus_ticket_be.dto.response.TripSeatResponse;
import com.quyen.bus_ticket_be.entity.*;
import com.quyen.bus_ticket_be.exception.AppException;
import com.quyen.bus_ticket_be.exception.ErrorCode;
import com.quyen.bus_ticket_be.repository.*;
import com.quyen.bus_ticket_be.service.TripService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class TripServiceImpl implements TripService {

    private final TripRepository tripRepository;
    private final TripSeatRepository tripSeatRepository;
    private final RouteRepository routeRepository;
    private final BusRepository busRepository;
    private final DriverRepository driverRepository;
    private final BusSeatRepository busSeatRepository;

    @Override
    public Page<TripResponse> getTrips(String keyword, UUID routeId, UUID busId, UUID driverId,
                                       TripStatus status, Boolean active,
                                       LocalDateTime dateFrom, LocalDateTime dateTo,
                                       UUID departureStationId, UUID arrivalStationId, Pageable pageable) {
        return tripRepository.searchTrips(keyword, routeId, busId, driverId, status, active, dateFrom, dateTo, departureStationId, arrivalStationId, pageable)
                .map(this::mapToResponse);
    }

    @Override
    public TripResponse getTripById(UUID id) {
        Trip trip = tripRepository.findById(id)
                .orElseThrow(() -> new AppException(ErrorCode.TRIP_NOT_FOUND));
        return mapToResponse(trip);
    }

    @Override
    @Transactional
    public TripResponse createTrip(TripRequest request) {
        if (tripRepository.existsByCode(request.getCode())) {
            throw new AppException(ErrorCode.TRIP_CODE_ALREADY_EXISTS);
        }

        validateTripTimeAndPrice(request.getDepartureTime(), request.getEstimatedArrivalTime(), request.getTicketPrice());

        Route route = routeRepository.findById(request.getRouteId())
                .orElseThrow(() -> new AppException(ErrorCode.ROUTE_NOT_FOUND));
        if (Boolean.FALSE.equals(route.getActive())) throw new AppException(ErrorCode.ROUTE_NOT_AVAILABLE);

        Bus bus = busRepository.findById(request.getBusId())
                .orElseThrow(() -> new AppException(ErrorCode.BUS_NOT_FOUND));
        if (Boolean.FALSE.equals(bus.getActive())) throw new AppException(ErrorCode.BUS_NOT_AVAILABLE);
        validateBusAssignment(bus, route, request.getDepartureTime());

        Driver driver = driverRepository.findById(request.getDriverId())
                .orElseThrow(() -> new AppException(ErrorCode.DRIVER_NOT_FOUND));
        if (Boolean.FALSE.equals(driver.getActive())) throw new AppException(ErrorCode.DRIVER_NOT_ACTIVE);
        if (Boolean.FALSE.equals(driver.getAvailable())) throw new AppException(ErrorCode.DRIVER_NOT_AVAILABLE);
        validateDriverAssignment(driver, route, request.getDepartureTime());

        // Check overlap
        if (tripRepository.existsOverlappingBus(bus.getId(), null, request.getDepartureTime(), request.getEstimatedArrivalTime())) {
            throw new AppException(ErrorCode.BUS_ALREADY_ASSIGNED);
        }
        if (tripRepository.existsOverlappingDriver(driver.getId(), null, request.getDepartureTime(), request.getEstimatedArrivalTime())) {
            throw new AppException(ErrorCode.DRIVER_ALREADY_ASSIGNED);
        }

        // Check Bus Seats
        List<BusSeat> busSeats = busSeatRepository.findAllByBus_IdOrderByFloorNoAscRowIndexAscColumnIndexAscSeatNumberAsc(bus.getId());
        if (busSeats.isEmpty()) {
            throw new AppException(ErrorCode.BUS_HAS_NO_ACTIVE_SEATS);
        }

        Trip trip = Trip.builder()
                .code(request.getCode())
                .route(route)
                .bus(bus)
                .driver(driver)
                .departureTime(request.getDepartureTime())
                .estimatedArrivalTime(request.getEstimatedArrivalTime())
                .ticketPrice(request.getTicketPrice())
                .status(TripStatus.SCHEDULED)
                .active(true)
                .build();

        Trip savedTrip = tripRepository.save(trip);

        // Generate TripSeats
        List<TripSeat> tripSeats = busSeats.stream().map(bs -> TripSeat.builder()
                .trip(savedTrip)
                .busSeat(bs)
                .seatNumber(bs.getSeatNumber())
                .floorNo(bs.getFloorNo())
                .rowIndex(bs.getRowIndex())
                .columnIndex(bs.getColumnIndex())
                .seatType(bs.getSeatType())
                .status(Boolean.TRUE.equals(bs.getActive()) ? TripSeatStatus.AVAILABLE : TripSeatStatus.BLOCKED)
                .price(request.getTicketPrice())
                .active(true)
                .build()
        ).collect(Collectors.toList());

        tripSeatRepository.saveAll(tripSeats);
        
        return mapToResponse(savedTrip);
    }

    @Override
    @Transactional
    public TripResponse updateTrip(UUID id, TripRequest request) {
        Trip trip = tripRepository.findById(id)
                .orElseThrow(() -> new AppException(ErrorCode.TRIP_NOT_FOUND));

        if (trip.getStatus() != TripStatus.SCHEDULED) {
            throw new AppException(ErrorCode.TRIP_CANNOT_BE_UPDATED);
        }

        if (!trip.getCode().equals(request.getCode()) && tripRepository.existsByCode(request.getCode())) {
            throw new AppException(ErrorCode.TRIP_CODE_ALREADY_EXISTS);
        }

        validateTripTimeAndPrice(request.getDepartureTime(), request.getEstimatedArrivalTime(), request.getTicketPrice());

        Route route = routeRepository.findById(request.getRouteId())
                .orElseThrow(() -> new AppException(ErrorCode.ROUTE_NOT_FOUND));
        if (Boolean.FALSE.equals(route.getActive())) throw new AppException(ErrorCode.ROUTE_NOT_AVAILABLE);

        Bus bus = busRepository.findById(request.getBusId())
                .orElseThrow(() -> new AppException(ErrorCode.BUS_NOT_FOUND));
        if (Boolean.FALSE.equals(bus.getActive())) throw new AppException(ErrorCode.BUS_NOT_AVAILABLE);
        
        if (!trip.getBus().getId().equals(bus.getId()) || 
            !trip.getDepartureTime().equals(request.getDepartureTime()) ||
            !trip.getRoute().getDepartureStation().getId().equals(route.getDepartureStation().getId())) {
            validateBusAssignment(bus, route, request.getDepartureTime());
        }

        Driver driver = driverRepository.findById(request.getDriverId())
                .orElseThrow(() -> new AppException(ErrorCode.DRIVER_NOT_FOUND));
        if (Boolean.FALSE.equals(driver.getActive())) throw new AppException(ErrorCode.DRIVER_NOT_ACTIVE);
        if (Boolean.FALSE.equals(driver.getAvailable()) && !trip.getDriver().getId().equals(driver.getId())) {
            throw new AppException(ErrorCode.DRIVER_NOT_AVAILABLE);
        }
        
        if (!trip.getDriver().getId().equals(driver.getId()) || 
            !trip.getDepartureTime().equals(request.getDepartureTime()) ||
            !trip.getRoute().getDepartureStation().getId().equals(route.getDepartureStation().getId())) {
            validateDriverAssignment(driver, route, request.getDepartureTime());
        }

        // Check overlap for update
        if (tripRepository.existsOverlappingBus(bus.getId(), trip.getId(), request.getDepartureTime(), request.getEstimatedArrivalTime())) {
            throw new AppException(ErrorCode.BUS_ALREADY_ASSIGNED);
        }
        if (tripRepository.existsOverlappingDriver(driver.getId(), trip.getId(), request.getDepartureTime(), request.getEstimatedArrivalTime())) {
            throw new AppException(ErrorCode.DRIVER_ALREADY_ASSIGNED);
        }

        boolean busChanged = !trip.getBus().getId().equals(bus.getId());

        trip.setCode(request.getCode());
        trip.setRoute(route);
        trip.setBus(bus);
        trip.setDriver(driver);
        trip.setDepartureTime(request.getDepartureTime());
        trip.setEstimatedArrivalTime(request.getEstimatedArrivalTime());
        trip.setTicketPrice(request.getTicketPrice());

        Trip savedTrip = tripRepository.save(trip);

        if (busChanged) {
            // TODO: block this replace logic after BT-BOOKING-001 if there are existing bookings
            tripSeatRepository.deleteByTripId(trip.getId());
            tripSeatRepository.flush();
            
            List<BusSeat> busSeats = busSeatRepository.findAllByBus_IdOrderByFloorNoAscRowIndexAscColumnIndexAscSeatNumberAsc(bus.getId());
            if (busSeats.isEmpty()) {
                throw new AppException(ErrorCode.BUS_HAS_NO_ACTIVE_SEATS);
            }
            
            List<TripSeat> tripSeats = busSeats.stream().map(bs -> TripSeat.builder()
                    .trip(savedTrip)
                    .busSeat(bs)
                    .seatNumber(bs.getSeatNumber())
                    .floorNo(bs.getFloorNo())
                    .rowIndex(bs.getRowIndex())
                    .columnIndex(bs.getColumnIndex())
                    .seatType(bs.getSeatType())
                    .status(Boolean.TRUE.equals(bs.getActive()) ? TripSeatStatus.AVAILABLE : TripSeatStatus.BLOCKED)
                    .price(request.getTicketPrice())
                    .active(true)
                    .build()
            ).collect(Collectors.toList());
            tripSeatRepository.saveAll(tripSeats);
        } else if (!trip.getTicketPrice().equals(request.getTicketPrice())) {
             // update prices of existing seats
             List<TripSeat> currentSeats = tripSeatRepository.findByTripIdOrderByFloorNoAscRowIndexAscColumnIndexAscSeatNumberAsc(trip.getId());
             currentSeats.forEach(ts -> ts.setPrice(request.getTicketPrice()));
             tripSeatRepository.saveAll(currentSeats);
        }

        return mapToResponse(savedTrip);
    }

    @Override
    @Transactional
    public TripResponse updateTripStatus(UUID id, TripStatus status) {
        Trip trip = tripRepository.findById(id)
                .orElseThrow(() -> new AppException(ErrorCode.TRIP_NOT_FOUND));

        TripStatus currentStatus = trip.getStatus();
        
        boolean validTransition = false;
        if (currentStatus == TripStatus.SCHEDULED && (status == TripStatus.BOARDING || status == TripStatus.CANCELLED)) validTransition = true;
        else if (currentStatus == TripStatus.BOARDING && (status == TripStatus.RUNNING || status == TripStatus.CANCELLED)) validTransition = true;
        else if (currentStatus == TripStatus.RUNNING && status == TripStatus.COMPLETED) validTransition = true;

        if (!validTransition && currentStatus != status) {
            throw new AppException(ErrorCode.INVALID_TRIP_STATUS_TRANSITION);
        }

        trip.setStatus(status);
        Trip savedTrip = tripRepository.save(trip);

        if (status == TripStatus.RUNNING) {
            Driver driver = trip.getDriver();
            driver.setAvailable(false);
            driverRepository.save(driver);
        } else if (status == TripStatus.COMPLETED) {
            Driver driver = trip.getDriver();
            driver.setAvailable(true);
            driver.setCurrentStation(trip.getRoute().getArrivalStation());
            driver.setAvailableFrom(LocalDateTime.now().plusMinutes(30));
            driverRepository.save(driver);

            Bus bus = trip.getBus();
            bus.setCurrentStation(trip.getRoute().getArrivalStation());
            bus.setAvailableFrom(LocalDateTime.now().plusMinutes(30));
            busRepository.save(bus);
        } else if (status == TripStatus.CANCELLED) {
            Driver driver = trip.getDriver();
            driver.setAvailable(true);
            driverRepository.save(driver);
        }

        return mapToResponse(savedTrip);
    }

    @Override
    @Transactional
    public void changeActive(UUID id, boolean active) {
        Trip trip = tripRepository.findById(id)
                .orElseThrow(() -> new AppException(ErrorCode.TRIP_NOT_FOUND));
        
        trip.setActive(active);
        trip.setDeletedAt(active ? null : LocalDateTime.now());
        tripRepository.save(trip);
    }

    @Override
    public List<TripSeatResponse> getTripSeats(UUID tripId) {
        return tripSeatRepository.findByTripIdOrderByFloorNoAscRowIndexAscColumnIndexAscSeatNumberAsc(tripId)
                .stream()
                .map(this::mapToSeatResponse)
                .collect(Collectors.toList());
    }

    private void validateTripTimeAndPrice(LocalDateTime depTime, LocalDateTime arrTime, Long price) {
        if (depTime == null || arrTime == null || depTime.isBefore(LocalDateTime.now()) || !arrTime.isAfter(depTime)) {
            throw new AppException(ErrorCode.INVALID_TRIP_TIME);
        }
        if (price == null || price < 0) {
            throw new AppException(ErrorCode.INVALID_TICKET_PRICE);
        }
    }

    private void validateBusAssignment(Bus bus, Route route, LocalDateTime departureTime) {
        if (bus.getCurrentStation() != null && !bus.getCurrentStation().getId().equals(route.getDepartureStation().getId())) {
            throw new AppException(ErrorCode.XE_TAI_XE_KHONG_SAN_SANG);
        }
        if (bus.getAvailableFrom() != null && bus.getAvailableFrom().isAfter(departureTime)) {
            throw new AppException(ErrorCode.XE_TAI_XE_KHONG_SAN_SANG);
        }
    }

    private void validateDriverAssignment(Driver driver, Route route, LocalDateTime departureTime) {
        if (driver.getCurrentStation() != null && !driver.getCurrentStation().getId().equals(route.getDepartureStation().getId())) {
            throw new AppException(ErrorCode.XE_TAI_XE_KHONG_SAN_SANG);
        }
        if (driver.getAvailableFrom() != null && driver.getAvailableFrom().isAfter(departureTime)) {
            throw new AppException(ErrorCode.XE_TAI_XE_KHONG_SAN_SANG);
        }
    }

    private TripResponse mapToResponse(Trip trip) {
        int totalSeats = (int) tripSeatRepository.countByTripIdAndStatus(trip.getId(), TripSeatStatus.AVAILABLE) +
                         (int) tripSeatRepository.countByTripIdAndStatus(trip.getId(), TripSeatStatus.BOOKED) +
                         (int) tripSeatRepository.countByTripIdAndStatus(trip.getId(), TripSeatStatus.HOLDING) +
                         (int) tripSeatRepository.countByTripIdAndStatus(trip.getId(), TripSeatStatus.BLOCKED);
                         
        int availableSeats = (int) tripSeatRepository.countByTripIdAndStatus(trip.getId(), TripSeatStatus.AVAILABLE);
        int holdingSeats = (int) tripSeatRepository.countByTripIdAndStatus(trip.getId(), TripSeatStatus.HOLDING);
        int bookedSeats = (int) tripSeatRepository.countByTripIdAndStatus(trip.getId(), TripSeatStatus.BOOKED);
        int blockedSeats = (int) tripSeatRepository.countByTripIdAndStatus(trip.getId(), TripSeatStatus.BLOCKED);

        return TripResponse.builder()
                .id(trip.getId())
                .code(trip.getCode())
                .routeId(trip.getRoute().getId())
                .routeCode(trip.getRoute().getCode())
                .routeName(trip.getRoute().getName())
                .busId(trip.getBus().getId())
                .busCode(trip.getBus().getCode())
                .busName(trip.getBus().getName())
                .licensePlate(trip.getBus().getLicensePlate())
                .busType(trip.getBus().getBusType().name())
                .busTypeLabel(getBusTypeLabel(trip.getBus().getBusType(), trip.getBus().getSeatCount()))
                .seatCount(trip.getBus().getSeatCount())
                .driverId(trip.getDriver().getId())
                .driverCode(trip.getDriver().getCode())
                .driverName(trip.getDriver().getFullName())
                .driverPhone(trip.getDriver().getPhone())
                .departureTime(trip.getDepartureTime())
                .estimatedArrivalTime(trip.getEstimatedArrivalTime())
                .ticketPrice(trip.getTicketPrice())
                .status(trip.getStatus())
                .statusLabel(getStatusLabel(trip.getStatus()))
                .active(trip.isActive())
                .deletedAt(trip.getDeletedAt())
                .createdAt(trip.getCreatedAt())
                .updatedAt(trip.getUpdatedAt())
                .totalSeats(totalSeats)
                .availableSeats(availableSeats)
                .holdingSeats(holdingSeats)
                .bookedSeats(bookedSeats)
                .blockedSeats(blockedSeats)
                .build();
    }

    private TripSeatResponse mapToSeatResponse(TripSeat seat) {
        return TripSeatResponse.builder()
                .id(seat.getId())
                .busSeatId(seat.getBusSeat().getId())
                .seatNumber(seat.getSeatNumber())
                .floorNo(seat.getFloorNo())
                .rowIndex(seat.getRowIndex())
                .columnIndex(seat.getColumnIndex())
                .seatType(seat.getSeatType())
                .seatTypeLabel(getSeatTypeLabel(seat.getSeatType()))
                .status(seat.getStatus())
                .statusLabel(getSeatStatusLabel(seat.getStatus()))
                .price(seat.getPrice())
                .build();
    }

    private String getStatusLabel(TripStatus status) {
        if (status == null) return "";
        switch (status) {
            case SCHEDULED: return "Đã lên lịch";
            case BOARDING: return "Đang đón khách";
            case RUNNING: return "Đang chạy";
            case COMPLETED: return "Hoàn thành";
            case CANCELLED: return "Đã hủy";
            default: return status.name();
        }
    }

    private String getSeatStatusLabel(TripSeatStatus status) {
        if (status == null) return "";
        switch (status) {
            case AVAILABLE: return "Còn trống";
            case HOLDING: return "Đang giữ";
            case BOOKED: return "Đã đặt";
            case BLOCKED: return "Khóa ghế";
            default: return status.name();
        }
    }
    
    private String getSeatTypeLabel(SeatType type) {
        if (type == null) return "";
        switch (type) {
            case NORMAL: return "Thường";
            case VIP: return "VIP";
            case BED: return "Giường nằm";
            default: return type.name();
        }
    }

    private String getBusTypeLabel(BusType type, Integer seatCount) {
        if (type == null) return "";
        switch (type) {
            case SEAT_16: return "Xe ghế ngồi 16 chỗ";
            case SEAT_29: return "Xe ghế ngồi 29 chỗ";
            case SEAT_45: return "Xe ghế ngồi 45 chỗ";
            case SLEEPER_34: return "Xe giường nằm 34 chỗ";
            case SLEEPER_40: return "Xe giường nằm 40 chỗ";
            case VIP_22: return "Xe VIP 22 chỗ";
            default: return type.name() + " (" + seatCount + " chỗ)";
        }
    }
}
