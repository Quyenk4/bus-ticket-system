package com.quyen.bus_ticket_be.service.impl;

import com.quyen.bus_ticket_be.dto.request.UserCreateRequest;
import com.quyen.bus_ticket_be.dto.request.UserUpdateRequest;
import com.quyen.bus_ticket_be.dto.response.*;
import com.quyen.bus_ticket_be.entity.*;
import com.quyen.bus_ticket_be.exception.AppException;
import com.quyen.bus_ticket_be.exception.ErrorCode;
import com.quyen.bus_ticket_be.repository.*;
import com.quyen.bus_ticket_be.service.UserService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.criteria.Predicate;
import java.util.*;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
public class UserServiceImpl implements UserService {

    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final DriverRepository driverRepository;
    private final BookingRepository bookingRepository;
    private final PasswordEncoder passwordEncoder;

    private static final String DEFAULT_RESET_PASSWORD = "123456";

    @Override
    @Transactional(readOnly = true)
    public Page<UserResponse> getAll(String keyword, String role, Boolean active, Pageable pageable) {
        Specification<User> spec = (root, query, cb) -> {
            List<Predicate> predicates = new ArrayList<>();

            if (keyword != null && !keyword.isBlank()) {
                String like = "%" + keyword.toLowerCase() + "%";
                Predicate emailLike = cb.like(cb.lower(root.get("email")), like);
                Predicate nameLike  = cb.like(cb.lower(root.get("fullName")), like);
                Predicate phoneLike = cb.like(cb.lower(root.get("phone")), like);
                predicates.add(cb.or(emailLike, nameLike, phoneLike));
            }

            if (active != null) {
                predicates.add(cb.equal(root.get("isActive"), active));
            }

            if (role != null && !role.isBlank()) {
                // Filter by role name via join
                var rolesJoin = root.join("roles");
                predicates.add(cb.equal(rolesJoin.get("name"), role));
            }

            return cb.and(predicates.toArray(new Predicate[0]));
        };

        return userRepository.findAll(spec, pageable).map(this::mapToUserResponse);
    }

    @Override
    @Transactional(readOnly = true)
    public UserDetailResponse getById(UUID id) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new AppException(ErrorCode.USER_NOT_FOUND));

        long bookingCount = bookingRepository.countByCustomerId(id);

        return mapToUserDetailResponse(user, bookingCount);
    }

    @Override
    @Transactional
    public UserResponse create(UserCreateRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new AppException(ErrorCode.USER_EMAIL_ALREADY_EXISTS);
        }

        String roleName = request.getRole() != null ? request.getRole() : "CUSTOMER";
        Role role = roleRepository.findByName(roleName)
                .orElseThrow(() -> new RuntimeException("Role not found: " + roleName));

        // If DRIVER role, validate driver linkage
        Driver driver = null;
        if ("DRIVER".equals(roleName)) {
            if (request.getDriverId() == null) {
                throw new AppException(ErrorCode.DRIVER_PROFILE_REQUIRED);
            }
            driver = driverRepository.findById(request.getDriverId())
                    .orElseThrow(() -> new AppException(ErrorCode.DRIVER_NOT_FOUND));
            // Check if driver is already linked
            if (userRepository.existsByDriverId(driver.getId())) {
                throw new AppException(ErrorCode.DRIVER_ALREADY_LINKED);
            }
        }

        User user = User.builder()
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .fullName(request.getFullName())
                .phone(request.getPhone())
                .isActive(request.getActive() != null ? request.getActive() : true)
                .roles(new HashSet<>(Set.of(role)))
                .driver(driver)
                .build();

        User saved = userRepository.save(user);
        log.info("Created user: {} with role: {}", saved.getEmail(), roleName);
        return mapToUserResponse(saved);
    }

    @Override
    @Transactional
    public UserResponse update(UUID id, UserUpdateRequest request) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new AppException(ErrorCode.USER_NOT_FOUND));

        user.setFullName(request.getFullName());
        if (request.getPhone() != null) {
            user.setPhone(request.getPhone());
        }

        // Handle role change if requested
        if (request.getRole() != null && !request.getRole().isBlank()) {
            String currentRole = user.getRoles().stream().map(Role::getName).findFirst().orElse("CUSTOMER");
            if (!currentRole.equals(request.getRole())) {
                Role newRole = roleRepository.findByName(request.getRole())
                        .orElseThrow(() -> new RuntimeException("Role not found: " + request.getRole()));
                user.getRoles().clear();
                user.getRoles().add(newRole);

                // Handle driver linkage for DRIVER role
                if ("DRIVER".equals(request.getRole())) {
                    if (request.getDriverId() == null) {
                        throw new AppException(ErrorCode.DRIVER_PROFILE_REQUIRED);
                    }
                    Driver driver = driverRepository.findById(request.getDriverId())
                            .orElseThrow(() -> new AppException(ErrorCode.DRIVER_NOT_FOUND));
                    if (userRepository.existsByDriverIdAndIdNot(driver.getId(), id)) {
                        throw new AppException(ErrorCode.DRIVER_ALREADY_LINKED);
                    }
                    user.setDriver(driver);
                } else {
                    // Clear driver link when changing away from DRIVER
                    user.setDriver(null);
                }
            }
        }

        if (request.getActive() != null) {
            user.setActive(request.getActive());
        }

        User saved = userRepository.save(user);
        return mapToUserResponse(saved);
    }

    @Override
    @Transactional
    public UserStatusResponse updateStatus(UUID id, boolean active) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new AppException(ErrorCode.USER_NOT_FOUND));

        user.setActive(active);
        userRepository.save(user);

        String message = active ? "Tài khoản đã được kích hoạt" : "Tài khoản đã bị khóa";
        return UserStatusResponse.builder()
                .userId(id)
                .active(active)
                .message(message)
                .build();
    }

    @Override
    @Transactional
    public ResetPasswordResponse resetPassword(UUID id) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new AppException(ErrorCode.USER_NOT_FOUND));

        user.setPassword(passwordEncoder.encode(DEFAULT_RESET_PASSWORD));
        userRepository.save(user);

        return ResetPasswordResponse.builder()
                .userId(id)
                .message("Mật khẩu đã được đặt lại về mặc định (123456)")
                .build();
    }

    @Override
    @Transactional
    public ChangeRoleResponse changeRole(UUID id, String newRole, UUID driverId) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new AppException(ErrorCode.USER_NOT_FOUND));

        String oldRole = user.getRoles().stream().map(Role::getName).findFirst().orElse("CUSTOMER");

        Role role = roleRepository.findByName(newRole)
                .orElseThrow(() -> new RuntimeException("Role not found: " + newRole));

        user.getRoles().clear();
        user.getRoles().add(role);

        // Handle DRIVER linkage
        if ("DRIVER".equals(newRole)) {
            if (driverId == null) {
                throw new AppException(ErrorCode.DRIVER_PROFILE_REQUIRED);
            }
            Driver driver = driverRepository.findById(driverId)
                    .orElseThrow(() -> new AppException(ErrorCode.DRIVER_NOT_FOUND));
            if (userRepository.existsByDriverIdAndIdNot(driver.getId(), id)) {
                throw new AppException(ErrorCode.DRIVER_ALREADY_LINKED);
            }
            user.setDriver(driver);
        } else {
            user.setDriver(null);
        }

        userRepository.save(user);

        return ChangeRoleResponse.builder()
                .userId(id)
                .oldRole(oldRole)
                .newRole(newRole)
                .message("Đổi vai trò thành công")
                .build();
    }

    @Override
    @Transactional(readOnly = true)
    public List<BookingHistoryResponse> getBookingHistory(UUID id) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new AppException(ErrorCode.USER_NOT_FOUND));

        // Get bookings by customerId
        return bookingRepository.findByCustomerId(id).stream()
                .map(b -> BookingHistoryResponse.builder()
                        .bookingId(b.getId())
                        .bookingCode(b.getCode())
                        .routeName(b.getTrip() != null && b.getTrip().getRoute() != null
                                ? b.getTrip().getRoute().getName() : "N/A")
                        .departureTime(b.getTrip() != null ? b.getTrip().getDepartureTime() : null)
                        .totalAmount(b.getTotalAmount())
                        .bookingStatus(b.getStatus())
                        .build())
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public List<AvailableDriverResponse> getAvailableDrivers() {
        // Find all active drivers who are not yet linked to any user account
        return driverRepository.findAvailableForLinking().stream()
                .map(d -> AvailableDriverResponse.builder()
                        .driverId(d.getId())
                        .driverCode(d.getCode())
                        .driverName(d.getFullName())
                        .phoneNumber(d.getPhone())
                        .licenseNumber(d.getLicenseNumber())
                        .build())
                .collect(Collectors.toList());
    }

    // ============ Mappers ============

    private UserResponse mapToUserResponse(User user) {
        LinkedDriverInfo driverInfo = null;
        if (user.getDriver() != null) {
            Driver d = user.getDriver();
            driverInfo = LinkedDriverInfo.builder()
                    .driverId(d.getId())
                    .driverCode(d.getCode())
                    .driverName(d.getFullName())
                    .phoneNumber(d.getPhone())
                    .licenseNumber(d.getLicenseNumber())
                    .build();
        }

        return UserResponse.builder()
                .userId(user.getId())
                .email(user.getEmail())
                .fullName(user.getFullName())
                .phoneNumber(user.getPhone())
                .role(user.getRoles().stream().map(Role::getName).findFirst().orElse("CUSTOMER"))
                .active(user.isActive())
                .createdAt(user.getCreatedAt())
                .linkedDriverInfo(driverInfo)
                .build();
    }

    private UserDetailResponse mapToUserDetailResponse(User user, long bookingCount) {
        LinkedDriverInfo driverInfo = null;
        if (user.getDriver() != null) {
            Driver d = user.getDriver();
            driverInfo = LinkedDriverInfo.builder()
                    .driverId(d.getId())
                    .driverCode(d.getCode())
                    .driverName(d.getFullName())
                    .phoneNumber(d.getPhone())
                    .licenseNumber(d.getLicenseNumber())
                    .build();
        }

        return UserDetailResponse.builder()
                .userId(user.getId())
                .email(user.getEmail())
                .fullName(user.getFullName())
                .phoneNumber(user.getPhone())
                .role(user.getRoles().stream().map(Role::getName).findFirst().orElse("CUSTOMER"))
                .active(user.isActive())
                .bookingCount(bookingCount)
                .linkedDriverInfo(driverInfo)
                .createdAt(user.getCreatedAt())
                .updatedAt(user.getUpdatedAt())
                .build();
    }
}
