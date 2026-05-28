package com.quyen.bus_ticket_be.repository;

import com.quyen.bus_ticket_be.entity.StaffPosition;
import com.quyen.bus_ticket_be.entity.StaffProfile;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.Optional;
import java.util.UUID;

public interface StaffProfileRepository extends JpaRepository<StaffProfile, UUID> {

    boolean existsByStaffCodeAndDeletedAtIsNull(String staffCode);
    
    boolean existsByStaffCodeAndIdNotAndDeletedAtIsNull(String staffCode, UUID id);

    boolean existsByPhoneAndDeletedAtIsNull(String phone);
    
    boolean existsByPhoneAndIdNotAndDeletedAtIsNull(String phone, UUID id);

    boolean existsByUserIdAndDeletedAtIsNull(UUID userId);
    
    boolean existsByUserIdAndIdNotAndDeletedAtIsNull(UUID userId, UUID id);

    Optional<StaffProfile> findByIdAndDeletedAtIsNull(UUID id);

    Optional<StaffProfile> findByUserIdAndDeletedAtIsNull(UUID userId);

    @Query(value = "SELECT sp FROM StaffProfile sp LEFT JOIN FETCH sp.user u " +
            "WHERE sp.deletedAt IS NULL " +
            "AND (:keyword IS NULL OR :keyword = '' " +
            "  OR LOWER(sp.staffCode) LIKE LOWER(CONCAT('%', :keyword, '%')) " +
            "  OR LOWER(sp.fullName) LIKE LOWER(CONCAT('%', :keyword, '%')) " +
            "  OR LOWER(sp.phone) LIKE LOWER(CONCAT('%', :keyword, '%')) " +
            "  OR LOWER(sp.email) LIKE LOWER(CONCAT('%', :keyword, '%')) " +
            "  OR LOWER(u.email) LIKE LOWER(CONCAT('%', :keyword, '%'))) " +
            "AND (:position IS NULL OR sp.position = :position) " +
            "AND (:active IS NULL OR sp.active = :active)",
            countQuery = "SELECT COUNT(sp) FROM StaffProfile sp LEFT JOIN sp.user u " +
                    "WHERE sp.deletedAt IS NULL " +
                    "AND (:keyword IS NULL OR :keyword = '' " +
                    "  OR LOWER(sp.staffCode) LIKE LOWER(CONCAT('%', :keyword, '%')) " +
                    "  OR LOWER(sp.fullName) LIKE LOWER(CONCAT('%', :keyword, '%')) " +
                    "  OR LOWER(sp.phone) LIKE LOWER(CONCAT('%', :keyword, '%')) " +
                    "  OR LOWER(sp.email) LIKE LOWER(CONCAT('%', :keyword, '%')) " +
                    "  OR LOWER(u.email) LIKE LOWER(CONCAT('%', :keyword, '%'))) " +
                    "AND (:position IS NULL OR sp.position = :position) " +
                    "AND (:active IS NULL OR sp.active = :active)")
    Page<StaffProfile> searchStaffProfiles(
            @Param("keyword") String keyword,
            @Param("position") StaffPosition position,
            @Param("active") Boolean active,
            Pageable pageable);

    @Query("SELECT COUNT(sp) FROM StaffProfile sp")
    long countAllRaw();
}
