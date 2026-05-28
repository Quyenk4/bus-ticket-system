package com.quyen.bus_ticket_be.repository;

import com.quyen.bus_ticket_be.entity.BusType;
import com.quyen.bus_ticket_be.entity.Fare;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.Optional;
import java.util.UUID;

public interface FareRepository extends JpaRepository<Fare, UUID> {

    boolean existsByCode(String code);

    java.util.Optional<Fare> findByCode(String code);

    boolean existsByCodeAndIdNot(String code, UUID id);

    boolean existsByRoute_IdAndBusTypeAndActiveTrue(UUID routeId, BusType busType);

    boolean existsByRoute_IdAndBusTypeAndActiveTrueAndIdNot(UUID routeId, BusType busType, UUID id);

    @EntityGraph(attributePaths = {"route", "route.departureStation", "route.arrivalStation"})
    Optional<Fare> findById(UUID id);

    @Query("SELECT f FROM Fare f " +
           "JOIN FETCH f.route r " +
           "JOIN FETCH r.departureStation ds " +
           "JOIN FETCH r.arrivalStation as " +
           "WHERE (:keyword IS NULL OR LOWER(f.code) LIKE LOWER(CONCAT('%', :keyword, '%')) " +
           "      OR LOWER(r.name) LIKE LOWER(CONCAT('%', :keyword, '%')) " +
           "      OR LOWER(r.code) LIKE LOWER(CONCAT('%', :keyword, '%'))) " +
           "AND (:routeId IS NULL OR r.id = :routeId) " +
           "AND (:busType IS NULL OR f.busType = :busType) " +
           "AND (:active IS NULL OR f.active = :active)")
    Page<Fare> searchFares(
            @Param("keyword") String keyword,
            @Param("routeId") UUID routeId,
            @Param("busType") BusType busType,
            @Param("active") Boolean active,
            Pageable pageable);

    @EntityGraph(attributePaths = {"route", "route.departureStation", "route.arrivalStation"})
    Optional<Fare> findByRoute_IdAndBusTypeAndActiveTrue(UUID routeId, BusType busType);
}
