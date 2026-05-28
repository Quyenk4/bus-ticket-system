package com.quyen.bus_ticket_be.repository;

import com.quyen.bus_ticket_be.entity.Ticket;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import jakarta.persistence.LockModeType;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface TicketRepository extends JpaRepository<Ticket, UUID>, JpaSpecificationExecutor<Ticket> {
    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("SELECT t FROM Ticket t WHERE t.code = :code")
    Optional<Ticket> findByCodeForUpdate(@Param("code") String code);
    boolean existsByCode(String code);
    boolean existsByQrCode(String qrCode);
    boolean existsByBookingSeatId(UUID bookingSeatId);
    Optional<Ticket> findByBookingSeatId(UUID bookingSeatId);
    List<Ticket> findByBookingId(UUID bookingId);
    Optional<Ticket> findByCode(String code);

    @Query("SELECT COUNT(t) FROM Ticket t WHERE t.createdAt >= :startOfDay AND t.createdAt < :endOfDay")
    long countByCreatedAtBetween(@Param("startOfDay") LocalDateTime startOfDay, @Param("endOfDay") LocalDateTime endOfDay);

    List<Ticket> findByTripIdOrderBySeatNumberAsc(UUID tripId);

    @Query("SELECT t FROM Ticket t JOIN FETCH t.tripSeat ts JOIN FETCH t.booking b " +
           "WHERE t.trip.id = :tripId " +
           "ORDER BY ts.floorNo ASC, ts.rowIndex ASC, ts.columnIndex ASC, t.seatNumber ASC")
    List<Ticket> findByTripIdSortedForManifest(@Param("tripId") UUID tripId);

    long countByTripIdAndStatus(UUID tripId, com.quyen.bus_ticket_be.entity.TicketStatus status);

    long countByTripIdAndStatusIn(UUID tripId, List<com.quyen.bus_ticket_be.entity.TicketStatus> statuses);

    @Query("SELECT COUNT(t) FROM Ticket t WHERE t.status = :status AND t.createdAt >= :start AND t.createdAt <= :end")
    long countByStatusAndCreatedAtBetween(@Param("status") com.quyen.bus_ticket_be.entity.TicketStatus status, @Param("start") LocalDateTime start, @Param("end") LocalDateTime end);

    @Query("SELECT COUNT(t) FROM Ticket t WHERE t.status = 'CHECKED_IN' AND t.checkedInAt >= :start AND t.checkedInAt <= :end")
    long countCheckedInTicketsBetween(@Param("start") LocalDateTime start, @Param("end") LocalDateTime end);

    @Query("SELECT r.id as routeId, r.name as routeName, COUNT(t) as ticketsSold " +
           "FROM Ticket t JOIN t.trip tr JOIN tr.route r " +
           "WHERE t.status IN (com.quyen.bus_ticket_be.entity.TicketStatus.ISSUED, com.quyen.bus_ticket_be.entity.TicketStatus.CHECKED_IN) " +
           "AND t.createdAt >= :start AND t.createdAt <= :end " +
           "GROUP BY r.id, r.name")
    List<Object[]> countTicketsSoldGroupByRouteBetween(@Param("start") LocalDateTime start, @Param("end") LocalDateTime end);

    @Query("SELECT COUNT(t) FROM Ticket t WHERE t.status IN (com.quyen.bus_ticket_be.entity.TicketStatus.ISSUED, com.quyen.bus_ticket_be.entity.TicketStatus.CHECKED_IN) AND t.trip.departureTime >= :start AND t.trip.departureTime <= :end AND t.trip.active = true")
    Long countBookedTicketsForTripsDepartingBetween(@Param("start") LocalDateTime start, @Param("end") LocalDateTime end);
    List<Ticket> findByBookingCustomerIdOrderByCreatedAtDesc(UUID customerId);
}
