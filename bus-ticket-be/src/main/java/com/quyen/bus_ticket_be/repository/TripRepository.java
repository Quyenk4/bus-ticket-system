package com.quyen.bus_ticket_be.repository;

import com.quyen.bus_ticket_be.entity.Trip;
import com.quyen.bus_ticket_be.entity.TripStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDateTime;
import java.util.Optional;
import java.util.UUID;

public interface TripRepository extends JpaRepository<Trip, UUID> {
    
    boolean existsByCode(String code);

    @EntityGraph(attributePaths = {"route", "bus", "driver"})
    Optional<Trip> findById(UUID id);

    @Query("SELECT t FROM Trip t " +
           "JOIN FETCH t.route r " +
           "JOIN FETCH t.bus b " +
           "JOIN FETCH t.driver d " +
           "WHERE (:keyword IS NULL OR LOWER(t.code) LIKE LOWER(CONCAT('%', :keyword, '%')) " +
           "      OR LOWER(r.name) LIKE LOWER(CONCAT('%', :keyword, '%')) " +
           "      OR LOWER(r.code) LIKE LOWER(CONCAT('%', :keyword, '%')) " +
           "      OR LOWER(b.licensePlate) LIKE LOWER(CONCAT('%', :keyword, '%')) " +
           "      OR LOWER(d.fullName) LIKE LOWER(CONCAT('%', :keyword, '%')) " +
           "      OR LOWER(d.phone) LIKE LOWER(CONCAT('%', :keyword, '%')) " +
           "      OR LOWER(d.code) LIKE LOWER(CONCAT('%', :keyword, '%'))) " +
           "AND (:routeId IS NULL OR r.id = :routeId) " +
           "AND (:busId IS NULL OR b.id = :busId) " +
           "AND (:driverId IS NULL OR d.id = :driverId) " +
           "AND (:status IS NULL OR t.status = :status) " +
           "AND (:active IS NULL OR t.active = :active) " +
           "AND (:dateFrom IS NULL OR t.departureTime >= :dateFrom) " +
           "AND (:dateTo IS NULL OR t.departureTime <= :dateTo) " +
           "AND (:departureStationId IS NULL OR r.departureStation.id = :departureStationId) " +
           "AND (:arrivalStationId IS NULL OR r.arrivalStation.id = :arrivalStationId) " +
           "ORDER BY t.departureTime ASC")
    Page<Trip> searchTrips(
            @Param("keyword") String keyword,
            @Param("routeId") UUID routeId,
            @Param("busId") UUID busId,
            @Param("driverId") UUID driverId,
            @Param("status") TripStatus status,
            @Param("active") Boolean active,
            @Param("dateFrom") LocalDateTime dateFrom,
            @Param("dateTo") LocalDateTime dateTo,
            @Param("departureStationId") UUID departureStationId,
            @Param("arrivalStationId") UUID arrivalStationId,
            Pageable pageable);

    @Query("SELECT t FROM Trip t " +
           "JOIN FETCH t.route r " +
           "JOIN FETCH t.bus b " +
           "JOIN FETCH r.departureStation ds " +
           "JOIN FETCH r.arrivalStation as " +
           "WHERE t.active = true " +
           "AND t.deletedAt IS NULL " +
           "AND t.status IN ('SCHEDULED', 'BOARDING') " +
           "AND (:fromLocation IS NULL OR LOWER(ds.province) LIKE LOWER(CONCAT('%', :fromLocation, '%')) OR LOWER(ds.name) LIKE LOWER(CONCAT('%', :fromLocation, '%'))) " +
           "AND (:toLocation IS NULL OR LOWER(as.province) LIKE LOWER(CONCAT('%', :toLocation, '%')) OR LOWER(as.name) LIKE LOWER(CONCAT('%', :toLocation, '%'))) " +
           "AND (:dateFrom IS NULL OR t.departureTime >= :dateFrom) " +
           "AND (:dateTo IS NULL OR t.departureTime <= :dateTo) " +
           "ORDER BY t.departureTime ASC")
    java.util.List<Trip> searchPublicTrips(
            @Param("fromLocation") String fromLocation,
            @Param("toLocation") String toLocation,
            @Param("dateFrom") LocalDateTime dateFrom,
            @Param("dateTo") LocalDateTime dateTo);

    @Query("SELECT COUNT(t) > 0 FROM Trip t " +
           "WHERE t.bus.id = :busId " +
           "AND (:tripId IS NULL OR t.id != :tripId) " +
           "AND t.active = true " +
           "AND t.status IN ('SCHEDULED', 'BOARDING', 'RUNNING') " +
           "AND t.departureTime < :arrivalTime " +
           "AND t.estimatedArrivalTime > :departureTime")
    boolean existsOverlappingBus(
            @Param("busId") UUID busId,
            @Param("tripId") UUID tripId,
            @Param("departureTime") LocalDateTime departureTime,
            @Param("arrivalTime") LocalDateTime arrivalTime);

    @Query("SELECT COUNT(t) > 0 FROM Trip t " +
           "WHERE t.driver.id = :driverId " +
           "AND (:tripId IS NULL OR t.id != :tripId) " +
           "AND t.active = true " +
           "AND t.status IN ('SCHEDULED', 'BOARDING', 'RUNNING') " +
           "AND t.departureTime < :arrivalTime " +
           "AND t.estimatedArrivalTime > :departureTime")
    boolean existsOverlappingDriver(
            @Param("driverId") UUID driverId,
            @Param("tripId") UUID tripId,
            @Param("departureTime") LocalDateTime departureTime,
            @Param("arrivalTime") LocalDateTime arrivalTime);

    @Query("SELECT t FROM Trip t JOIN FETCH t.route r JOIN FETCH t.bus b JOIN FETCH t.driver d " +
           "WHERE d.id = :driverId AND t.departureTime >= :startOfDay AND t.departureTime <= :endOfDay AND t.active = true " +
           "ORDER BY t.departureTime ASC")
    java.util.List<Trip> findByDriverIdAndDepartureTimeBetween(@Param("driverId") UUID driverId, 
                                                            @Param("startOfDay") LocalDateTime startOfDay, 
                                                            @Param("endOfDay") LocalDateTime endOfDay);

    @Query("SELECT t FROM Trip t JOIN FETCH t.route r JOIN FETCH t.bus b JOIN FETCH t.driver d " +
           "WHERE d.id = :driverId AND t.departureTime > :dateTime AND t.active = true " +
           "ORDER BY t.departureTime ASC")
    java.util.List<Trip> findByDriverIdAndDepartureTimeAfter(@Param("driverId") UUID driverId, 
                                                          @Param("dateTime") LocalDateTime dateTime);

    @Query("SELECT t FROM Trip t JOIN FETCH t.route r JOIN FETCH t.bus b JOIN FETCH t.driver d " +
           "WHERE t.departureTime >= :startOfDay AND t.departureTime <= :endOfDay AND t.active = true " +
           "ORDER BY t.departureTime ASC")
    java.util.List<Trip> findByDepartureTimeBetween(@Param("startOfDay") LocalDateTime startOfDay, 
                                                 @Param("endOfDay") LocalDateTime endOfDay);

    @Query("SELECT t FROM Trip t JOIN FETCH t.route r JOIN FETCH t.bus b JOIN FETCH t.driver d " +
           "WHERE t.departureTime > :dateTime AND t.active = true " +
           "ORDER BY t.departureTime ASC")
    java.util.List<Trip> findByDepartureTimeAfter(@Param("dateTime") LocalDateTime dateTime);

    @Query("SELECT COUNT(t) FROM Trip t WHERE t.departureTime >= :start AND t.departureTime <= :end AND t.active = true")
    long countTripsDepartingBetween(@Param("start") LocalDateTime start, @Param("end") LocalDateTime end);

    @Query("SELECT COUNT(t) FROM Trip t WHERE t.status = :status AND t.departureTime >= :start AND t.departureTime <= :end AND t.active = true")
    long countTripsDepartingByStatusBetween(@Param("status") TripStatus status, @Param("start") LocalDateTime start, @Param("end") LocalDateTime end);

    @Query("SELECT COUNT(t) FROM Trip t WHERE t.status IN ('SCHEDULED', 'BOARDING', 'RUNNING') AND t.active = true")
    long countAllActiveTrips();

    @Query("SELECT t, " +
           " (SELECT COUNT(tk) FROM Ticket tk WHERE tk.trip = t AND tk.status IN (com.quyen.bus_ticket_be.entity.TicketStatus.ISSUED, com.quyen.bus_ticket_be.entity.TicketStatus.CHECKED_IN)), " +
           " (SELECT COUNT(tk) FROM Ticket tk WHERE tk.trip = t AND tk.status = com.quyen.bus_ticket_be.entity.TicketStatus.CHECKED_IN) " +
           " FROM Trip t JOIN FETCH t.route r JOIN FETCH t.bus b " +
           " WHERE t.departureTime >= :start AND t.departureTime <= :end " +
           " AND (:status IS NULL OR t.status = :status) " +
           " ORDER BY t.departureTime ASC")
    java.util.List<Object[]> findTripReportItemsBetween(
            @Param("start") LocalDateTime start,
            @Param("end") LocalDateTime end,
            @Param("status") TripStatus status);

    @Query("SELECT r.id as routeId, SUM(b.seatCount) as totalSeats " +
           "FROM Trip t JOIN t.route r JOIN t.bus b " +
           "WHERE t.active = true AND t.status != 'CANCELLED' " +
           "AND t.departureTime >= :start AND t.departureTime <= :end " +
           "GROUP BY r.id")
    java.util.List<Object[]> sumSeatsGroupByRouteBetween(@Param("start") LocalDateTime start, @Param("end") LocalDateTime end);

    @Query("SELECT SUM(b.seatCount) FROM Trip t JOIN t.bus b WHERE t.active = true AND t.status != 'CANCELLED' AND t.departureTime >= :start AND t.departureTime <= :end")
    Long sumTotalSeatsDepartingBetween(@Param("start") LocalDateTime start, @Param("end") LocalDateTime end);
}
