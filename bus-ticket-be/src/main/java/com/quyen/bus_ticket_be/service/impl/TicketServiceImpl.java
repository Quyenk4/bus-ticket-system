package com.quyen.bus_ticket_be.service.impl;

import com.quyen.bus_ticket_be.dto.response.GenerateTicketsResponse;
import com.quyen.bus_ticket_be.dto.response.TicketResponse;
import com.quyen.bus_ticket_be.entity.*;
import com.quyen.bus_ticket_be.exception.AppException;
import com.quyen.bus_ticket_be.exception.ErrorCode;
import com.quyen.bus_ticket_be.repository.*;
import com.quyen.bus_ticket_be.service.TicketService;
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
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
public class TicketServiceImpl implements TicketService {

    private final TicketRepository ticketRepository;
    private final BookingRepository bookingRepository;
    private final BookingSeatRepository bookingSeatRepository;
    private final TripSeatRepository tripSeatRepository;

    @Override
    @Transactional(readOnly = true)
    public Page<TicketResponse> getTickets(int page, int size, String keyword, UUID bookingId, UUID tripId,
                                            TicketStatus status, String customerPhone,
                                            LocalDateTime departureDateFrom, LocalDateTime departureDateTo) {
        
        // Default sort: issuedAt DESC, fallback: createdAt DESC
        Pageable pageable = PageRequest.of(page, size, Sort.by(
            Sort.Order.desc("issuedAt"),
            Sort.Order.desc("createdAt")
        ));

        Specification<Ticket> spec = (root, query, criteriaBuilder) -> {
            List<Predicate> predicates = new ArrayList<>();

            if (keyword != null && !keyword.trim().isEmpty()) {
                String kw = "%" + keyword.trim().toLowerCase() + "%";
                Predicate codeMatch = criteriaBuilder.like(criteriaBuilder.lower(root.get("code")), kw);
                Predicate bookingCodeMatch = criteriaBuilder.like(criteriaBuilder.lower(root.get("booking").get("code")), kw);
                Predicate passengerNameMatch = criteriaBuilder.like(criteriaBuilder.lower(root.get("passengerName")), kw);
                Predicate passengerPhoneMatch = criteriaBuilder.like(criteriaBuilder.lower(root.get("passengerPhone")), kw);
                Predicate seatNumberMatch = criteriaBuilder.like(criteriaBuilder.lower(root.get("seatNumber")), kw);
                predicates.add(criteriaBuilder.or(codeMatch, bookingCodeMatch, passengerNameMatch, passengerPhoneMatch, seatNumberMatch));
            }

            if (bookingId != null) {
                predicates.add(criteriaBuilder.equal(root.get("booking").get("id"), bookingId));
            }

            if (tripId != null) {
                predicates.add(criteriaBuilder.equal(root.get("trip").get("id"), tripId));
            }

            if (status != null) {
                predicates.add(criteriaBuilder.equal(root.get("status"), status));
            }

            if (customerPhone != null && !customerPhone.trim().isEmpty()) {
                predicates.add(criteriaBuilder.like(root.get("passengerPhone"), "%" + customerPhone.trim() + "%"));
            }

            if (departureDateFrom != null) {
                predicates.add(criteriaBuilder.greaterThanOrEqualTo(root.get("trip").get("departureTime"), departureDateFrom));
            }

            if (departureDateTo != null) {
                predicates.add(criteriaBuilder.lessThanOrEqualTo(root.get("trip").get("departureTime"), departureDateTo));
            }

            return criteriaBuilder.and(predicates.toArray(new Predicate[0]));
        };

        return ticketRepository.findAll(spec, pageable).map(this::mapToResponse);
    }

    @Override
    @Transactional(readOnly = true)
    public TicketResponse getTicketById(UUID id) {
        Ticket ticket = ticketRepository.findById(id)
                .orElseThrow(() -> new AppException(ErrorCode.TICKET_NOT_FOUND));
        return mapToResponse(ticket);
    }

    @Override
    @Transactional(readOnly = true)
    public List<TicketResponse> getTicketsByBooking(UUID bookingId) {
        return ticketRepository.findByBookingId(bookingId).stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public TicketResponse getTicketByCode(String code) {
        Ticket ticket = ticketRepository.findByCode(code)
                .orElseThrow(() -> new AppException(ErrorCode.TICKET_NOT_FOUND));
        return mapToResponse(ticket);
    }

    @Override
    @Transactional
    public GenerateTicketsResponse generateTicketsForBooking(UUID bookingId) {
        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new AppException(ErrorCode.BOOKING_NOT_FOUND));

        // Validation Rule: Booking must be PAID
        if (booking.getStatus() != BookingStatus.PAID) {
            throw new AppException(ErrorCode.TICKET_GENERATION_NOT_ALLOWED);
        }

        List<BookingSeat> seats = bookingSeatRepository.findByBookingId(bookingId);
        if (seats.isEmpty()) {
            throw new AppException(ErrorCode.BOOKING_SEAT_REQUIRED);
        }

        List<Ticket> tickets = new ArrayList<>();
        int generatedCount = 0;

        for (BookingSeat bs : seats) {
            // Idempotency: If ticket already exists for booking seat, skip creation and reuse existing
            Optional<Ticket> existingTicket = ticketRepository.findByBookingSeatId(bs.getId());

            if (existingTicket.isPresent()) {
                tickets.add(existingTicket.get());
                continue;
            }

            // Retry-Safe Code Generation
            String ticketCode = generateUniqueTicketCode();

            // QR Code formulation
            String qrCode = String.format("TICKET:%s:%s:%s:%s",
                    ticketCode,
                    booking.getCode(),
                    booking.getTrip() != null ? booking.getTrip().getCode() : "UNKNOWN",
                    bs.getSeatNumber()
            );

            Ticket ticket = Ticket.builder()
                    .code(ticketCode)
                    .qrCode(qrCode)
                    .booking(booking)
                    .bookingSeat(bs)
                    .trip(booking.getTrip())
                    .tripSeat(bs.getTripSeat())
                    .passengerName(booking.getCustomerName())
                    .passengerPhone(booking.getCustomerPhone())
                    .seatNumber(bs.getSeatNumber())
                    .price(bs.getPrice())
                    .status(TicketStatus.ISSUED)
                    .issuedAt(LocalDateTime.now())
                    .build();

            Ticket savedTicket = ticketRepository.save(ticket);
            tickets.add(savedTicket);
            generatedCount++;
        }

        List<TicketResponse> responses = tickets.stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());

        return GenerateTicketsResponse.builder()
                .bookingId(booking.getId())
                .bookingCode(booking.getCode())
                .generatedCount(generatedCount)
                .tickets(responses)
                .build();
    }

    @Override
    @Transactional
    public TicketResponse checkInTicket(UUID id) {
        Ticket ticket = ticketRepository.findById(id)
                .orElseThrow(() -> new AppException(ErrorCode.TICKET_NOT_FOUND));

        if (ticket.getStatus() == TicketStatus.CHECKED_IN) {
            throw new AppException(ErrorCode.TICKET_ALREADY_CHECKED_IN);
        }

        if (ticket.getStatus() == TicketStatus.CANCELLED) {
            throw new AppException(ErrorCode.TICKET_CANNOT_CHECK_IN);
        }

        Trip trip = ticket.getTrip();
        if (trip == null) {
            throw new AppException(ErrorCode.TRIP_NOT_FOUND);
        }

        // Validate Trip status before check-in is allowed
        if (trip.getStatus() != TripStatus.BOARDING && trip.getStatus() != TripStatus.RUNNING) {
            throw new AppException(ErrorCode.TICKET_CHECK_IN_NOT_ALLOWED_BY_TRIP_STATUS);
        }

        // Enforce check-in time safety check (must not be too early, within 120 minutes of departure)
        LocalDateTime now = LocalDateTime.now();
        if (now.isBefore(trip.getDepartureTime().minusMinutes(120))) {
            throw new AppException(ErrorCode.TICKET_CHECK_IN_TOO_EARLY);
        }

        ticket.setStatus(TicketStatus.CHECKED_IN);
        ticket.setCheckedInAt(now);

        return mapToResponse(ticketRepository.save(ticket));
    }

    @Override
    @Transactional
    public TicketResponse cancelTicket(UUID id) {
        Ticket ticket = ticketRepository.findById(id)
                .orElseThrow(() -> new AppException(ErrorCode.TICKET_NOT_FOUND));

        // Allowed only if status = ISSUED
        if (ticket.getStatus() != TicketStatus.ISSUED) {
            throw new AppException(ErrorCode.TICKET_CANNOT_CANCEL);
        }

        Trip trip = ticket.getTrip();
        if (trip != null && trip.getStatus() == TripStatus.COMPLETED) {
            throw new AppException(ErrorCode.TICKET_CANNOT_CANCEL, "Không thể hủy vé của chuyến xe đã hoàn thành.");
        }

        ticket.setStatus(TicketStatus.CANCELLED);
        ticket.setCancelledAt(LocalDateTime.now());
        Ticket savedTicket = ticketRepository.save(ticket);

        // Release the seat back to AVAILABLE
        TripSeat tripSeat = ticket.getTripSeat();
        if (tripSeat != null) {
            tripSeat.setStatus(TripSeatStatus.AVAILABLE);
            tripSeatRepository.save(tripSeat);
        }

        // Recalculate Booking Status
        Booking booking = ticket.getBooking();
        if (booking != null) {
            List<Ticket> ticketsInBooking = ticketRepository.findByBookingId(booking.getId());
            long totalTickets = ticketsInBooking.size();
            long cancelledCount = ticketsInBooking.stream()
                    .filter(t -> t.getId().equals(ticket.getId()) || t.getStatus() == TicketStatus.CANCELLED)
                    .count();

            if (cancelledCount == totalTickets) {
                booking.setStatus(BookingStatus.CANCELLED);
            } else {
                booking.setStatus(BookingStatus.PARTIALLY_CANCELLED);
            }
            bookingRepository.save(booking);
        }

        return mapToResponse(savedTicket);
    }

    private String generateUniqueTicketCode() {
        LocalDateTime startOfDay = LocalDate.now().atStartOfDay();
        LocalDateTime endOfDay = startOfDay.plusDays(1);
        long count = ticketRepository.countByCreatedAtBetween(startOfDay, endOfDay);
        long sequence = count + 1;
        String datePart = LocalDate.now().format(DateTimeFormatter.ofPattern("yyyyMMdd"));

        String ticketCode;
        do {
            ticketCode = String.format("TICKET-%s-%04d", datePart, sequence);
            sequence++;
        } while (ticketRepository.existsByCode(ticketCode));

        return ticketCode;
    }

    private TicketResponse mapToResponse(Ticket ticket) {
        Booking booking = ticket.getBooking();
        Trip trip = ticket.getTrip();
        
        return TicketResponse.builder()
                .id(ticket.getId())
                .code(ticket.getCode())
                .qrCode(ticket.getQrCode())
                .bookingId(booking != null ? booking.getId() : null)
                .bookingCode(booking != null ? booking.getCode() : null)
                .bookingSeatId(ticket.getBookingSeat() != null ? ticket.getBookingSeat().getId() : null)
                .tripSeatId(ticket.getTripSeat() != null ? ticket.getTripSeat().getId() : null)
                .tripId(trip != null ? trip.getId() : null)
                .tripCode(trip != null ? trip.getCode() : null)
                .routeName(trip != null && trip.getRoute() != null ? trip.getRoute().getName() : null)
                .busName(trip != null && trip.getBus() != null ? trip.getBus().getName() : null)
                .licensePlate(trip != null && trip.getBus() != null ? trip.getBus().getLicensePlate() : null)
                .driverName(trip != null && trip.getDriver() != null ? trip.getDriver().getFullName() : null)
                .departureTime(trip != null ? trip.getDepartureTime() : null)
                .estimatedArrivalTime(trip != null ? trip.getEstimatedArrivalTime() : null)
                .passengerName(ticket.getPassengerName())
                .passengerPhone(ticket.getPassengerPhone())
                .seatNumber(ticket.getSeatNumber())
                .price(ticket.getPrice())
                .status(ticket.getStatus())
                .statusLabel(mapStatusLabel(ticket.getStatus()))
                .issuedAt(ticket.getIssuedAt())
                .checkedInAt(ticket.getCheckedInAt())
                .cancelledAt(ticket.getCancelledAt())
                .createdAt(ticket.getCreatedAt())
                .updatedAt(ticket.getUpdatedAt())
                .build();
    }

    private String mapStatusLabel(TicketStatus status) {
        if (status == null) return null;
        switch (status) {
            case ISSUED: return "Đã phát hành";
            case CHECKED_IN: return "Đã check-in";
            case CANCELLED: return "Đã hủy";
            default: return status.name();
        }
    }
}
