package com.quyen.bus_ticket_be.config;

import com.quyen.bus_ticket_be.dto.request.BusRequest;
import com.quyen.bus_ticket_be.entity.BusType;
import com.quyen.bus_ticket_be.repository.BusRepository;
import com.quyen.bus_ticket_be.service.BusService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Component;

@Slf4j
@Component
@RequiredArgsConstructor
@ConditionalOnProperty(name = "app.seed.enabled", havingValue = "true")
public class BusSeeder implements CommandLineRunner {

    private final BusRepository busRepository;
    private final BusService busService;
    private final JdbcTemplate jdbcTemplate;

    @Override
    public void run(String... args) throws Exception {
        log.info("Migrating old BusType enums...");
        try {
            jdbcTemplate.update("UPDATE buses SET bus_type = 'SEAT_45' WHERE bus_type = 'SEAT'");
            jdbcTemplate.update("UPDATE buses SET bus_type = 'SLEEPER_40' WHERE bus_type = 'SLEEPER'");
            jdbcTemplate.update("UPDATE buses SET bus_type = 'VIP_22' WHERE bus_type = 'LIMOUSINE'");
            jdbcTemplate.update("UPDATE buses SET bus_type = 'VIP_22' WHERE bus_type = 'VIP'");
            
            // Delete old seats for test buses that had wrong layout
            jdbcTemplate.update("DELETE FROM bus_seats WHERE bus_id IN (SELECT id FROM buses WHERE code LIKE 'BUS-%')");
            log.info("Migration of old BusType enums completed.");
        } catch (Exception e) {
            log.warn("Migration failed or not needed: {}", e.getMessage());
        }
        if (busRepository.count() == 0) {
            log.info("No buses found in database. Seeding initial test buses...");
            try {
                // Seed 1: SEAT type (Xe ghế ngồi 45)
                BusRequest seatBus = new BusRequest();
                seatBus.setCode("BUS-SEAT-001");
                seatBus.setName("Xe Ghế Ngồi 45 Chỗ");
                seatBus.setLicensePlate("51B-123.45");
                seatBus.setBusType(BusType.SEAT_45);
                busService.createBus(seatBus);

                // Seed 2: SLEEPER type (Xe giường nằm)
                BusRequest sleeperBus = new BusRequest();
                sleeperBus.setCode("BUS-SLEEP-001");
                sleeperBus.setName("Xe Giường Nằm 34 Chỗ");
                sleeperBus.setLicensePlate("51B-987.65");
                sleeperBus.setBusType(BusType.SLEEPER_34);
                busService.createBus(sleeperBus);

                // Seed 3: LIMOUSINE type (Xe limousine)
                BusRequest limoBus = new BusRequest();
                limoBus.setCode("BUS-LIMO-001");
                limoBus.setName("Xe VIP 22 Chỗ");
                limoBus.setLicensePlate("51B-111.22");
                limoBus.setBusType(BusType.VIP_22);
                busService.createBus(limoBus);

                log.info("Bus seed completed successfully.");
            } catch (Exception e) {
                log.error("Error occurred while seeding buses: {}", e.getMessage(), e);
            }
        } else {
            log.info("Buses already exist in database. Skipping seed.");
            // Re-generate seats for test buses if deleted by migration
            try {
                busRepository.findAll().forEach(bus -> {
                    if (bus.getCode().startsWith("BUS-") && bus.getSeats().isEmpty()) {
                        log.info("Regenerating seats for test bus: {}", bus.getCode());
                        busService.updateBus(bus.getId(), mapToRequest(bus));
                    }
                });
            } catch (Exception e) {
                log.warn("Could not regenerate seats: {}", e.getMessage());
            }
        }
    }

    private BusRequest mapToRequest(com.quyen.bus_ticket_be.entity.Bus bus) {
        BusRequest req = new BusRequest();
        req.setCode(bus.getCode());
        req.setName(bus.getName());
        req.setLicensePlate(bus.getLicensePlate());
        req.setBusType(bus.getBusType());
        return req;
    }
}
