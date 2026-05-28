package com.quyen.bus_ticket_be.repository;

import com.quyen.bus_ticket_be.entity.Bus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import org.springframework.data.repository.query.Param;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface BusRepository extends JpaRepository<Bus, UUID> {
    
    boolean existsByCodeAndDeletedAtIsNull(String code);
    
    Optional<Bus> findByCodeAndDeletedAtIsNull(String code);
    
    boolean existsByCodeAndIdNotAndDeletedAtIsNull(String code, UUID id);
    
    boolean existsByLicensePlateAndDeletedAtIsNull(String licensePlate);
    
    boolean existsByLicensePlateAndIdNotAndDeletedAtIsNull(String licensePlate, UUID id);

    Optional<Bus> findByIdAndDeletedAtIsNull(UUID id);

    @Query("SELECT b FROM Bus b WHERE " +
           "(:active IS NULL OR b.active = :active) AND " +
           "(:busType IS NULL OR b.busType = :busType) AND " +
           "(:keyword IS NULL OR :keyword = '' OR " +
           "LOWER(b.code) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
           "LOWER(b.name) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
           "LOWER(b.licensePlate) LIKE LOWER(CONCAT('%', :keyword, '%')))")
    Page<Bus> searchBuses(
            @Param("keyword") String keyword, 
            @Param("active") Boolean active, 
            @Param("busType") com.quyen.bus_ticket_be.entity.BusType busType, 
            Pageable pageable);
}
