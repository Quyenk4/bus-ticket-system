package com.quyen.bus_ticket_be.config;

import com.quyen.bus_ticket_be.entity.Driver;
import com.quyen.bus_ticket_be.entity.LicenseClass;
import com.quyen.bus_ticket_be.repository.DriverRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.stereotype.Component;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

@Component
@ConditionalOnProperty(name = "app.seed.enabled", havingValue = "true")
@RequiredArgsConstructor
@Slf4j
public class DriverSeeder implements CommandLineRunner {

    private final DriverRepository driverRepository;

    @Override
    public void run(String... args) {
        if (driverRepository.count() == 0) {
            log.info("Seeding Driver data...");
            List<Driver> drivers = new ArrayList<>();

            drivers.add(createDriver("DRV-HCM-001", "Nguyễn Văn Hải", "0901234567", "hai.nv@example.com", "079090123456", "LCN-HCM-001", LicenseClass.E, 10, true, true));
            drivers.add(createDriver("DRV-DN-002", "Trần Quốc Hùng", "0912345678", "hung.tq@example.com", "048080234567", "LCN-DN-002", LicenseClass.D, 5, true, false));
            drivers.add(createDriver("DRV-HN-003", "Lê Minh Đức", "0987654321", null, "001090345678", "LCN-HN-003", LicenseClass.FC, 15, true, true));
            drivers.add(createDriver("DRV-CT-004", "Phạm Hoàng Sơn", "0976543210", "son.ph@example.com", "092090456789", "LCN-CT-004", LicenseClass.E, 8, true, true));
            drivers.add(createDriver("DRV-BD-005", "Huỳnh Văn Bánh", "0934567890", "banh.hv@example.com", "074090567890", "LCN-BD-005", LicenseClass.C, 3, false, false));
            drivers.add(createDriver("DRV-DNA-006", "Võ Trường Toản", "0945678901", null, "049090678901", "LCN-DNA-006", LicenseClass.E, 12, true, true));
            drivers.add(createDriver("DRV-HCM-007", "Đinh Tấn Tú", "0923456789", "tu.dt@example.com", "079090789012", "LCN-HCM-007", LicenseClass.D, 4, true, false));
            drivers.add(createDriver("DRV-HN-008", "Ngô Bá Khá", "0967890123", "kha.nb@example.com", "001090890123", "LCN-HN-008", LicenseClass.B2, 2, true, true));
            drivers.add(createDriver("DRV-HP-009", "Lý Thanh Hùng", "0909876543", null, "031090901234", "LCN-HP-009", LicenseClass.FC, 14, false, false));
            drivers.add(createDriver("DRV-HCM-010", "Bùi Vĩ Hào", "0919876543", "hao.bv@example.com", "079090012345", "LCN-HCM-010", LicenseClass.E, 7, true, true));

            driverRepository.saveAll(drivers);
            log.info("Seeded {} drivers successfully.", drivers.size());
        } else {
            log.info("Drivers already exist. Skipping seed.");
        }
    }

    private Driver createDriver(String code, String fullName, String phone, String email, String nationalId, String licenseNumber, LicenseClass licenseClass, int experience, boolean active, boolean available) {
        return Driver.builder()
                .code(code)
                .fullName(fullName)
                .phone(phone)
                .email(email)
                .dateOfBirth(LocalDate.of(1980 + (int)(Math.random() * 15), 1 + (int)(Math.random() * 11), 1 + (int)(Math.random() * 27)))
                .gender("Nam")
                .address("Địa chỉ " + code)
                .nationalId(nationalId)
                .licenseNumber(licenseNumber)
                .licenseClass(licenseClass)
                .licenseExpiryDate(LocalDate.now().plusYears(1 + (int)(Math.random() * 4)))
                .yearsOfExperience(experience)
                .active(active)
                .available(available)
                .build();
    }
}
