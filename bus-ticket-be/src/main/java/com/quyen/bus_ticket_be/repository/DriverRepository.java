package com.quyen.bus_ticket_be.repository;

import com.quyen.bus_ticket_be.entity.Driver;
import com.quyen.bus_ticket_be.entity.LicenseClass;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;


@Repository
public interface DriverRepository extends JpaRepository<Driver, UUID> {

    @Query("SELECT d FROM Driver d WHERE " +
           "(:active IS NULL OR d.active = :active) AND " +
           "(:available IS NULL OR d.available = :available) AND " +
           "(:licenseClass IS NULL OR d.licenseClass = :licenseClass) AND " +
           "(:keyword IS NULL OR :keyword = '' OR " +
           "LOWER(d.code) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
           "LOWER(d.fullName) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
           "LOWER(d.phone) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
           "LOWER(d.licenseNumber) LIKE LOWER(CONCAT('%', :keyword, '%')))")
    Page<Driver> searchDrivers(
            @Param("keyword") String keyword, 
            @Param("active") Boolean active, 
            @Param("available") Boolean available,
            @Param("licenseClass") LicenseClass licenseClass, 
            Pageable pageable);

    boolean existsByCodeAndDeletedAtIsNull(String code);
    
    Optional<Driver> findByCodeAndDeletedAtIsNull(String code);
    boolean existsByCodeAndIdNotAndDeletedAtIsNull(String code, UUID id);
    
    boolean existsByPhoneAndDeletedAtIsNull(String phone);
    boolean existsByPhoneAndIdNotAndDeletedAtIsNull(String phone, UUID id);
    
    boolean existsByEmailAndDeletedAtIsNull(String email);
    boolean existsByEmailAndIdNotAndDeletedAtIsNull(String email, UUID id);
    
    boolean existsByNationalIdAndDeletedAtIsNull(String nationalId);
    boolean existsByNationalIdAndIdNotAndDeletedAtIsNull(String nationalId, UUID id);
    
    boolean existsByLicenseNumberAndDeletedAtIsNull(String licenseNumber);
    boolean existsByLicenseNumberAndIdNotAndDeletedAtIsNull(String licenseNumber, UUID id);

    Optional<Driver> findByEmailAndDeletedAtIsNull(String email);

    /**
     * Returns active drivers that are NOT yet linked to any user account.
     * Used by UserController.getAvailableDrivers().
     */
    @Query("SELECT d FROM Driver d WHERE d.deletedAt IS NULL AND d.active = true " +
           "AND d.id NOT IN (SELECT u.driver.id FROM User u WHERE u.driver IS NOT NULL)")
    List<Driver> findAvailableForLinking();
}

