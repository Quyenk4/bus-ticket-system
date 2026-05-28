package com.quyen.bus_ticket_be.service.impl;

import com.quyen.bus_ticket_be.dto.request.ChangePasswordRequest;
import com.quyen.bus_ticket_be.dto.request.UpdateMyProfileRequest;
import com.quyen.bus_ticket_be.dto.response.DriverProfileSummary;
import com.quyen.bus_ticket_be.dto.response.MyProfileResponse;
import com.quyen.bus_ticket_be.dto.response.StaffProfileSummary;
import com.quyen.bus_ticket_be.entity.*;
import com.quyen.bus_ticket_be.exception.AppException;
import com.quyen.bus_ticket_be.exception.ErrorCode;
import com.quyen.bus_ticket_be.repository.DriverRepository;
import com.quyen.bus_ticket_be.repository.StaffProfileRepository;
import com.quyen.bus_ticket_be.repository.UserRepository;
import com.quyen.bus_ticket_be.service.MyProfileService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.Optional;
import java.util.Set;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional
@Slf4j
public class MyProfileServiceImpl implements MyProfileService {

    private final UserRepository userRepository;
    private final StaffProfileRepository staffProfileRepository;
    private final DriverRepository driverRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    @Transactional(readOnly = true)
    public MyProfileResponse getMyProfile() {
        User user = getCurrentAuthenticatedUser();
        return mapToMyProfileResponse(user);
    }

    @Override
    public MyProfileResponse updateMyProfile(UpdateMyProfileRequest request) {
        User user = getCurrentAuthenticatedUser();

        // 1. Safety update: only fullName and phone are mutable. 
        // Roles, email, and active status are strictly immutable.
        if (request.getFullName() != null) {
            String trimmedName = request.getFullName().trim();
            if (trimmedName.isEmpty()) {
                throw new AppException(ErrorCode.INVALID_PROFILE_UPDATE, "Họ và tên không được để trống");
            }
            user.setFullName(trimmedName);
        }

        if (request.getPhone() != null) {
            String trimmedPhone = request.getPhone().trim();
            if (!trimmedPhone.isEmpty() && !trimmedPhone.matches("^(0|\\+84)[0-9]{9,10}$")) {
                throw new AppException(ErrorCode.INVALID_PROFILE_UPDATE, "Số điện thoại không hợp lệ");
            }
            user.setPhone(trimmedPhone);
        }

        // Save User to trigger audit updates (updatedAt)
        user = userRepository.save(user);

        // 2. Synchronize basic details with linked business profiles (if they exist)
        syncWithLinkedProfiles(user);

        return mapToMyProfileResponse(user);
    }

    @Override
    public void changePassword(ChangePasswordRequest request) {
        User user = getCurrentAuthenticatedUser();

        // 1. Password security hardening: trim whitespace carefully
        String currentPassword = request.getCurrentPassword() != null ? request.getCurrentPassword().trim() : "";
        String newPassword = request.getNewPassword() != null ? request.getNewPassword().trim() : "";
        String confirmPassword = request.getConfirmPassword() != null ? request.getConfirmPassword().trim() : "";

        // Reject blank-only passwords
        if (currentPassword.isEmpty() || newPassword.isEmpty() || confirmPassword.isEmpty()) {
            throw new AppException(ErrorCode.INVALID_PROFILE_UPDATE, "Mật khẩu không được chỉ chứa khoảng trắng");
        }

        // Reject extremely long password payloads (protection against BCrypt DDoS)
        if (newPassword.length() > 72) {
            throw new AppException(ErrorCode.INVALID_PROFILE_UPDATE, "Mật khẩu mới không được vượt quá 72 ký tự");
        }

        // Reject weak password lengths
        if (newPassword.length() < 6) {
            throw new AppException(ErrorCode.INVALID_PROFILE_UPDATE, "Mật khẩu mới phải có ít nhất 6 ký tự");
        }

        // 2. Verify current password
        if (!passwordEncoder.matches(currentPassword, user.getPassword())) {
            throw new AppException(ErrorCode.CURRENT_PASSWORD_INVALID);
        }

        // 3. Prevent same password reuse reliably using PasswordEncoder matches
        if (passwordEncoder.matches(newPassword, user.getPassword())) {
            throw new AppException(ErrorCode.NEW_PASSWORD_SAME_AS_OLD);
        }

        // 4. Confirm password match
        if (!newPassword.equals(confirmPassword)) {
            throw new AppException(ErrorCode.NEW_PASSWORD_CONFIRM_MISMATCH);
        }

        // 5. Update password securely
        user.setPassword(passwordEncoder.encode(newPassword));
        userRepository.save(user);
    }

    private User getCurrentAuthenticatedUser() {
        var authentication = SecurityContextHolder.getContext().getAuthentication();
        if (authentication == null || !authentication.isAuthenticated()) {
            throw new AppException(ErrorCode.UNAUTHORIZED, "Người dùng chưa đăng nhập hoặc phiên làm việc hết hạn");
        }
        String email = authentication.getName();
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new AppException(ErrorCode.MY_PROFILE_NOT_FOUND));
    }

    private void syncWithLinkedProfiles(User user) {
        // Sync with StaffProfile if exists
        Optional<StaffProfile> staffOpt = staffProfileRepository.findByUserIdAndDeletedAtIsNull(user.getId());
        if (staffOpt.isPresent()) {
            StaffProfile staff = staffOpt.get();
            // Sync ONLY fullName and phone
            staff.setFullName(user.getFullName());
            staff.setPhone(user.getPhone());
            // JPA saves update Audit timestamps (updatedAt)
            staffProfileRepository.save(staff);
        }

        // Sync with Driver if exists
        Driver driver = user.getDriver();
        if (driver == null) {
            // MVP fallback sync by email
            driver = driverRepository.findByEmailAndDeletedAtIsNull(user.getEmail()).orElse(null);
        }

        if (driver != null && driver.getDeletedAt() == null) {
            // Sync ONLY fullName and phone
            driver.setFullName(user.getFullName());
            driver.setPhone(user.getPhone());
            driverRepository.save(driver);
        }
    }

    private MyProfileResponse mapToMyProfileResponse(User user) {
        // Role priority strategy: ADMIN > STAFF > DRIVER > CUSTOMER
        String profileType = determineProfileType(user.getRoles());

        StaffProfileSummary staffProfileSummary = null;
        if ("STAFF".equals(profileType)) {
            // STAFF profile null safety: return null gracefully if profile is missing
            staffProfileSummary = staffProfileRepository.findByUserIdAndDeletedAtIsNull(user.getId())
                    .map(this::mapToStaffSummary)
                    .orElse(null);
        }

        DriverProfileSummary driverProfileSummary = null;
        if ("DRIVER".equals(profileType)) {
            // DRIVER profile null safety: return null gracefully if profile is missing
            Driver driver = user.getDriver();
            if (driver == null) {
                driver = driverRepository.findByEmailAndDeletedAtIsNull(user.getEmail()).orElse(null);
            }
            if (driver != null && driver.getDeletedAt() == null) {
                driverProfileSummary = mapToDriverSummary(driver);
            }
        }

        return MyProfileResponse.builder()
                .userId(user.getId())
                .email(user.getEmail())
                .fullName(user.getFullName())
                .phone(user.getPhone())
                .roles(user.getRoles().stream().map(Role::getName).collect(Collectors.toSet()))
                .active(user.isActive())
                .createdAt(user.getCreatedAt())
                .updatedAt(user.getUpdatedAt())
                .profileType(profileType)
                .staffProfile(staffProfileSummary)
                .driverProfile(driverProfileSummary)
                .build();
    }

    private String determineProfileType(Set<Role> roles) {
        Set<String> roleNames = roles.stream()
                .map(r -> r.getName().toUpperCase())
                .collect(Collectors.toSet());

        // Role priority: ADMIN > STAFF > DRIVER > CUSTOMER
        if (roleNames.contains("ADMIN")) {
            return "ADMIN";
        }
        if (roleNames.contains("STAFF")) {
            return "STAFF";
        }
        if (roleNames.contains("DRIVER")) {
            return "DRIVER";
        }
        return "CUSTOMER";
    }

    private StaffProfileSummary mapToStaffSummary(StaffProfile staff) {
        return StaffProfileSummary.builder()
                .staffProfileId(staff.getId())
                .staffCode(staff.getStaffCode())
                .fullName(staff.getFullName())
                .phone(staff.getPhone())
                .email(staff.getEmail())
                .position(staff.getPosition().name())
                .positionLabel(staff.getPosition().getLabel())
                .active(staff.isActive())
                .build();
    }

    private DriverProfileSummary mapToDriverSummary(Driver driver) {
        return DriverProfileSummary.builder()
                .driverId(driver.getId())
                .code(driver.getCode())
                .fullName(driver.getFullName())
                .phone(driver.getPhone())
                .email(driver.getEmail())
                .licenseNumber(driver.getLicenseNumber())
                .licenseClass(driver.getLicenseClass().name())
                .active(driver.getActive())
                .available(driver.getAvailable())
                .build();
    }
}
