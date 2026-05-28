package com.quyen.bus_ticket_be.service.impl;

import com.quyen.bus_ticket_be.dto.response.CustomerTicketDetailResponse;
import com.quyen.bus_ticket_be.dto.response.CustomerTicketListResponse;
import com.quyen.bus_ticket_be.entity.*;
import com.quyen.bus_ticket_be.repository.*;
import com.quyen.bus_ticket_be.exception.AppException;
import com.quyen.bus_ticket_be.exception.ErrorCode;
import com.quyen.bus_ticket_be.service.CustomerTicketService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
public class CustomerTicketServiceImpl implements CustomerTicketService {

    private final TicketRepository ticketRepository;
    private final UserRepository userRepository;
    private final PaymentRepository paymentRepository;

    @Override
    @Transactional(readOnly = true)
    public List<CustomerTicketListResponse> getMyTickets(String currentUserEmail) {
        User user = getUserByEmail(currentUserEmail);
        List<Ticket> tickets = ticketRepository.findByBookingCustomerIdOrderByCreatedAtDesc(user.getId());
        return tickets.stream()
                .map(this::mapToListResponse)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public CustomerTicketDetailResponse getMyTicketDetail(UUID ticketId, String currentUserEmail) {
        User user = getUserByEmail(currentUserEmail);
        Ticket ticket = ticketRepository.findById(ticketId)
                .orElseThrow(() -> new AppException(ErrorCode.TICKET_NOT_FOUND));

        // Ownership check: must match customerId
        if (ticket.getBooking() == null || !user.getId().equals(ticket.getBooking().getCustomerId())) {
            throw new AppException(ErrorCode.UNAUTHORIZED);
        }

        return mapToDetailResponse(ticket);
    }

    private User getUserByEmail(String email) {
        if (email == null || email.trim().isEmpty()) {
            throw new AppException(ErrorCode.UNAUTHORIZED);
        }
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new AppException(ErrorCode.UNAUTHORIZED));
    }

    private boolean isTicketCancellable(Ticket ticket) {
        if (ticket == null) return false;
        if (ticket.getStatus() != TicketStatus.ISSUED) return false;
        if (ticket.getBooking() == null || ticket.getBooking().getStatus() != BookingStatus.PAID) return false;
        if (ticket.getTrip() == null || ticket.getTrip().getDepartureTime() == null) return false;
        
        LocalDateTime now = LocalDateTime.now();
        LocalDateTime departureTime = ticket.getTrip().getDepartureTime();
        
        return departureTime.minusHours(2).isAfter(now);
    }

    @Override
    @Transactional
    public void cancelTicket(UUID ticketId, String currentUserEmail) {
        log.info("Starting ticket cancellation request. Ticket ID: {}, Customer: {}", ticketId, currentUserEmail);
        try {
            User user = getUserByEmail(currentUserEmail);
            Ticket ticket = ticketRepository.findById(ticketId)
                    .orElseThrow(() -> new AppException(ErrorCode.TICKET_NOT_FOUND, "Không tìm thấy vé xe."));

            UUID bookingId = ticket.getBooking() != null ? ticket.getBooking().getId() : null;
            UUID tripSeatId = ticket.getTripSeat() != null ? ticket.getTripSeat().getId() : null;
            
            log.info("Found ticket metadata. Ticket Code: {}, Status: {}, Booking ID: {}, Trip Seat ID: {}", 
                     ticket.getCode(), ticket.getStatus(), bookingId, tripSeatId);

            // 1. Ownership check: must belong to current customer
            if (ticket.getBooking() == null || !user.getId().equals(ticket.getBooking().getCustomerId())) {
                log.warn("Ownership check failed. Authenticated customer ID: {}, Booking customer ID: {}", 
                         user.getId(), ticket.getBooking() != null ? ticket.getBooking().getCustomerId() : null);
                throw new AppException(ErrorCode.UNAUTHORIZED, "Bạn không có quyền hủy vé xe này.");
            }

            // 2. ticketStatus must be ISSUED (ACTIVE/VALID)
            if (ticket.getStatus() == TicketStatus.CANCELLED) {
                throw new AppException(ErrorCode.TICKET_CANNOT_CANCEL, "Vé đã bị hủy trước đó.");
            }
            if (ticket.getStatus() == TicketStatus.CHECKED_IN) {
                throw new AppException(ErrorCode.TICKET_CANNOT_CANCEL, "Vé đã được soát/check-in lên xe, không thể hủy.");
            }
            if (ticket.getStatus() != TicketStatus.ISSUED) {
                throw new AppException(ErrorCode.TICKET_CANNOT_CANCEL, "Chỉ có thể hủy vé ở trạng thái mới phát hành (ISSUED).");
            }

            // 3. booking/payment must be PAID/SUCCESS
            Booking booking = ticket.getBooking();
            log.info("Checking booking status. Booking Code: {}, Current Status: {}", booking.getCode(), booking.getStatus());
            if (booking.getStatus() != BookingStatus.PAID) {
                throw new AppException(ErrorCode.TICKET_CANNOT_CANCEL, "Chỉ có thể hủy vé đã thanh toán thành công.");
            }

            // 4. trip departureTime must be in the future and cancel at least 2 hours before departure
            LocalDateTime now = LocalDateTime.now();
            LocalDateTime departureTime = ticket.getTrip().getDepartureTime();
            if (departureTime.isBefore(now)) {
                throw new AppException(ErrorCode.TICKET_CANNOT_CANCEL, "Chuyến xe đã khởi hành, không thể hủy vé.");
            }
            if (departureTime.minusHours(2).isBefore(now)) {
                throw new AppException(ErrorCode.TICKET_CANNOT_CANCEL, "Hủy vé thất bại. Hạn hủy vé trễ nhất phải trước giờ khởi hành 2 tiếng.");
            }

            // 5. Cancel ticket
            ticket.setStatus(TicketStatus.CANCELLED);
            ticket.setCancelledAt(now);
            ticketRepository.save(ticket);

            // 6. Release seat by setting associated TripSeat.status to AVAILABLE
            TripSeat tripSeat = ticket.getTripSeat();
            if (tripSeat != null) {
                log.info("Releasing trip seat. Seat ID: {}, Current Status: {}", tripSeat.getId(), tripSeat.getStatus());
                tripSeat.setStatus(TripSeatStatus.AVAILABLE);
            }

            // 7. Booking status logic
            List<Ticket> ticketsInBooking = ticketRepository.findByBookingId(booking.getId());
            long totalTickets = ticketsInBooking.size();
            long cancelledCount = ticketsInBooking.stream()
                    .filter(t -> t.getStatus() == TicketStatus.CANCELLED)
                    .count();

            log.info("Recalculating booking status. Total tickets: {}, Cancelled count: {}", totalTickets, cancelledCount);
            if (cancelledCount == totalTickets) {
                booking.setStatus(BookingStatus.CANCELLED);
            } else {
                booking.setStatus(BookingStatus.PARTIALLY_CANCELLED);
            }

            // 8. Payment note/refund note
            try {
                List<Payment> payments = paymentRepository.findByBookingId(booking.getId());
                for (Payment payment : payments) {
                    if (payment.getStatus() == PaymentStatus.SUCCESS) {
                        log.info("Setting payment note. Payment ID: {}, Current Status: {}", payment.getId(), payment.getStatus());
                        payment.setNote("PENDING_MANUAL_REFUND");
                    }
                }
            } catch (Exception payEx) {
                log.warn("Non-blocking error updating payment note: {}", payEx.getMessage());
            }

            // Force JPA to flush all dirty states to DB within the try-catch block!
            ticketRepository.flush();
            log.info("Ticket cancellation transaction flushed successfully to database.");

        } catch (AppException appEx) {
            log.warn("Business rule validation failed for ticket cancellation: {}", appEx.getMessage());
            throw appEx;
        } catch (Exception e) {
            log.error("UNEXPECTED DATABASE/SYSTEM ERROR during ticket cancellation: {}", e.getMessage(), e);
            throw new AppException(ErrorCode.TICKET_CANNOT_CANCEL, 
                    "Hệ thống gặp lỗi khi hủy vé. Vui lòng kiểm tra lại ràng buộc dữ liệu hoặc liên hệ quản trị viên.");
        }
    }

    private CustomerTicketListResponse mapToListResponse(Ticket ticket) {
        return CustomerTicketListResponse.builder()
                .ticketId(ticket.getId())
                .ticketCode(ticket.getCode())
                .bookingCode(ticket.getBooking() != null ? ticket.getBooking().getCode() : null)
                .tripCode(ticket.getTrip() != null ? ticket.getTrip().getCode() : null)
                .routeName(ticket.getTrip() != null && ticket.getTrip().getRoute() != null ? ticket.getTrip().getRoute().getName() : null)
                .departureStationName(ticket.getTrip() != null && ticket.getTrip().getRoute() != null && ticket.getTrip().getRoute().getDepartureStation() != null ? ticket.getTrip().getRoute().getDepartureStation().getName() : null)
                .arrivalStationName(ticket.getTrip() != null && ticket.getTrip().getRoute() != null && ticket.getTrip().getRoute().getArrivalStation() != null ? ticket.getTrip().getRoute().getArrivalStation().getName() : null)
                .departureTime(ticket.getTrip() != null ? ticket.getTrip().getDepartureTime() : null)
                .seatNumber(ticket.getSeatNumber())
                .ticketStatus(ticket.getStatus())
                .paymentStatus(ticket.getBooking() != null && ticket.getBooking().getStatus() != null ? ticket.getBooking().getStatus().name() : null)
                .price(ticket.getPrice())
                .cancellable(isTicketCancellable(ticket))
                .build();
    }

    private CustomerTicketDetailResponse mapToDetailResponse(Ticket ticket) {
        String qr = ticket.getQrCode();
        if (qr == null || qr.trim().isEmpty()) {
            qr = ticket.getCode();
        }

        String busTypeName = null;
        String licensePlate = null;
        String driverName = null;

        if (ticket.getTrip() != null) {
            if (ticket.getTrip().getBus() != null) {
                licensePlate = ticket.getTrip().getBus().getLicensePlate();
                if (ticket.getTrip().getBus().getBusType() != null) {
                    busTypeName = ticket.getTrip().getBus().getBusType().name();
                }
            }
            if (ticket.getTrip().getDriver() != null) {
                driverName = ticket.getTrip().getDriver().getFullName();
            }
        }

        return CustomerTicketDetailResponse.builder()
                .ticketId(ticket.getId())
                .ticketCode(ticket.getCode())
                .bookingCode(ticket.getBooking() != null ? ticket.getBooking().getCode() : null)
                .passengerName(ticket.getPassengerName())
                .passengerPhone(ticket.getPassengerPhone())
                .passengerEmail(ticket.getBooking() != null ? ticket.getBooking().getCustomerEmail() : null)
                .routeName(ticket.getTrip() != null && ticket.getTrip().getRoute() != null ? ticket.getTrip().getRoute().getName() : null)
                .departureStationName(ticket.getTrip() != null && ticket.getTrip().getRoute() != null && ticket.getTrip().getRoute().getDepartureStation() != null ? ticket.getTrip().getRoute().getDepartureStation().getName() : null)
                .arrivalStationName(ticket.getTrip() != null && ticket.getTrip().getRoute() != null && ticket.getTrip().getRoute().getArrivalStation() != null ? ticket.getTrip().getRoute().getArrivalStation().getName() : null)
                .departureTime(ticket.getTrip() != null ? ticket.getTrip().getDepartureTime() : null)
                .estimatedArrivalTime(ticket.getTrip() != null ? ticket.getTrip().getEstimatedArrivalTime() : null)
                .seatNumber(ticket.getSeatNumber())
                .busType(busTypeName)
                .licensePlate(licensePlate)
                .driverName(driverName != null ? driverName : "Đang cập nhật")
                .pickupPointName(ticket.getTrip() != null && ticket.getTrip().getRoute() != null && ticket.getTrip().getRoute().getDepartureStation() != null ? ticket.getTrip().getRoute().getDepartureStation().getName() : null)
                .pickupPointAddress(ticket.getTrip() != null && ticket.getTrip().getRoute() != null && ticket.getTrip().getRoute().getDepartureStation() != null ? ticket.getTrip().getRoute().getDepartureStation().getAddress() : null)
                .dropoffPointName(ticket.getTrip() != null && ticket.getTrip().getRoute() != null && ticket.getTrip().getRoute().getArrivalStation() != null ? ticket.getTrip().getRoute().getArrivalStation().getName() : null)
                .dropoffPointAddress(ticket.getTrip() != null && ticket.getTrip().getRoute() != null && ticket.getTrip().getRoute().getArrivalStation() != null ? ticket.getTrip().getRoute().getArrivalStation().getAddress() : null)
                .ticketStatus(ticket.getStatus())
                .paymentStatus(ticket.getBooking() != null && ticket.getBooking().getStatus() != null ? ticket.getBooking().getStatus().name() : null)
                .price(ticket.getPrice())
                .qrCodeData(qr)
                .createdAt(ticket.getCreatedAt())
                .cancellable(isTicketCancellable(ticket))
                .build();
    }
}
