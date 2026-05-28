package com.quyen.bus_ticket_be.service.impl;

import com.quyen.bus_ticket_be.dto.request.BookingRequest;
import com.quyen.bus_ticket_be.dto.response.BookingResponse;
import com.quyen.bus_ticket_be.dto.response.BookingSeatResponse;
import com.quyen.bus_ticket_be.entity.*;
import com.quyen.bus_ticket_be.exception.AppException;
import com.quyen.bus_ticket_be.exception.ErrorCode;
import com.quyen.bus_ticket_be.dto.request.CounterPaymentRequest;
import com.quyen.bus_ticket_be.repository.BookingRepository;
import com.quyen.bus_ticket_be.repository.BookingSeatRepository;
import com.quyen.bus_ticket_be.repository.TripRepository;
import com.quyen.bus_ticket_be.repository.TripSeatRepository;
import com.quyen.bus_ticket_be.service.BookingService;
import com.quyen.bus_ticket_be.service.PaymentService;
import jakarta.persistence.criteria.Predicate;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.*;
import java.util.regex.Pattern;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
public class BookingServiceImpl implements BookingService {

    private final BookingRepository bookingRepository;
    private final BookingSeatRepository bookingSeatRepository;
    private final TripRepository tripRepository;
    private final TripSeatRepository tripSeatRepository;
    private final PaymentService paymentService;

    private static final Pattern PHONE_PATTERN = Pattern.compile("^(0|\\+84)[3|5|7|8|9][0-9]{8}$");

    @Override
    @Transactional(readOnly = true)
    public Page<BookingResponse> getBookings(int page, int size, String keyword, UUID tripId, BookingStatus status, BookingType bookingType, String customerPhone, LocalDateTime createdDateFrom, LocalDateTime createdDateTo) {
        Pageable pageable = PageRequest.of(page, size, Sort.by(Sort.Direction.DESC, "createdAt"));

        Specification<Booking> spec = (root, query, criteriaBuilder) -> {
            List<Predicate> predicates = new ArrayList<>();

            if (keyword != null && !keyword.trim().isEmpty()) {
                String kw = "%" + keyword.trim().toLowerCase() + "%";
                Predicate codeMatch = criteriaBuilder.like(criteriaBuilder.lower(root.get("code")), kw);
                Predicate nameMatch = criteriaBuilder.like(criteriaBuilder.lower(root.get("customerName")), kw);
                Predicate phoneMatch = criteriaBuilder.like(criteriaBuilder.lower(root.get("customerPhone")), kw);
                Predicate tripCodeMatch = criteriaBuilder.like(criteriaBuilder.lower(root.get("trip").get("code")), kw);
                predicates.add(criteriaBuilder.or(codeMatch, nameMatch, phoneMatch, tripCodeMatch));
            }

            if (tripId != null) {
                predicates.add(criteriaBuilder.equal(root.get("trip").get("id"), tripId));
            }

            if (status != null) {
                predicates.add(criteriaBuilder.equal(root.get("status"), status));
            }

            if (bookingType != null) {
                predicates.add(criteriaBuilder.equal(root.get("bookingType"), bookingType));
            }

            if (customerPhone != null && !customerPhone.trim().isEmpty()) {
                predicates.add(criteriaBuilder.like(root.get("customerPhone"), "%" + customerPhone.trim() + "%"));
            }

            if (createdDateFrom != null) {
                predicates.add(criteriaBuilder.greaterThanOrEqualTo(root.get("createdAt"), createdDateFrom));
            }

            if (createdDateTo != null) {
                predicates.add(criteriaBuilder.lessThanOrEqualTo(root.get("createdAt"), createdDateTo));
            }

            return criteriaBuilder.and(predicates.toArray(new Predicate[0]));
        };

        return bookingRepository.findAll(spec, pageable).map(this::mapToResponse);
    }

    @Override
    @Transactional(readOnly = true)
    public BookingResponse getBookingById(UUID id) {
        Booking booking = bookingRepository.findById(id)
                .orElseThrow(() -> new AppException(ErrorCode.BOOKING_NOT_FOUND));
        return mapToResponse(booking);
    }

    @Override
    @Transactional
    public BookingResponse createBooking(BookingRequest request) {
        // 1. Validation
        if (request.getBookingType() == BookingType.ONLINE) {
            if (request.getCustomerPhone() == null || request.getCustomerPhone().trim().isEmpty()) {
                throw new AppException(ErrorCode.BOOKING_SEAT_REQUIRED); // Or another error, reuse bad request logic
            }
        }
        
        if (request.getCustomerPhone() != null && !request.getCustomerPhone().trim().isEmpty()) {
            if (!PHONE_PATTERN.matcher(request.getCustomerPhone()).matches()) {
                throw new RuntimeException("Số điện thoại không hợp lệ");
            }
        }

        // Validate duplicates in request
        Set<UUID> uniqueSeatIds = new HashSet<>(request.getTripSeatIds());
        if (uniqueSeatIds.size() != request.getTripSeatIds().size()) {
            throw new RuntimeException("Danh sách ghế bị trùng lặp");
        }

        Trip trip = tripRepository.findById(request.getTripId())
                .orElseThrow(() -> new AppException(ErrorCode.TRIP_NOT_FOUND));

        if (!trip.isActive()) {
            throw new AppException(ErrorCode.BOOKING_TRIP_NOT_AVAILABLE);
        }

        if (trip.getStatus() != TripStatus.SCHEDULED) {
            throw new AppException(ErrorCode.BOOKING_TRIP_NOT_AVAILABLE);
        }

        // 2. Lock Seats
        List<TripSeat> seats = tripSeatRepository.findAllByIdInForUpdate(request.getTripSeatIds());
        if (seats.size() != request.getTripSeatIds().size()) {
            throw new AppException(ErrorCode.SEAT_NOT_FOUND);
        }

        BigDecimal totalAmount = BigDecimal.ZERO;
        
        for (TripSeat seat : seats) {
            if (!seat.getTrip().getId().equals(trip.getId())) {
                throw new AppException(ErrorCode.SEAT_NOT_BELONG_TO_TRIP);
            }
            if (seat.getStatus() != TripSeatStatus.AVAILABLE) {
                throw new AppException(ErrorCode.SEAT_NOT_AVAILABLE);
            }
            seat.setStatus(TripSeatStatus.HOLDING);
            totalAmount = totalAmount.add(BigDecimal.valueOf(seat.getPrice()));
        }

        // 3. Generate Code
        String bookingCode = generateBookingCode();

        // 4. Create Booking
        Booking booking = Booking.builder()
                .code(bookingCode)
                .trip(trip)
                .customerName(request.getCustomerName())
                .customerPhone(request.getCustomerPhone())
                .customerEmail(request.getCustomerEmail())
                .bookingType(request.getBookingType())
                .status(BookingStatus.PENDING_PAYMENT)
                .totalAmount(totalAmount)
                .note(request.getNote())
                .expiresAt(LocalDateTime.now().plusMinutes(15))
                .build();

        Booking savedBooking = bookingRepository.save(booking);

        // 5. Create BookingSeats
        List<BookingSeat> bookingSeats = seats.stream().map(seat -> BookingSeat.builder()
                .booking(savedBooking)
                .tripSeat(seat)
                .seatNumber(seat.getSeatNumber())
                .price(BigDecimal.valueOf(seat.getPrice()))
                .build()
        ).collect(Collectors.toList());

        bookingSeatRepository.saveAll(bookingSeats);

        // Map and return
        savedBooking.setSeats(bookingSeats);
        return mapToResponse(savedBooking);
    }

    @Override
    @Transactional
    public BookingResponse cancelBooking(UUID id) {
        Booking booking = bookingRepository.findById(id)
                .orElseThrow(() -> new AppException(ErrorCode.BOOKING_NOT_FOUND));

        if (booking.getStatus() != BookingStatus.PENDING_PAYMENT) {
            throw new AppException(ErrorCode.BOOKING_CANNOT_BE_CANCELLED);
        }

        releaseHoldingSeats(booking.getId());

        booking.setStatus(BookingStatus.CANCELLED);
        return mapToResponse(bookingRepository.save(booking));
    }

    @Override
    @Transactional
    public BookingResponse expireBooking(UUID id) {
        Booking booking = bookingRepository.findById(id)
                .orElseThrow(() -> new AppException(ErrorCode.BOOKING_NOT_FOUND));

        if (booking.getStatus() != BookingStatus.PENDING_PAYMENT) {
            throw new AppException(ErrorCode.BOOKING_CANNOT_BE_EXPIRED);
        }

        releaseHoldingSeats(booking.getId());

        booking.setStatus(BookingStatus.EXPIRED);
        return mapToResponse(bookingRepository.save(booking));
    }

    /**
     * @deprecated Use PaymentService.confirmCounterPayment instead after BT-PAYMENT-001
     */
    @Override
    @Transactional
    @Deprecated
    public BookingResponse markPaid(UUID id) {
        Booking booking = bookingRepository.findById(id)
                .orElseThrow(() -> new AppException(ErrorCode.BOOKING_NOT_FOUND));

        CounterPaymentRequest request = new CounterPaymentRequest();
        request.setBookingId(booking.getId());
        request.setMethod(PaymentMethod.CASH);
        request.setAmount(booking.getTotalAmount());
        request.setNote("Hệ thống tự động kích hoạt thanh toán qua legacy mark-paid");

        paymentService.confirmCounterPayment(request);

        // Reload the booking to get its latest state
        Booking updatedBooking = bookingRepository.findById(booking.getId())
                .orElseThrow(() -> new AppException(ErrorCode.BOOKING_NOT_FOUND));
        return mapToResponse(updatedBooking);
    }

    private void releaseHoldingSeats(UUID bookingId) {
        List<BookingSeat> bookingSeats = bookingSeatRepository.findByBookingId(bookingId);
        for (BookingSeat bs : bookingSeats) {
            TripSeat ts = bs.getTripSeat();
            if (ts.getStatus() == TripSeatStatus.HOLDING) {
                ts.setStatus(TripSeatStatus.AVAILABLE);
                tripSeatRepository.save(ts);
            }
        }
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

    private BookingResponse mapToResponse(Booking booking) {
        Trip trip = booking.getTrip();
        List<BookingSeatResponse> seatResponses = booking.getSeats() == null ? new ArrayList<>() :
                booking.getSeats().stream().map(bs -> BookingSeatResponse.builder()
                        .id(bs.getId())
                        .tripSeatId(bs.getTripSeat() != null ? bs.getTripSeat().getId() : null)
                        .seatNumber(bs.getSeatNumber())
                        .price(bs.getPrice())
                        .build()
                ).collect(Collectors.toList());

        return BookingResponse.builder()
                .id(booking.getId())
                .code(booking.getCode())
                .tripId(trip != null ? trip.getId() : null)
                .tripCode(trip != null ? trip.getCode() : null)
                .routeName(trip != null && trip.getRoute() != null ? trip.getRoute().getName() : null)
                .busName(trip != null && trip.getBus() != null ? trip.getBus().getName() : null)
                .licensePlate(trip != null && trip.getBus() != null ? trip.getBus().getLicensePlate() : null)
                .busLicensePlate(trip != null && trip.getBus() != null ? trip.getBus().getLicensePlate() : null)
                .driverName(trip != null && trip.getDriver() != null ? trip.getDriver().getFullName() : null)
                .departureTime(trip != null ? trip.getDepartureTime() : null)
                .estimatedArrivalTime(trip != null ? trip.getEstimatedArrivalTime() : null)
                .customerName(booking.getCustomerName())
                .customerPhone(booking.getCustomerPhone())
                .customerEmail(booking.getCustomerEmail())
                .bookingType(booking.getBookingType())
                .bookingTypeLabel(booking.getBookingType() != null ? booking.getBookingType().name() : null)
                .status(booking.getStatus())
                .statusLabel(booking.getStatus() != null ? booking.getStatus().name() : null)
                .totalAmount(booking.getTotalAmount())
                .note(booking.getNote())
                .expiresAt(booking.getExpiresAt())
                .createdAt(booking.getCreatedAt())
                .updatedAt(booking.getUpdatedAt())
                .seats(seatResponses)
                .totalSeats(trip != null && trip.getBus() != null ? trip.getBus().getSeatCount() : 0)
                .build();
    }
}
