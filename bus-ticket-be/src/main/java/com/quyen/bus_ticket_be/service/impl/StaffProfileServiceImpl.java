package com.quyen.bus_ticket_be.service.impl;

import com.quyen.bus_ticket_be.dto.request.StaffProfileRequest;
import com.quyen.bus_ticket_be.dto.response.StaffProfileResponse;
import com.quyen.bus_ticket_be.entity.StaffPosition;
import com.quyen.bus_ticket_be.entity.StaffProfile;
import com.quyen.bus_ticket_be.entity.User;
import com.quyen.bus_ticket_be.exception.AppException;
import com.quyen.bus_ticket_be.exception.ErrorCode;
import com.quyen.bus_ticket_be.repository.StaffProfileRepository;
import com.quyen.bus_ticket_be.repository.UserRepository;
import com.quyen.bus_ticket_be.service.StaffProfileService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.UUID;

@Service
@RequiredArgsConstructor
@Slf4j
public class StaffProfileServiceImpl implements StaffProfileService {

    private final StaffProfileRepository staffProfileRepository;
    private final UserRepository userRepository;

    @Override
    public Page<StaffProfileResponse> getStaffProfiles(String keyword, StaffPosition position, Boolean active, Pageable pageable) {
        return staffProfileRepository.searchStaffProfiles(keyword, position, active, pageable)
                .map(this::mapToResponse);
    }

    @Override
    public StaffProfileResponse getStaffProfileById(UUID id) {
        StaffProfile profile = staffProfileRepository.findByIdAndDeletedAtIsNull(id)
                .orElseThrow(() -> new AppException(ErrorCode.STAFF_PROFILE_NOT_FOUND));
        return mapToResponse(profile);
    }

    @Override
    @Transactional
    public StaffProfileResponse createStaffProfile(StaffProfileRequest request) {
        // 1. Staff Code Autogeneration & Normalization
        String staffCode = request.getStaffCode();
        if (staffCode == null || staffCode.trim().isEmpty()) {
            long count = staffProfileRepository.countAllRaw() + 1;
            staffCode = String.format("STF-%04d", count);
            while (staffProfileRepository.existsByStaffCodeAndDeletedAtIsNull(staffCode)) {
                count++;
                staffCode = String.format("STF-%04d", count);
            }
        } else {
            staffCode = staffCode.trim().toUpperCase();
            if (staffProfileRepository.existsByStaffCodeAndDeletedAtIsNull(staffCode)) {
                throw new AppException(ErrorCode.STAFF_CODE_ALREADY_EXISTS);
            }
        }

        // 2. Phone Uniqueness among active profiles
        if (staffProfileRepository.existsByPhoneAndDeletedAtIsNull(request.getPhone())) {
            throw new AppException(ErrorCode.STAFF_PHONE_ALREADY_EXISTS);
        }

        // 3. Process User linkage if userId is provided
        User user = null;
        String email = request.getEmail();
        if (request.getUserId() != null) {
            user = validateAndGetUserLinkage(request.getUserId(), null);
            email = user.getEmail(); // normalize email to match user
        }

        StaffProfile profile = StaffProfile.builder()
                .staffCode(staffCode)
                .fullName(request.getFullName())
                .phone(request.getPhone())
                .email(email)
                .position(request.getPosition())
                .user(user)
                .active(request.getActive() != null ? request.getActive() : true)
                .build();

        StaffProfile saved = staffProfileRepository.save(profile);
        return mapToResponse(saved);
    }

    @Override
    @Transactional
    public StaffProfileResponse updateStaffProfile(UUID id, StaffProfileRequest request) {
        StaffProfile profile = staffProfileRepository.findByIdAndDeletedAtIsNull(id)
                .orElseThrow(() -> new AppException(ErrorCode.STAFF_PROFILE_NOT_FOUND));

        // Block update operations if soft-deleted
        if (profile.getDeletedAt() != null) {
            throw new AppException(ErrorCode.STAFF_PROFILE_NOT_FOUND);
        }

        // Validate unique staffCode excluding current
        String staffCode = request.getStaffCode();
        if (staffCode != null && !staffCode.trim().isEmpty()) {
            staffCode = staffCode.trim().toUpperCase();
            if (!profile.getStaffCode().equals(staffCode) && 
                    staffProfileRepository.existsByStaffCodeAndIdNotAndDeletedAtIsNull(staffCode, id)) {
                throw new AppException(ErrorCode.STAFF_CODE_ALREADY_EXISTS);
            }
            profile.setStaffCode(staffCode);
        }

        // Validate unique phone excluding current (only among active)
        if (!profile.getPhone().equals(request.getPhone()) && 
                staffProfileRepository.existsByPhoneAndIdNotAndDeletedAtIsNull(request.getPhone(), id)) {
            throw new AppException(ErrorCode.STAFF_PHONE_ALREADY_EXISTS);
        }

        // Linkage validation
        User user = null;
        String email = request.getEmail();
        if (request.getUserId() != null) {
            user = validateAndGetUserLinkage(request.getUserId(), id);
            email = user.getEmail(); // normalize to user email
        }

        profile.setFullName(request.getFullName());
        profile.setPhone(request.getPhone());
        profile.setEmail(email);
        profile.setPosition(request.getPosition());
        profile.setUser(user);
        if (request.getActive() != null) {
            profile.setActive(request.getActive());
        }

        StaffProfile saved = staffProfileRepository.save(profile);
        return mapToResponse(saved);
    }

    @Override
    @Transactional
    public StaffProfileResponse updateStaffProfileStatus(UUID id, boolean active) {
        StaffProfile profile = staffProfileRepository.findByIdAndDeletedAtIsNull(id)
                .orElseThrow(() -> new AppException(ErrorCode.STAFF_PROFILE_NOT_FOUND));

        if (profile.getDeletedAt() != null) {
            throw new AppException(ErrorCode.STAFF_PROFILE_NOT_FOUND);
        }

        profile.setActive(active);
        StaffProfile saved = staffProfileRepository.save(profile);
        return mapToResponse(saved);
    }

    @Override
    @Transactional
    public void deleteStaffProfile(UUID id) {
        StaffProfile profile = staffProfileRepository.findByIdAndDeletedAtIsNull(id)
                .orElseThrow(() -> new AppException(ErrorCode.STAFF_PROFILE_NOT_FOUND));

        profile.setActive(false);
        profile.setDeletedAt(LocalDateTime.now());
        // Unlink user on soft delete to free up the user account for subsequent profile links
        profile.setUser(null);
        staffProfileRepository.save(profile);
    }

    @Override
    @Transactional
    public StaffProfileResponse linkUser(UUID staffProfileId, UUID userId) {
        StaffProfile profile = staffProfileRepository.findByIdAndDeletedAtIsNull(staffProfileId)
                .orElseThrow(() -> new AppException(ErrorCode.STAFF_PROFILE_NOT_FOUND));

        if (profile.getDeletedAt() != null) {
            throw new AppException(ErrorCode.STAFF_PROFILE_NOT_FOUND);
        }

        User user = validateAndGetUserLinkage(userId, staffProfileId);

        profile.setUser(user);
        profile.setEmail(user.getEmail()); // Email source of truth auto-sync
        
        StaffProfile saved = staffProfileRepository.save(profile);
        return mapToResponse(saved);
    }

    @Override
    @Transactional
    public StaffProfileResponse unlinkUser(UUID staffProfileId) {
        StaffProfile profile = staffProfileRepository.findByIdAndDeletedAtIsNull(staffProfileId)
                .orElseThrow(() -> new AppException(ErrorCode.STAFF_PROFILE_NOT_FOUND));

        if (profile.getDeletedAt() != null) {
            throw new AppException(ErrorCode.STAFF_PROFILE_NOT_FOUND);
        }

        profile.setUser(null); // break link but keep current email as contact email
        StaffProfile saved = staffProfileRepository.save(profile);
        return mapToResponse(saved);
    }

    private User validateAndGetUserLinkage(UUID userId, UUID staffProfileId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new AppException(ErrorCode.STAFF_USER_NOT_FOUND));

        if (!user.isActive()) {
            throw new AppException(ErrorCode.USER_ACCOUNT_DISABLED);
        }

        // Validate role structure (must have role STAFF)
        boolean isStaff = user.getRoles().stream()
                .anyMatch(role -> role.getName().equalsIgnoreCase("STAFF"));
        if (!isStaff) {
            throw new AppException(ErrorCode.STAFF_USER_INVALID_ROLE);
        }

        // Prevent Driver Profile conflict safety
        if (user.getDriver() != null) {
            throw new AppException(ErrorCode.DRIVER_ALREADY_LINKED);
        }

        // Prevent linking same user to multiple staff profiles
        boolean alreadyLinked = staffProfileId == null
                ? staffProfileRepository.existsByUserIdAndDeletedAtIsNull(userId)
                : staffProfileRepository.existsByUserIdAndIdNotAndDeletedAtIsNull(userId, staffProfileId);
        if (alreadyLinked) {
            throw new AppException(ErrorCode.STAFF_USER_ALREADY_LINKED);
        }

        return user;
    }

    private StaffProfileResponse mapToResponse(StaffProfile profile) {
        return StaffProfileResponse.builder()
                .id(profile.getId())
                .userId(profile.getUser() != null ? profile.getUser().getId() : null)
                .userEmail(profile.getUser() != null ? profile.getUser().getEmail() : null)
                .staffCode(profile.getStaffCode())
                .fullName(profile.getFullName())
                .phone(profile.getPhone())
                .email(profile.getEmail())
                .position(profile.getPosition())
                .positionLabel(profile.getPosition().getLabel())
                .active(profile.isActive())
                .statusLabel(profile.isActive() ? "Đang hoạt động" : "Tạm ngưng")
                .deletedAt(profile.getDeletedAt())
                .createdAt(profile.getCreatedAt())
                .updatedAt(profile.getUpdatedAt())
                .build();
    }
}
