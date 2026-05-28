package com.quyen.bus_ticket_be.seeder;

import com.quyen.bus_ticket_be.entity.BusType;
import com.quyen.bus_ticket_be.entity.Fare;
import com.quyen.bus_ticket_be.entity.Route;
import com.quyen.bus_ticket_be.repository.FareRepository;
import com.quyen.bus_ticket_be.repository.RouteRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.util.List;

@Component
@RequiredArgsConstructor
@Slf4j
public class FareSeeder implements CommandLineRunner {

    private final FareRepository fareRepository;
    private final RouteRepository routeRepository;

    @Value("${app.seed.enabled:false}")
    private boolean seedEnabled;

    @Override
    public void run(String... args) {
        if (!seedEnabled) {
            log.info("FareSeeder is disabled.");
            return;
        }

        if (fareRepository.count() > 0) {
            log.info("Fares already seeded. Skipping FareSeeder.");
            return;
        }

        List<Route> activeRoutes = routeRepository.findAll().stream()
                .filter(r -> Boolean.TRUE.equals(r.getActive()))
                .toList();

        if (activeRoutes.isEmpty()) {
            log.warn("No active routes found. Skipping FareSeeder.");
            return;
        }

        log.info("Starting FareSeeder...");

        int fareCount = 1;
        for (Route route : activeRoutes) {
            // SEAT + NORMAL
            fareRepository.save(Fare.builder()
                    .code(String.format("FARE-%03d-S", fareCount++))
                    .route(route)
                    .busType(BusType.SEAT_29)
                    .price(new BigDecimal("150000"))
                    .currency("VND")
                    .active(true)
                    .build());

            // SLEEPER + BED
            fareRepository.save(Fare.builder()
                    .code(String.format("FARE-%03d-B", fareCount++))
                    .route(route)
                    .busType(BusType.SLEEPER_34)
                    .price(new BigDecimal("300000"))
                    .currency("VND")
                    .active(true)
                    .build());

            // LIMOUSINE + VIP
            fareRepository.save(Fare.builder()
                    .code(String.format("FARE-%03d-V", fareCount++))
                    .route(route)
                    .busType(BusType.VIP_22)
                    .price(new BigDecimal("450000"))
                    .currency("VND")
                    .active(true)
                    .build());
        }

        log.info("FareSeeder completed successfully. Seeded {} fares.", (fareCount - 1));
    }
}
