package com.quyen.bus_ticket_be.service.impl;

import com.quyen.bus_ticket_be.dto.request.CustomerBookingRequest;
import com.quyen.bus_ticket_be.dto.request.CustomerVnpayCreateRequest;
import com.quyen.bus_ticket_be.dto.request.VnpayCreateRequest;
import com.quyen.bus_ticket_be.dto.response.CustomerBookingResponse;
import com.quyen.bus_ticket_be.dto.response.CustomerBookingSeatResponse;
import com.quyen.bus_ticket_be.dto.response.CustomerTripSeatResponse;
import com.quyen.bus_ticket_be.dto.response.VnpayCreateResponse;
import com.quyen.bus_ticket_be.entity.*;
import com.quyen.bus_ticket_be.exception.AppException;
import com.quyen.bus_ticket_be.exception.ErrorCode;
import com.quyen.bus_ticket_be.repository.BookingRepository;
import com.quyen.bus_ticket_be.repository.BookingSeatRepository;
import com.quyen.bus_ticket_be.repository.TripRepository;
import com.quyen.bus_ticket_be.repository.TripSeatRepository;
import com.quyen.bus_ticket_be.repository.UserRepository;
import com.quyen.bus_ticket_be.service.CustomerBookingService;
import com.quyen.bus_ticket_be.service.PaymentService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Set;
import java.util.UUID;
import java.util.regex.Pattern;
import java.util.stream.Collectors;

import com.quyen.bus_ticket_be.repository.*;
import com.quyen.bus_ticket_be.dto.response.CustomerTripSeatsDetailsResponse;
import com.quyen.bus_ticket_be.dto.response.PointResponse;
import com.quyen.bus_ticket_be.util.MapUrlHelper;

@Service
@RequiredArgsConstructor
@Slf4j
public class CustomerBookingServiceImpl implements CustomerBookingService {

    private static final Pattern PHONE_PATTERN = Pattern.compile("^(0|\\+84)[35789][0-9]{8}$");

    private final BookingRepository bookingRepository;
    private final BookingSeatRepository bookingSeatRepository;
    private final TripRepository tripRepository;
    private final TripSeatRepository tripSeatRepository;
    private final UserRepository userRepository;
    private final PaymentService paymentService;
    private final PickupPointRepository pickupPointRepository;
    private final DropoffPointRepository dropoffPointRepository;

    @Override
    @Transactional(readOnly = true)
    public CustomerTripSeatsDetailsResponse getTripSeats(UUID tripId) {
        Trip trip = tripRepository.findById(tripId)
                .orElseThrow(() -> new AppException(ErrorCode.TRIP_NOT_FOUND));
        if (!trip.isActive() || trip.getStatus() != TripStatus.SCHEDULED) {
            throw new AppException(ErrorCode.BOOKING_TRIP_NOT_AVAILABLE);
        }

        List<CustomerTripSeatResponse> seats = tripSeatRepository.findByTripIdOrderByFloorNoAscRowIndexAscColumnIndexAscSeatNumberAsc(tripId)
                .stream()
                .filter(TripSeat::isActive)
                .map(this::mapSeat)
                .collect(Collectors.toList());

        UUID departureStationId = trip.getRoute().getDepartureStation().getId();
        UUID arrivalStationId = trip.getRoute().getArrivalStation().getId();

        // 1. Fetch active pickup points
        List<PickupPoint> pickupPoints = pickupPointRepository.findByStationIdAndActiveTrueOrderByDisplayOrderAsc(departureStationId);
        List<PointResponse> pickupResponses = new ArrayList<>();
        if (pickupPoints.isEmpty()) {
            Station depStation = trip.getRoute().getDepartureStation();
            pickupResponses.add(PointResponse.builder()
                    .id(depStation.getId())
                    .stationId(depStation.getId())
                    .name(depStation.getName())
                    .address(depStation.getAddress())
                    .latitude(depStation.getLatitude())
                    .longitude(depStation.getLongitude())
                    .mapUrl(MapUrlHelper.generateGoogleMapUrl(depStation.getLatitude(), depStation.getLongitude()))
                    .displayOrder(0)
                    .active(true)
                    .build());
        } else {
            pickupResponses = pickupPoints.stream().map(p -> PointResponse.builder()
                    .id(p.getId())
                    .stationId(p.getStation().getId())
                    .name(p.getName())
                    .address(p.getAddress())
                    .latitude(p.getLatitude())
                    .longitude(p.getLongitude())
                    .mapUrl(MapUrlHelper.generateGoogleMapUrl(p.getLatitude(), p.getLongitude()))
                    .displayOrder(p.getDisplayOrder())
                    .active(p.getActive())
                    .createdAt(p.getCreatedAt())
                    .updatedAt(p.getUpdatedAt())
                    .build()
            ).collect(Collectors.toList());
        }

        // 2. Fetch active dropoff points
        List<DropoffPoint> dropoffPoints = dropoffPointRepository.findByStationIdAndActiveTrueOrderByDisplayOrderAsc(arrivalStationId);
        List<PointResponse> dropoffResponses = new ArrayList<>();
        if (dropoffPoints.isEmpty()) {
            Station arrStation = trip.getRoute().getArrivalStation();
            dropoffResponses.add(PointResponse.builder()
                    .id(arrStation.getId())
                    .stationId(arrStation.getId())
                    .name(arrStation.getName())
                    .address(arrStation.getAddress())
                    .latitude(arrStation.getLatitude())
                    .longitude(arrStation.getLongitude())
                    .mapUrl(MapUrlHelper.generateGoogleMapUrl(arrStation.getLatitude(), arrStation.getLongitude()))
                    .displayOrder(0)
                    .active(true)
                    .build());
        } else {
            dropoffResponses = dropoffPoints.stream().map(d -> PointResponse.builder()
                    .id(d.getId())
                    .stationId(d.getStation().getId())
                    .name(d.getName())
                    .address(d.getAddress())
                    .latitude(d.getLatitude())
                    .longitude(d.getLongitude())
                    .mapUrl(MapUrlHelper.generateGoogleMapUrl(d.getLatitude(), d.getLongitude()))
                    .displayOrder(d.getDisplayOrder())
                    .active(d.getActive())
                    .createdAt(d.getCreatedAt())
                    .updatedAt(d.getUpdatedAt())
                    .build()
            ).collect(Collectors.toList());
        }

        return CustomerTripSeatsDetailsResponse.builder()
                .seats(seats)
                .pickupPoints(pickupResponses)
                .dropoffPoints(dropoffResponses)
                .build();
    }

    @Override
    @Transactional
    public CustomerBookingResponse createBooking(CustomerBookingRequest request, String currentUserEmail) {
        User user = getCurrentCustomer(currentUserEmail);
        validateBookingRequest(request);

        Trip trip = tripRepository.findById(request.getTripId())
                .orElseThrow(() -> new AppException(ErrorCode.TRIP_NOT_FOUND));
        if (!trip.isActive() || trip.getStatus() != TripStatus.SCHEDULED) {
            throw new AppException(ErrorCode.BOOKING_TRIP_NOT_AVAILABLE);
        }

        List<TripSeat> seats = tripSeatRepository.findAllByIdInForUpdate(request.getTripSeatIds());
        if (seats.size() != request.getTripSeatIds().size()) {
            throw new AppException(ErrorCode.SEAT_NOT_FOUND);
        }

        BigDecimal totalAmount = BigDecimal.ZERO;
        for (TripSeat seat : seats) {
            if (!seat.getTrip().getId().equals(trip.getId())) {
                throw new AppException(ErrorCode.SEAT_NOT_BELONG_TO_TRIP);
            }
            if (!seat.isActive() || seat.getStatus() != TripSeatStatus.AVAILABLE) {
                throw new AppException(ErrorCode.SEAT_NOT_AVAILABLE);
            }
            seat.setStatus(TripSeatStatus.HOLDING);
            totalAmount = totalAmount.add(BigDecimal.valueOf(seat.getPrice()));
        }

        Booking booking = Booking.builder()
                .code(generateBookingCode())
                .trip(trip)
                .customerId(user.getId())
                .customerName(request.getCustomerName().trim())
                .customerPhone(request.getCustomerPhone().trim())
                .customerEmail(resolveCustomerEmail(request, user))
                .bookingType(BookingType.ONLINE)
                .status(BookingStatus.PENDING_PAYMENT)
                .totalAmount(totalAmount)
                .note(request.getNote())
                .expiresAt(LocalDateTime.now().plusMinutes(15))
                .build();

        Booking savedBooking = bookingRepository.save(booking);
        List<BookingSeat> bookingSeats = seats.stream()
                .map(seat -> BookingSeat.builder()
                        .booking(savedBooking)
                        .tripSeat(seat)
                        .seatNumber(seat.getSeatNumber())
                        .price(BigDecimal.valueOf(seat.getPrice()))
                        .build())
                .collect(Collectors.toList());
        bookingSeatRepository.saveAll(bookingSeats);

        savedBooking.setSeats(bookingSeats);
        return mapBooking(savedBooking);
    }

    @Override
    @Transactional
    public VnpayCreateResponse createVnpayPayment(CustomerVnpayCreateRequest request, String currentUserEmail) {
        log.info("Customer createVnpayPayment requested by email: {}, bookingId: {}", currentUserEmail, request.getBookingId());
        User user = getCurrentCustomer(currentUserEmail);
        Booking booking = bookingRepository.findById(request.getBookingId())
                .orElseThrow(() -> new AppException(ErrorCode.BOOKING_NOT_FOUND));
        if (booking.getCustomerId() == null || !booking.getCustomerId().equals(user.getId())) {
            log.warn("Access denied: booking customer ID {} does not match user ID {}", booking.getCustomerId(), user.getId());
            throw new AppException(ErrorCode.CUSTOMER_BOOKING_ACCESS_DENIED);
        }

        VnpayCreateRequest internalRequest = new VnpayCreateRequest();
        internalRequest.setBookingId(booking.getId());
        log.info("Delegating to PaymentService.createVnpayPayment for bookingId: {}", booking.getId());
        return paymentService.createVnpayPayment(internalRequest);
    }

    private User getCurrentCustomer(String email) {
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new AppException(ErrorCode.USER_NOT_FOUND));
    }

    private void validateBookingRequest(CustomerBookingRequest request) {
        if (request.getTripSeatIds() == null || request.getTripSeatIds().isEmpty()) {
            throw new AppException(ErrorCode.BOOKING_SEAT_REQUIRED);
        }
        Set<UUID> uniqueSeatIds = new HashSet<>(request.getTripSeatIds());
        if (uniqueSeatIds.size() != request.getTripSeatIds().size()) {
            throw new AppException(ErrorCode.DUPLICATE_BOOKING_SEAT);
        }
        if (request.getCustomerPhone() == null || !PHONE_PATTERN.matcher(request.getCustomerPhone().trim()).matches()) {
            throw new AppException(ErrorCode.INVALID_CUSTOMER_PHONE);
        }
    }

    private String resolveCustomerEmail(CustomerBookingRequest request, User user) {
        if (request.getCustomerEmail() != null && !request.getCustomerEmail().trim().isEmpty()) {
            return request.getCustomerEmail().trim();
        }
        return user.getEmail();
    }

    private String generateBookingCode() {
        LocalDateTime startOfDay = LocalDate.now().atStartOfDay();
        LocalDateTime endOfDay = startOfDay.plusDays(1);
        long count = bookingRepository.countByCreatedAtBetween(startOfDay, endOfDay);
        long sequence = count + 1;
        String datePart = LocalDate.now().format(DateTimeFormatter.ofPattern("yyyyMMdd"));

        String code;
        do {
            code = String.format("BOOK-%s-%04d", datePart, sequence);
            sequence++;
        } while (bookingRepository.existsByCode(code));
        return code;
    }

    private CustomerTripSeatResponse mapSeat(TripSeat seat) {
        Trip trip = seat.getTrip();
        String driverName = trip != null && trip.getDriver() != null ? trip.getDriver().getFullName() : null;
        String licensePlate = trip != null && trip.getBus() != null ? trip.getBus().getLicensePlate() : null;

        return CustomerTripSeatResponse.builder()
                .id(seat.getId())
                .seatNumber(seat.getSeatNumber())
                .floorNo(seat.getFloorNo())
                .rowIndex(seat.getRowIndex())
                .columnIndex(seat.getColumnIndex())
                .seatType(seat.getSeatType())
                .status(seat.getStatus())
                .price(seat.getPrice())
                .available(seat.getStatus() == TripSeatStatus.AVAILABLE)
                .driverName(driverName)
                .licensePlate(licensePlate)
                .build();
    }

    private CustomerBookingResponse mapBooking(Booking booking) {
        Trip trip = booking.getTrip();
        Route route = trip != null ? trip.getRoute() : null;
        List<CustomerBookingSeatResponse> seats = booking.getSeats() == null ? new ArrayList<>() :
                booking.getSeats().stream()
                        .map(seat -> CustomerBookingSeatResponse.builder()
                                .tripSeatId(seat.getTripSeat() != null ? seat.getTripSeat().getId() : null)
                                .seatNumber(seat.getSeatNumber())
                                .price(seat.getPrice())
                                .build())
                        .collect(Collectors.toList());

        return CustomerBookingResponse.builder()
                .id(booking.getId())
                .code(booking.getCode())
                .tripId(trip != null ? trip.getId() : null)
                .tripCode(trip != null ? trip.getCode() : null)
                .routeName(route != null ? route.getName() : null)
                .departureStationName(route != null && route.getDepartureStation() != null ? route.getDepartureStation().getName() : null)
                .arrivalStationName(route != null && route.getArrivalStation() != null ? route.getArrivalStation().getName() : null)
                .busName(trip != null && trip.getBus() != null ? trip.getBus().getName() : null)
                .departureTime(trip != null ? trip.getDepartureTime() : null)
                .estimatedArrivalTime(trip != null ? trip.getEstimatedArrivalTime() : null)
                .customerName(booking.getCustomerName())
                .customerPhone(booking.getCustomerPhone())
                .customerEmail(booking.getCustomerEmail())
                .status(booking.getStatus())
                .totalAmount(booking.getTotalAmount())
                .expiresAt(booking.getExpiresAt())
                .seats(seats)
                .build();
    }
}
