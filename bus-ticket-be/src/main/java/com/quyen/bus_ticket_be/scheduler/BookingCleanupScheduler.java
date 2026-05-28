package com.quyen.bus_ticket_be.scheduler;

import com.quyen.bus_ticket_be.entity.Booking;
import com.quyen.bus_ticket_be.entity.BookingSeat;
import com.quyen.bus_ticket_be.entity.BookingStatus;
import com.quyen.bus_ticket_be.entity.TripSeat;
import com.quyen.bus_ticket_be.entity.TripSeatStatus;
import com.quyen.bus_ticket_be.repository.BookingRepository;
import com.quyen.bus_ticket_be.repository.BookingSeatRepository;
import com.quyen.bus_ticket_be.repository.TripSeatRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Component
@RequiredArgsConstructor
@Slf4j
public class BookingCleanupScheduler {

    private final BookingRepository bookingRepository;
    private final BookingSeatRepository bookingSeatRepository;
    private final TripSeatRepository tripSeatRepository;

    @Scheduled(cron = "0 */1 * * * *")
    @Transactional
    public void cleanupExpiredBookings() {
        log.info("Starting automatic cleanup of expired bookings...");
        LocalDateTime now = LocalDateTime.now();
        List<Booking> expiredBookings = bookingRepository.findExpiredBookings(now);
        
        if (expiredBookings.isEmpty()) {
            log.info("No expired pending bookings found.");
            return;
        }

        log.info("Found {} expired pending bookings to process.", expiredBookings.size());
        
        for (Booking booking : expiredBookings) {
            try {
                // Idempotency & Safety guard: only touch PENDING_PAYMENT
                if (booking.getStatus() != BookingStatus.PENDING_PAYMENT) {
                    continue;
                }

                List<BookingSeat> bookingSeats = bookingSeatRepository.findByBookingId(booking.getId());
                int releasedSeatsCount = 0;
                
                for (BookingSeat bs : bookingSeats) {
                    TripSeat ts = bs.getTripSeat();
                    if (ts != null) {
                        // Only release seats that are HELD/HOLDING. Do not touch BOOKED or BLOCKED
                        if (ts.getStatus() == TripSeatStatus.HOLDING) {
                            ts.setStatus(TripSeatStatus.AVAILABLE);
                            tripSeatRepository.save(ts);
                            releasedSeatsCount++;
                        }
                    }
                }

                booking.setStatus(BookingStatus.EXPIRED);
                bookingRepository.save(booking);
                
                log.info("Expired Booking ID: {}, Code: {}. Released {} seats.", 
                        booking.getId(), booking.getCode(), releasedSeatsCount);
            } catch (Exception e) {
                log.error("Failed to expire booking ID: {} - Error: {}", booking.getId(), e.getMessage(), e);
            }
        }
        log.info("Cleanup of expired bookings completed successfully.");
    }
}
