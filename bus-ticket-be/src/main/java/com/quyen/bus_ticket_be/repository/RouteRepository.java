package com.quyen.bus_ticket_be.repository;

import com.quyen.bus_ticket_be.entity.Route;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.Optional;
import java.util.UUID;

@Repository
public interface RouteRepository extends JpaRepository<Route, UUID> {

    @EntityGraph(attributePaths = {"departureStation", "arrivalStation"})
    Optional<Route> findWithStationsById(UUID id);

    boolean existsByCode(String code);
    
    Optional<Route> findByCode(String code);

    boolean existsByCodeAndIdNot(String code, UUID id);

    @EntityGraph(attributePaths = {"departureStation", "arrivalStation"})
    @Query("SELECT r FROM Route r " +
           "JOIN r.departureStation d " +
           "JOIN r.arrivalStation a " +
           "WHERE (:active IS NULL OR r.active = :active) " +
           "AND (:departureStationId IS NULL OR r.departureStation.id = :departureStationId) " +
           "AND (:arrivalStationId IS NULL OR r.arrivalStation.id = :arrivalStationId) " +
           "AND (:keyword IS NULL OR :keyword = '' OR " +
           "     LOWER(r.code) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
           "     LOWER(r.name) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
           "     LOWER(d.name) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
           "     LOWER(d.code) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
           "     LOWER(d.province) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
           "     LOWER(a.name) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
           "     LOWER(a.code) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
           "     LOWER(a.province) LIKE LOWER(CONCAT('%', :keyword, '%')))")
    Page<Route> searchRoutes(
        @Param("keyword") String keyword,
        @Param("departureStationId") UUID departureStationId,
        @Param("arrivalStationId") UUID arrivalStationId,
        @Param("active") Boolean active,
        Pageable pageable
    );
}
