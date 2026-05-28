package com.quyen.bus_ticket_be.service.impl;

import com.quyen.bus_ticket_be.dto.response.CheckInPreviewResponse;
import com.quyen.bus_ticket_be.dto.response.CheckInResponse;
import com.quyen.bus_ticket_be.dto.response.TicketCheckInLogResponse;
import com.quyen.bus_ticket_be.entity.*;
import com.quyen.bus_ticket_be.exception.AppException;
import com.quyen.bus_ticket_be.exception.ErrorCode;
import com.quyen.bus_ticket_be.repository.TicketCheckInLogRepository;
import com.quyen.bus_ticket_be.repository.TicketRepository;
import com.quyen.bus_ticket_be.repository.UserRepository;
import com.quyen.bus_ticket_be.service.CheckInService;
import jakarta.persistence.criteria.Predicate;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
@Slf4j
public class CheckInServiceImpl implements CheckInService {

    private final TicketRepository ticketRepository;
    private final TicketCheckInLogRepository ticketCheckInLogRepository;
    private final UserRepository userRepository;

    @Override
    @Transactional(readOnly = true)
    public CheckInPreviewResponse previewByQrPayload(String qrPayload) {
        String ticketCode = parseTicketCodeFromQrPayload(qrPayload);
        Ticket ticket = ticketRepository.findByCode(ticketCode)
                .orElseThrow(() -> new AppException(ErrorCode.CHECK_IN_TICKET_NOT_FOUND));
        return mapToPreviewResponse(ticket);
    }

    @Override
    @Transactional
    public CheckInResponse confirmByQrPayload(String qrPayload) {
        String ticketCode = null;
        try {
            ticketCode = parseTicketCodeFromQrPayload(qrPayload);
            // Required pessimistic write lock to prevent race conditions (double check-in)
            Ticket ticket = ticketRepository.findByCodeForUpdate(ticketCode)
                    .orElseThrow(() -> new AppException(ErrorCode.CHECK_IN_TICKET_NOT_FOUND));

            validateCheckInAllowed(ticket);

            ticket.setStatus(TicketStatus.CHECKED_IN);
            ticket.setCheckedInAt(LocalDateTime.now());
            Ticket savedTicket = ticketRepository.save(ticket);

            String message = "Soát vé qua mã QR thành công";
            createLog(savedTicket, ticketCode, qrPayload, CheckInResult.SUCCESS, message);

            return mapToCheckInResponse(savedTicket, CheckInResult.SUCCESS, message);
        } catch (AppException e) {
            createLog(null, ticketCode, qrPayload, CheckInResult.FAILED, e.getErrorCode().getMessage());
            throw e;
        } catch (Exception e) {
            createLog(null, ticketCode, qrPayload, CheckInResult.FAILED, "Lỗi hệ thống bất ngờ: " + e.getMessage());
            throw e;
        }
    }

    @Override
    @Transactional
    public CheckInResponse confirmByTicketCode(String ticketCode) {
        try {
            if (ticketCode == null || ticketCode.trim().isEmpty()) {
                throw new AppException(ErrorCode.INVALID_QR_PAYLOAD);
            }
            String trimmedCode = ticketCode.trim();
            // Required pessimistic write lock to prevent race conditions (double check-in)
            Ticket ticket = ticketRepository.findByCodeForUpdate(trimmedCode)
                    .orElseThrow(() -> new AppException(ErrorCode.CHECK_IN_TICKET_NOT_FOUND));

            validateCheckInAllowed(ticket);

            ticket.setStatus(TicketStatus.CHECKED_IN);
            ticket.setCheckedInAt(LocalDateTime.now());
            Ticket savedTicket = ticketRepository.save(ticket);

            String message = "Soát vé qua mã thủ công thành công";
            createLog(savedTicket, trimmedCode, null, CheckInResult.SUCCESS, message);

            return mapToCheckInResponse(savedTicket, CheckInResult.SUCCESS, message);
        } catch (AppException e) {
            createLog(null, ticketCode, null, CheckInResult.FAILED, e.getErrorCode().getMessage());
            throw e;
        } catch (Exception e) {
            createLog(null, ticketCode, null, CheckInResult.FAILED, "Lỗi hệ thống bất ngờ: " + e.getMessage());
            throw e;
        }
    }

    @Override
    @Transactional(readOnly = true)
    public Page<TicketCheckInLogResponse> getLogs(int page, int size, String keyword, CheckInResult result,
                                                 String ticketCode, LocalDateTime checkedDateFrom, LocalDateTime checkedDateTo) {
        Pageable pageable = PageRequest.of(page, size, Sort.by(Sort.Direction.DESC, "checkedInAt"));

        Specification<TicketCheckInLog> spec = (root, query, cb) -> {
            List<Predicate> predicates = new ArrayList<>();

            if (keyword != null && !keyword.trim().isEmpty()) {
                String kw = "%" + keyword.trim().toLowerCase() + "%";
                Predicate codeMatch = cb.like(cb.lower(root.get("ticketCode")), kw);
                Predicate tripCodeMatch = cb.like(cb.lower(root.get("tripCode")), kw);
                Predicate seatNumberMatch = cb.like(cb.lower(root.get("seatNumber")), kw);
                Predicate messageMatch = cb.like(cb.lower(root.get("message")), kw);
                Predicate nameMatch = cb.like(cb.lower(root.get("checkedInByName")), kw);
                predicates.add(cb.or(codeMatch, tripCodeMatch, seatNumberMatch, messageMatch, nameMatch));
            }

            if (result != null) {
                predicates.add(cb.equal(root.get("result"), result));
            }

            if (ticketCode != null && !ticketCode.trim().isEmpty()) {
                predicates.add(cb.equal(root.get("ticketCode"), ticketCode.trim()));
            }

            if (checkedDateFrom != null) {
                predicates.add(cb.greaterThanOrEqualTo(root.get("checkedInAt"), checkedDateFrom));
            }

            if (checkedDateTo != null) {
                predicates.add(cb.lessThanOrEqualTo(root.get("checkedInAt"), checkedDateTo));
            }

            return cb.and(predicates.toArray(new Predicate[0]));
        };

        return ticketCheckInLogRepository.findAll(spec, pageable).map(this::mapToLogResponse);
    }

    // Helper Parsing & Validation
    private String parseTicketCodeFromQrPayload(String qrPayload) {
        if (qrPayload == null || qrPayload.trim().isEmpty()) {
            throw new AppException(ErrorCode.INVALID_QR_PAYLOAD);
        }
        if (!qrPayload.startsWith("TICKET:")) {
            throw new AppException(ErrorCode.INVALID_QR_PAYLOAD);
        }
        String[] parts = qrPayload.split(":");
        if (parts.length < 2) {
            throw new AppException(ErrorCode.INVALID_QR_PAYLOAD);
        }
        String ticketCode = parts[1];
        if (ticketCode == null || ticketCode.trim().isEmpty()) {
            throw new AppException(ErrorCode.INVALID_QR_PAYLOAD);
        }
        return ticketCode;
    }

    private void validateCheckInAllowed(Ticket ticket) {
        if (ticket.getStatus() == TicketStatus.CHECKED_IN) {
            throw new AppException(ErrorCode.CHECK_IN_ALREADY_DONE);
        }
        if (ticket.getStatus() == TicketStatus.CANCELLED) {
            throw new AppException(ErrorCode.CHECK_IN_TICKET_CANCELLED);
        }
        if (ticket.getStatus() != TicketStatus.ISSUED) {
            throw new AppException(ErrorCode.CHECK_IN_NOT_ALLOWED);
        }

        Trip trip = ticket.getTrip();
        if (trip == null) {
            throw new AppException(ErrorCode.TRIP_NOT_FOUND);
        }

        // Allow check-in only when Trip status is BOARDING or RUNNING
        if (trip.getStatus() != TripStatus.BOARDING && trip.getStatus() != TripStatus.RUNNING) {
            throw new AppException(ErrorCode.CHECK_IN_TRIP_NOT_ALLOWED);
        }
    }

    private User getCurrentUser() {
        try {
            var authentication = SecurityContextHolder.getContext().getAuthentication();
            if (authentication != null && authentication.isAuthenticated() &&
                    !(authentication instanceof org.springframework.security.authentication.AnonymousAuthenticationToken)) {
                String email = authentication.getName();
                return userRepository.findByEmail(email).orElse(null);
            }
        } catch (Exception e) {
            log.warn("Failed to retrieve current user from security context", e);
        }
        return null;
    }

    private String getCurrentUserRole() {
        try {
            var authentication = SecurityContextHolder.getContext().getAuthentication();
            if (authentication != null && authentication.isAuthenticated() &&
                    !(authentication instanceof org.springframework.security.authentication.AnonymousAuthenticationToken)) {
                return authentication.getAuthorities().stream()
                        .map(GrantedAuthority::getAuthority)
                        .findFirst()
                        .orElse(null);
            }
        } catch (Exception e) {
            log.warn("Failed to retrieve current user role from security context", e);
        }
        return null;
    }

    private void createLog(Ticket ticket, String ticketCode, String qrPayload, CheckInResult result, String message) {
        User currentUser = getCurrentUser();
        String currentRole = getCurrentUserRole();
        
        TicketCheckInLog logEntry = TicketCheckInLog.builder()
                .ticket(ticket)
                .ticketCode(ticketCode != null ? ticketCode : (ticket != null ? ticket.getCode() : null))
                .tripCode(ticket != null && ticket.getTrip() != null ? ticket.getTrip().getCode() : null)
                .seatNumber(ticket != null ? ticket.getSeatNumber() : null)
                .qrPayload(qrPayload)
                .result(result)
                .message(message)
                .checkedInByUserId(currentUser != null ? currentUser.getId() : null)
                .checkedInByName(currentUser != null ? currentUser.getFullName() : null)
                .checkedInByRole(currentRole)
                .checkedInAt(LocalDateTime.now())
                .build();
        ticketCheckInLogRepository.save(logEntry);
    }

    // Mapper Helpers
    private CheckInPreviewResponse mapToPreviewResponse(Ticket ticket) {
        Booking booking = ticket.getBooking();
        Trip trip = ticket.getTrip();
        return CheckInPreviewResponse.builder()
                .ticketId(ticket.getId())
                .ticketCode(ticket.getCode())
                .bookingCode(booking != null ? booking.getCode() : null)
                .tripCode(trip != null ? trip.getCode() : null)
                .routeName(trip != null && trip.getRoute() != null ? trip.getRoute().getName() : null)
                .passengerName(ticket.getPassengerName())
                .passengerPhone(ticket.getPassengerPhone())
                .seatNumber(ticket.getSeatNumber())
                .status(ticket.getStatus())
                .statusLabel(ticket.getStatus() == TicketStatus.ISSUED ? "Đã phát hành" :
                            ticket.getStatus() == TicketStatus.CHECKED_IN ? "Đã check-in" : "Đã hủy")
                .departureTime(trip != null ? trip.getDepartureTime() : null)
                .estimatedArrivalTime(trip != null ? trip.getEstimatedArrivalTime() : null)
                .build();
    }

    private CheckInResponse mapToCheckInResponse(Ticket ticket, CheckInResult result, String message) {
        return CheckInResponse.builder()
                .ticketId(ticket.getId())
                .ticketCode(ticket.getCode())
                .bookingCode(ticket.getBooking() != null ? ticket.getBooking().getCode() : null)
                .tripCode(ticket.getTrip() != null ? ticket.getTrip().getCode() : null)
                .routeName(ticket.getTrip() != null && ticket.getTrip().getRoute() != null ? ticket.getTrip().getRoute().getName() : null)
                .passengerName(ticket.getPassengerName())
                .passengerPhone(ticket.getPassengerPhone())
                .seatNumber(ticket.getSeatNumber())
                .status(ticket.getStatus())
                .checkedInAt(ticket.getCheckedInAt())
                .result(result)
                .message(message)
                .build();
    }

    private TicketCheckInLogResponse mapToLogResponse(TicketCheckInLog logEntry) {
        return TicketCheckInLogResponse.builder()
                .id(logEntry.getId())
                .ticketId(logEntry.getTicket() != null ? logEntry.getTicket().getId() : null)
                .ticketCode(logEntry.getTicketCode())
                .tripCode(logEntry.getTripCode())
                .seatNumber(logEntry.getSeatNumber())
                .qrPayload(logEntry.getQrPayload())
                .result(logEntry.getResult())
                .message(logEntry.getMessage())
                .checkedInByUserId(logEntry.getCheckedInByUserId())
                .checkedInByName(logEntry.getCheckedInByName())
                .checkedInByRole(logEntry.getCheckedInByRole())
                .checkedInAt(logEntry.getCheckedInAt())
                .createdAt(logEntry.getCreatedAt())
                .build();
    }
}
