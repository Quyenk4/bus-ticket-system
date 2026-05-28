package com.quyen.bus_ticket_be.repository;

import com.quyen.bus_ticket_be.entity.Payment;
import com.quyen.bus_ticket_be.entity.PaymentStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

public interface PaymentRepository extends JpaRepository<Payment, UUID>, JpaSpecificationExecutor<Payment> {

    boolean existsByCode(String code);
    
    java.util.Optional<Payment> findByCode(String code);

    @Query("SELECT COUNT(p) FROM Payment p WHERE p.createdAt >= :startOfDay AND p.createdAt < :endOfDay")
    long countByCreatedAtBetween(@Param("startOfDay") LocalDateTime startOfDay, @Param("endOfDay") LocalDateTime endOfDay);

    boolean existsByBookingIdAndStatus(UUID bookingId, PaymentStatus status);

    List<Payment> findByBookingId(UUID bookingId);

    @Query("SELECT SUM(p.amount) FROM Payment p WHERE p.status = 'SUCCESS' AND p.paidAt >= :start AND p.paidAt <= :end")
    BigDecimal sumSuccessPaymentsAmountBetween(@Param("start") LocalDateTime start, @Param("end") LocalDateTime end);

    @Query("SELECT COUNT(p) FROM Payment p WHERE p.status = 'SUCCESS' AND p.paidAt >= :start AND p.paidAt <= :end")
    long countSuccessPaymentsBetween(@Param("start") LocalDateTime start, @Param("end") LocalDateTime end);

    @Query("SELECT p.paidAt as paidAt, p.amount as amount, r.name as routeName " +
           "FROM Payment p JOIN p.booking b JOIN b.trip t JOIN t.route r " +
           "WHERE p.status = 'SUCCESS' AND p.paidAt >= :start AND p.paidAt <= :end")
    List<Object[]> findSuccessPaymentsProjectionBetween(@Param("start") LocalDateTime start, @Param("end") LocalDateTime end);

    @Query("SELECT r.id as routeId, r.name as routeName, SUM(p.amount) as revenue " +
           "FROM Payment p JOIN p.booking b JOIN b.trip t JOIN t.route r " +
           "WHERE p.status = 'SUCCESS' AND p.paidAt >= :start AND p.paidAt <= :end " +
           "GROUP BY r.id, r.name")
    List<Object[]> sumRevenueGroupByRouteBetween(@Param("start") LocalDateTime start, @Param("end") LocalDateTime end);
}
