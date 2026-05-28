package com.quyen.bus_ticket_be.service;

import com.quyen.bus_ticket_be.dto.request.StaffProfileRequest;
import com.quyen.bus_ticket_be.dto.response.StaffProfileResponse;
import com.quyen.bus_ticket_be.entity.Role;
import com.quyen.bus_ticket_be.entity.StaffPosition;
import com.quyen.bus_ticket_be.entity.StaffProfile;
import com.quyen.bus_ticket_be.entity.User;
import com.quyen.bus_ticket_be.entity.Driver;
import com.quyen.bus_ticket_be.exception.AppException;
import com.quyen.bus_ticket_be.exception.ErrorCode;
import com.quyen.bus_ticket_be.repository.StaffProfileRepository;
import com.quyen.bus_ticket_be.repository.UserRepository;
import com.quyen.bus_ticket_be.service.impl.StaffProfileServiceImpl;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Optional;
import java.util.Set;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
public class StaffProfileServiceTest {

    @Mock
    private StaffProfileRepository staffProfileRepository;

    @Mock
    private UserRepository userRepository;

    @InjectMocks
    private StaffProfileServiceImpl staffProfileService;

    private StaffProfileRequest validRequest;
    private User staffUser;
    private User driverUser;
    private User adminUser;
    private StaffProfile staffProfile;
    private UUID profileId;
    private UUID userId;

    @BeforeEach
    void setUp() {
        profileId = UUID.randomUUID();
        userId = UUID.randomUUID();

        validRequest = StaffProfileRequest.builder()
                .fullName("Nguyen Van Staff")
                .phone("0909999888")
                .email("staff1@test.com")
                .position(StaffPosition.TICKET_SELLER)
                .active(true)
                .build();

        staffUser = User.builder()
                .id(userId)
                .email("staff@test.com")
                .isActive(true)
                .roles(Set.of(Role.builder().name("STAFF").build()))
                .build();

        driverUser = User.builder()
                .id(UUID.randomUUID())
                .email("driver@test.com")
                .isActive(true)
                .roles(Set.of(Role.builder().name("DRIVER").build()))
                .driver(new Driver()) // Has linked driver profile
                .build();

        adminUser = User.builder()
                .id(UUID.randomUUID())
                .email("admin@test.com")
                .isActive(true)
                .roles(Set.of(Role.builder().name("ADMIN").build()))
                .build();

        staffProfile = StaffProfile.builder()
                .id(profileId)
                .staffCode("STF-0001")
                .fullName("Nguyen Van Staff")
                .phone("0909999888")
                .email("staff1@test.com")
                .position(StaffPosition.TICKET_SELLER)
                .active(true)
                .build();
    }

    @Test
    void createStaffProfile_AutoGenerateStaffCode_Success() {
        // Mock no code, count = 0, first staff code is STF-0001
        validRequest.setStaffCode(null);
        when(staffProfileRepository.countAllRaw()).thenReturn(0L);
        when(staffProfileRepository.existsByStaffCodeAndDeletedAtIsNull("STF-0001")).thenReturn(false);
        when(staffProfileRepository.existsByPhoneAndDeletedAtIsNull(validRequest.getPhone())).thenReturn(false);
        
        when(staffProfileRepository.save(any(StaffProfile.class))).thenAnswer(invocation -> {
            StaffProfile saved = invocation.getArgument(0);
            saved.setId(profileId);
            return saved;
        });

        StaffProfileResponse response = staffProfileService.createStaffProfile(validRequest);

        assertNotNull(response);
        assertEquals("STF-0001", response.getStaffCode());
        assertEquals("Nguyen Van Staff", response.getFullName());
        verify(staffProfileRepository, times(1)).save(any(StaffProfile.class));
    }

    @Test
    void linkUser_RoleDriverRejected_ThrowsException() {
        // Link to Driver user
        UUID driverUserId = driverUser.getId();
        when(staffProfileRepository.findByIdAndDeletedAtIsNull(profileId)).thenReturn(Optional.of(staffProfile));
        when(userRepository.findById(driverUserId)).thenReturn(Optional.of(driverUser));

        AppException exception = assertThrows(AppException.class, () -> staffProfileService.linkUser(profileId, driverUserId));
        assertEquals(ErrorCode.STAFF_USER_INVALID_ROLE, exception.getErrorCode());
    }

    @Test
    void linkUser_RoleAdminRejected_ThrowsException() {
        // Link to Admin user
        UUID adminUserId = adminUser.getId();
        when(staffProfileRepository.findByIdAndDeletedAtIsNull(profileId)).thenReturn(Optional.of(staffProfile));
        when(userRepository.findById(adminUserId)).thenReturn(Optional.of(adminUser));

        AppException exception = assertThrows(AppException.class, () -> staffProfileService.linkUser(profileId, adminUserId));
        assertEquals(ErrorCode.STAFF_USER_INVALID_ROLE, exception.getErrorCode());
    }

    @Test
    void linkUser_SameUserTwiceRejected_ThrowsException() {
        // Link to staffUser, but that staffUser is already linked to another active profile
        when(staffProfileRepository.findByIdAndDeletedAtIsNull(profileId)).thenReturn(Optional.of(staffProfile));
        when(userRepository.findById(userId)).thenReturn(Optional.of(staffUser));
        when(staffProfileRepository.existsByUserIdAndIdNotAndDeletedAtIsNull(userId, profileId)).thenReturn(true);

        AppException exception = assertThrows(AppException.class, () -> staffProfileService.linkUser(profileId, userId));
        assertEquals(ErrorCode.STAFF_USER_ALREADY_LINKED, exception.getErrorCode());
    }

    @Test
    void existsByPhone_SoftDeletedPhoneReuseAllowed_Success() {
        // Mock phone check -> true among deleted, but false among active non-deleted
        when(staffProfileRepository.countAllRaw()).thenReturn(1L);
        when(staffProfileRepository.existsByStaffCodeAndDeletedAtIsNull("STF-0002")).thenReturn(false);
        when(staffProfileRepository.existsByPhoneAndDeletedAtIsNull(validRequest.getPhone())).thenReturn(false);
        
        when(staffProfileRepository.save(any(StaffProfile.class))).thenAnswer(invocation -> {
            StaffProfile saved = invocation.getArgument(0);
            saved.setId(profileId);
            return saved;
        });

        // Safe phone reuse creation
        StaffProfileResponse response = staffProfileService.createStaffProfile(validRequest);
        
        assertNotNull(response);
        assertEquals("STF-0002", response.getStaffCode());
        verify(staffProfileRepository, times(1)).save(any(StaffProfile.class));
    }
}
