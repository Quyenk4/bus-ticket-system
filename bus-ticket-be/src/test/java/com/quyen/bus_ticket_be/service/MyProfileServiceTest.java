package com.quyen.bus_ticket_be.service;

import com.quyen.bus_ticket_be.dto.request.ChangePasswordRequest;
import com.quyen.bus_ticket_be.dto.request.UpdateMyProfileRequest;
import com.quyen.bus_ticket_be.dto.response.MyProfileResponse;
import com.quyen.bus_ticket_be.entity.*;
import com.quyen.bus_ticket_be.exception.AppException;
import com.quyen.bus_ticket_be.exception.ErrorCode;
import com.quyen.bus_ticket_be.repository.DriverRepository;
import com.quyen.bus_ticket_be.repository.StaffProfileRepository;
import com.quyen.bus_ticket_be.repository.UserRepository;
import com.quyen.bus_ticket_be.service.impl.MyProfileServiceImpl;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContext;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.Optional;
import java.util.Set;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
public class MyProfileServiceTest {

    @Mock
    private UserRepository userRepository;

    @Mock
    private StaffProfileRepository staffProfileRepository;

    @Mock
    private DriverRepository driverRepository;

    @Mock
    private PasswordEncoder passwordEncoder;

    @Mock
    private SecurityContext securityContext;

    @Mock
    private Authentication authentication;

    @InjectMocks
    private MyProfileServiceImpl myProfileService;

    private User adminUser;
    private User staffUser;
    private User driverUser;
    private User customerUser;
    
    private StaffProfile staffProfile;
    private Driver driverProfile;
    
    private UUID userId;
    private String email = "test@test.com";

    @BeforeEach
    void setUp() {
        userId = UUID.randomUUID();
        
        // Mock Security context authentication
        SecurityContextHolder.setContext(securityContext);
        when(securityContext.getAuthentication()).thenReturn(authentication);
        when(authentication.isAuthenticated()).thenReturn(true);
        when(authentication.getName()).thenReturn(email);

        adminUser = User.builder()
                .id(userId)
                .email(email)
                .fullName("System Admin")
                .phone("0909999111")
                .password("encoded_pass")
                .isActive(true)
                .roles(Set.of(Role.builder().name("ADMIN").build()))
                .build();

        staffUser = User.builder()
                .id(userId)
                .email("staff@test.com")
                .fullName("Nguyen Staff")
                .phone("0909999222")
                .password("encoded_pass")
                .isActive(true)
                .roles(Set.of(Role.builder().name("STAFF").build()))
                .build();

        driverUser = User.builder()
                .id(userId)
                .email("driver@test.com")
                .fullName("Nguyen Driver")
                .phone("0909999333")
                .password("encoded_pass")
                .isActive(true)
                .roles(Set.of(Role.builder().name("DRIVER").build()))
                .build();

        customerUser = User.builder()
                .id(userId)
                .email("customer@test.com")
                .fullName("Nguyen Customer")
                .phone("0909999444")
                .password("encoded_pass")
                .isActive(true)
                .roles(Set.of(Role.builder().name("CUSTOMER").build()))
                .build();

        staffProfile = StaffProfile.builder()
                .id(UUID.randomUUID())
                .staffCode("STF-0001")
                .fullName("Nguyen Staff")
                .phone("0909999222")
                .email("staff@test.com")
                .position(StaffPosition.TICKET_SELLER)
                .active(true)
                .build();

        driverProfile = Driver.builder()
                .id(UUID.randomUUID())
                .code("DRV-0001")
                .fullName("Nguyen Driver")
                .phone("0909999333")
                .email("driver@test.com")
                .licenseNumber("GPLX-12345")
                .licenseClass(LicenseClass.E)
                .active(true)
                .available(true)
                .build();
    }

    @Test
    void getMyProfile_AdminProfile_Success() {
        when(userRepository.findByEmail(email)).thenReturn(Optional.of(adminUser));

        MyProfileResponse response = myProfileService.getMyProfile();

        assertNotNull(response);
        assertEquals("ADMIN", response.getProfileType());
        assertEquals("System Admin", response.getFullName());
        assertNull(response.getStaffProfile());
        assertNull(response.getDriverProfile());
    }

    @Test
    void getMyProfile_StaffWithProfile_Success() {
        when(authentication.getName()).thenReturn("staff@test.com");
        when(userRepository.findByEmail("staff@test.com")).thenReturn(Optional.of(staffUser));
        when(staffProfileRepository.findByUserIdAndDeletedAtIsNull(userId)).thenReturn(Optional.of(staffProfile));

        MyProfileResponse response = myProfileService.getMyProfile();

        assertNotNull(response);
        assertEquals("STAFF", response.getProfileType());
        assertNotNull(response.getStaffProfile());
        assertEquals("STF-0001", response.getStaffProfile().getStaffCode());
        assertEquals("NHÂN VIÊN BÁN VÉ", response.getStaffProfile().getPositionLabel().toUpperCase());
    }

    @Test
    void getMyProfile_StaffWithoutProfile_GracefulNull() {
        when(authentication.getName()).thenReturn("staff@test.com");
        when(userRepository.findByEmail("staff@test.com")).thenReturn(Optional.of(staffUser));
        when(staffProfileRepository.findByUserIdAndDeletedAtIsNull(userId)).thenReturn(Optional.empty());

        MyProfileResponse response = myProfileService.getMyProfile();

        assertNotNull(response);
        assertEquals("STAFF", response.getProfileType());
        assertNull(response.getStaffProfile()); // Null safety success
    }

    @Test
    void getMyProfile_DriverWithProfile_Success() {
        driverUser.setDriver(driverProfile);
        when(authentication.getName()).thenReturn("driver@test.com");
        when(userRepository.findByEmail("driver@test.com")).thenReturn(Optional.of(driverUser));

        MyProfileResponse response = myProfileService.getMyProfile();

        assertNotNull(response);
        assertEquals("DRIVER", response.getProfileType());
        assertNotNull(response.getDriverProfile());
        assertEquals("DRV-0001", response.getDriverProfile().getCode());
        assertEquals("GPLX-12345", response.getDriverProfile().getLicenseNumber());
    }

    @Test
    void getMyProfile_DriverWithoutProfile_GracefulNull() {
        driverUser.setDriver(null);
        when(authentication.getName()).thenReturn("driver@test.com");
        when(userRepository.findByEmail("driver@test.com")).thenReturn(Optional.of(driverUser));
        when(driverRepository.findByEmailAndDeletedAtIsNull("driver@test.com")).thenReturn(Optional.empty());

        MyProfileResponse response = myProfileService.getMyProfile();

        assertNotNull(response);
        assertEquals("DRIVER", response.getProfileType());
        assertNull(response.getDriverProfile()); // Null safety success
    }

    @Test
    void getMyProfile_CustomerProfile_Success() {
        when(authentication.getName()).thenReturn("customer@test.com");
        when(userRepository.findByEmail("customer@test.com")).thenReturn(Optional.of(customerUser));

        MyProfileResponse response = myProfileService.getMyProfile();

        assertNotNull(response);
        assertEquals("CUSTOMER", response.getProfileType());
        assertNull(response.getStaffProfile());
        assertNull(response.getDriverProfile());
    }

    @Test
    void updateMyProfile_MutableFields_SuccessAndSync() {
        when(userRepository.findByEmail(email)).thenReturn(Optional.of(adminUser));
        when(userRepository.save(any(User.class))).thenAnswer(invocation -> invocation.getArgument(0));

        UpdateMyProfileRequest request = new UpdateMyProfileRequest();
        request.setFullName("Updated Admin Name");
        request.setPhone("0987654321");

        MyProfileResponse response = myProfileService.updateMyProfile(request);

        assertNotNull(response);
        assertEquals("Updated Admin Name", response.getFullName());
        assertEquals("0987654321", response.getPhone());
        verify(userRepository, times(1)).save(adminUser);
    }

    @Test
    void updateMyProfile_EscalationAttemptIgnored_EmailRoleActiveImmutable() {
        when(userRepository.findByEmail(email)).thenReturn(Optional.of(adminUser));
        when(userRepository.save(any(User.class))).thenAnswer(invocation -> invocation.getArgument(0));

        UpdateMyProfileRequest request = new UpdateMyProfileRequest();
        request.setFullName("Updated Admin Name");
        request.setPhone("0987654321");
        // Escalation attempts
        request.setEmail("hacker@gmail.com");
        request.setRoles(Set.of("ROLE_SUPER_USER"));
        request.setActive(false);

        MyProfileResponse response = myProfileService.updateMyProfile(request);

        assertNotNull(response);
        assertEquals("Updated Admin Name", response.getFullName());
        assertEquals("0987654321", response.getPhone());
        // Verify immutable fields remain unaffected
        assertEquals(email, response.getEmail());
        assertTrue(response.isActive());
        assertTrue(response.getRoles().contains("ADMIN"));
        assertFalse(response.getRoles().contains("ROLE_SUPER_USER"));
    }

    @Test
    void changePassword_WrongCurrentPassword_ThrowsException() {
        when(userRepository.findByEmail(email)).thenReturn(Optional.of(adminUser));
        when(passwordEncoder.matches("wrong_pass", "encoded_pass")).thenReturn(false);

        ChangePasswordRequest request = new ChangePasswordRequest();
        request.setCurrentPassword("wrong_pass");
        request.setNewPassword("new_strong_pass");
        request.setConfirmPassword("new_strong_pass");

        AppException ex = assertThrows(AppException.class, () -> myProfileService.changePassword(request));
        assertEquals(ErrorCode.CURRENT_PASSWORD_INVALID, ex.getErrorCode());
    }

    @Test
    void changePassword_PasswordReuse_ThrowsException() {
        when(userRepository.findByEmail(email)).thenReturn(Optional.of(adminUser));
        when(passwordEncoder.matches("same_pass", "encoded_pass")).thenReturn(true);

        ChangePasswordRequest request = new ChangePasswordRequest();
        request.setCurrentPassword("same_pass");
        request.setNewPassword("same_pass");
        request.setConfirmPassword("same_pass");

        // Verify correct matches calls
        AppException ex = assertThrows(AppException.class, () -> myProfileService.changePassword(request));
        assertEquals(ErrorCode.NEW_PASSWORD_SAME_AS_OLD, ex.getErrorCode());
    }

    @Test
    void changePassword_ConfirmMismatch_ThrowsException() {
        when(userRepository.findByEmail(email)).thenReturn(Optional.of(adminUser));
        when(passwordEncoder.matches("old_pass", "encoded_pass")).thenReturn(true);
        when(passwordEncoder.matches("new_pass", "encoded_pass")).thenReturn(false);

        ChangePasswordRequest request = new ChangePasswordRequest();
        request.setCurrentPassword("old_pass");
        request.setNewPassword("new_pass");
        request.setConfirmPassword("mismatch_pass");

        AppException ex = assertThrows(AppException.class, () -> myProfileService.changePassword(request));
        assertEquals(ErrorCode.NEW_PASSWORD_CONFIRM_MISMATCH, ex.getErrorCode());
    }

    @Test
    void changePassword_Success() {
        when(userRepository.findByEmail(email)).thenReturn(Optional.of(adminUser));
        when(passwordEncoder.matches("old_pass", "encoded_pass")).thenReturn(true);
        when(passwordEncoder.matches("new_pass", "encoded_pass")).thenReturn(false);
        when(passwordEncoder.encode("new_pass")).thenReturn("new_encoded_pass");

        ChangePasswordRequest request = new ChangePasswordRequest();
        request.setCurrentPassword("old_pass");
        request.setNewPassword("new_pass");
        request.setConfirmPassword("new_pass");

        assertDoesNotThrow(() -> myProfileService.changePassword(request));
        assertEquals("new_encoded_pass", adminUser.getPassword());
        verify(userRepository, times(1)).save(adminUser);
    }
}
