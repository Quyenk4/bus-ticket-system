package com.quyen.bus_ticket_be.service;

import com.quyen.bus_ticket_be.dto.request.DriverRequest;
import com.quyen.bus_ticket_be.entity.Driver;
import com.quyen.bus_ticket_be.entity.LicenseClass;
import com.quyen.bus_ticket_be.exception.AppException;
import com.quyen.bus_ticket_be.exception.ErrorCode;
import com.quyen.bus_ticket_be.repository.DriverRepository;
import com.quyen.bus_ticket_be.service.impl.DriverServiceImpl;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.time.LocalDate;
import java.util.Optional;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
public class DriverServiceTest {

    @Mock
    private DriverRepository driverRepository;

    @InjectMocks
    private DriverServiceImpl driverService;

    private DriverRequest validRequest;
    private Driver driver;
    private UUID driverId;

    @BeforeEach
    void setUp() {
        driverId = UUID.randomUUID();

        validRequest = new DriverRequest();
        validRequest.setCode("DRV-001");
        validRequest.setFullName("Nguyen Van A");
        validRequest.setPhone("0901234567");
        validRequest.setEmail("test@test.com");
        validRequest.setNationalId("079090123456");
        validRequest.setLicenseNumber("LCN-001");
        validRequest.setLicenseClass(LicenseClass.E);
        validRequest.setLicenseExpiryDate(LocalDate.now().plusYears(1));
        validRequest.setYearsOfExperience(5);

        driver = new Driver();
        driver.setId(driverId);
        driver.setActive(true);
        driver.setAvailable(true);
    }

    @Test
    void createDriver_DuplicatePhone_ThrowsException() {
        when(driverRepository.existsByPhoneAndDeletedAtIsNull(validRequest.getPhone())).thenReturn(true);

        AppException exception = assertThrows(AppException.class, () -> driverService.createDriver(validRequest));
        assertEquals(ErrorCode.DRIVER_PHONE_ALREADY_EXISTS, exception.getErrorCode());
    }

    @Test
    void createDriver_DuplicateLicense_ThrowsException() {
        when(driverRepository.existsByLicenseNumberAndDeletedAtIsNull(validRequest.getLicenseNumber())).thenReturn(true);

        AppException exception = assertThrows(AppException.class, () -> driverService.createDriver(validRequest));
        assertEquals(ErrorCode.DRIVER_LICENSE_ALREADY_EXISTS, exception.getErrorCode());
    }

    @Test
    void createDriver_ExpiredLicense_ThrowsException() {
        validRequest.setLicenseExpiryDate(LocalDate.now().minusDays(1));

        AppException exception = assertThrows(AppException.class, () -> driverService.createDriver(validRequest));
        assertEquals(ErrorCode.INVALID_LICENSE_EXPIRY_DATE, exception.getErrorCode());
    }

    @Test
    void changeStatus_Success() {
        when(driverRepository.findById(driverId)).thenReturn(Optional.of(driver));

        driverService.changeStatus(driverId, false);

        assertFalse(driver.getActive());
        assertNotNull(driver.getDeletedAt());
        verify(driverRepository, times(1)).save(driver);

        driverService.changeStatus(driverId, true);

        assertTrue(driver.getActive());
        assertNull(driver.getDeletedAt());
        verify(driverRepository, times(2)).save(driver);
    }

    @Test
    void changeAvailability_Success() {
        when(driverRepository.findById(driverId)).thenReturn(Optional.of(driver));

        driverService.changeAvailability(driverId, false);

        assertFalse(driver.getAvailable());
        verify(driverRepository, times(1)).save(driver);

        driverService.changeAvailability(driverId, true);

        assertTrue(driver.getAvailable());
        verify(driverRepository, times(2)).save(driver);
    }
}
