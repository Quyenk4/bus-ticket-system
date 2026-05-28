package com.quyen.bus_ticket_be.seeder;

import com.quyen.bus_ticket_be.entity.StaffPosition;
import com.quyen.bus_ticket_be.entity.StaffProfile;
import com.quyen.bus_ticket_be.entity.User;
import com.quyen.bus_ticket_be.repository.StaffProfileRepository;
import com.quyen.bus_ticket_be.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.core.annotation.Order;
import org.springframework.stereotype.Component;

import java.util.Optional;

@Component
@RequiredArgsConstructor
@Slf4j
@Order(3)
@ConditionalOnProperty(name = "app.seed.enabled", havingValue = "true")
public class StaffProfileSeeder implements CommandLineRunner {

    private final StaffProfileRepository staffProfileRepository;
    private final UserRepository userRepository;

    @Override
    public void run(String... args) throws Exception {
        log.info("Starting StaffProfileSeeder...");

        // Only seed if staff_profiles table is empty
        if (staffProfileRepository.countAllRaw() == 0) {
            log.info("Seeding default staff profiles...");

            // 1. STF-SELLER-001 (Ticket Seller)
            // Attempt to search for existing seeded staff user "staff@test.com"
            Optional<User> staffUserOpt = userRepository.findByEmail("staff@test.com");
            User linkedUser = staffUserOpt.orElse(null);
            
            StaffProfile seller = StaffProfile.builder()
                    .staffCode("STF-SELLER-001")
                    .fullName("Nhân viên bán vé")
                    .phone("0909000002")
                    .email(linkedUser != null ? linkedUser.getEmail() : "seller1@test.com")
                    .position(StaffPosition.TICKET_SELLER)
                    .user(linkedUser)
                    .active(true)
                    .build();
            staffProfileRepository.save(seller);
            log.info("Seeded staff profile STF-SELLER-001 (linked to staff@test.com: {})", linkedUser != null);

            // 2. STF-OPS-001 (Operator)
            StaffProfile operator = StaffProfile.builder()
                    .staffCode("STF-OPS-001")
                    .fullName("Nguyễn Văn Điều Hành")
                    .phone("0909000088")
                    .email("operator1@test.com")
                    .position(StaffPosition.OPERATOR)
                    .user(null)
                    .active(true)
                    .build();
            staffProfileRepository.save(operator);
            log.info("Seeded staff profile STF-OPS-001");

            // 3. STF-CHECKIN-001 (Check-in Staff)
            StaffProfile checkin = StaffProfile.builder()
                    .staffCode("STF-CHECKIN-001")
                    .fullName("Trần Văn Soát Vé")
                    .phone("0909000099")
                    .email("checkin1@test.com")
                    .position(StaffPosition.CHECKIN_STAFF)
                    .user(null)
                    .active(true)
                    .build();
            staffProfileRepository.save(checkin);
            log.info("Seeded staff profile STF-CHECKIN-001");

        } else {
            log.info("Staff profiles already seeded. Skipping.");
        }

        log.info("StaffProfileSeeder completed.");
    }
}
