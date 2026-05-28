package com.quyen.bus_ticket_be.repository;

import com.quyen.bus_ticket_be.entity.User;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.Optional;
import java.util.UUID;

public interface UserRepository extends JpaRepository<User, UUID>, JpaSpecificationExecutor<User> {
    Optional<User> findByEmail(String email);
    boolean existsByEmail(String email);

    /** Check if any user (other than the given id) already links to this driverId */
    boolean existsByDriverId(UUID driverId);
    boolean existsByDriverIdAndIdNot(UUID driverId, UUID id);
}
