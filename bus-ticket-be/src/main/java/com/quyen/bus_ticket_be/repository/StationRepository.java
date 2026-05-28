package com.quyen.bus_ticket_be.repository;

import com.quyen.bus_ticket_be.entity.Station;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.UUID;

@Repository
public interface StationRepository extends JpaRepository<Station, UUID> {
    
    boolean existsByCode(String code);
    
    java.util.Optional<Station> findByCode(String code);
    
    boolean existsByCodeAndIdNot(String code, UUID id);

    @Query("SELECT s FROM Station s WHERE s.active = true AND (" +
           "LOWER(s.code) LIKE LOWER(CONCAT('%', :search, '%')) OR " +
           "LOWER(s.name) LIKE LOWER(CONCAT('%', :search, '%')) OR " +
           "LOWER(s.province) LIKE LOWER(CONCAT('%', :search, '%')))")
    Page<Station> searchActiveStations(String search, Pageable pageable);

    Page<Station> findAllByActiveTrue(Pageable pageable);

    Page<Station> findAllByActive(boolean active, Pageable pageable);

    @Query("SELECT s FROM Station s WHERE " +
           "LOWER(s.code) LIKE LOWER(CONCAT('%', :search, '%')) OR " +
           "LOWER(s.name) LIKE LOWER(CONCAT('%', :search, '%')) OR " +
           "LOWER(s.province) LIKE LOWER(CONCAT('%', :search, '%'))")
    Page<Station> searchAllStations(String search, Pageable pageable);

    @Query("SELECT s FROM Station s WHERE s.active = :active AND (" +
           "LOWER(s.code) LIKE LOWER(CONCAT('%', :search, '%')) OR " +
           "LOWER(s.name) LIKE LOWER(CONCAT('%', :search, '%')) OR " +
           "LOWER(s.province) LIKE LOWER(CONCAT('%', :search, '%')))")
    Page<Station> searchStationsWithActive(String search, boolean active, Pageable pageable);
}
