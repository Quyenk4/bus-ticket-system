package com.quyen.bus_ticket_be.seeder;

import com.quyen.bus_ticket_be.entity.Role;
import com.quyen.bus_ticket_be.entity.User;
import com.quyen.bus_ticket_be.repository.RoleRepository;
import com.quyen.bus_ticket_be.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.core.annotation.Order;
import org.springframework.stereotype.Component;

import java.util.List;
import java.util.Optional;
import java.util.Set;

@Component
@RequiredArgsConstructor
@Slf4j
@Order(1)
@ConditionalOnProperty(name = "app.seed.enabled", havingValue = "true")
public class SafeAuthSeeder implements CommandLineRunner {

    private final UserRepository userRepository;
    private final RoleRepository roleRepository;

    @Value("${app.seed.auth.force-reset:false}")
    private boolean forceReset;

    private static final String DEFAULT_HASH = "$2a$10$DbRP8UZV92r0mkRFnYXc5efJHlJPOqZ1Ix9cAY0lWWUdRpav/g8c."; // password: 123456

    @Override
    public void run(String... args) throws Exception {
        log.info("Starting SafeAuthSeeder...");

        // 1. Seed Roles
        List<String> requiredRoles = List.of("ADMIN", "STAFF", "DRIVER", "CUSTOMER");
        for (String roleName : requiredRoles) {
            if (roleRepository.findByName(roleName).isEmpty()) {
                roleRepository.save(new Role(null, roleName));
                log.info("Created role: {}", roleName);
            }
        }

        // 2. Seed Users
        seedUser("admin@test.com", "Quản trị viên hệ thống", "ADMIN", "0909000001");
        seedUser("staff@test.com", "Nhân viên bán vé", "STAFF", "0909000002");
        // driver1@test.com matches Driver profile D-001 (email = driver1@test.com) in DemoDataSeeder
        seedUser("driver1@test.com", "Tài xế Nguyễn Văn Hùng", "DRIVER", "0911000001");
        seedUser("customer@test.com", "Khách hàng", "CUSTOMER", "0909000004");


        log.info("SafeAuthSeeder completed.");
    }

    private void seedUser(String email, String fullName, String roleName, String phone) {
        Optional<User> userOpt = userRepository.findByEmail(email);
        Role role = roleRepository.findByName(roleName)
                .orElseThrow(() -> new RuntimeException("Role not found: " + roleName));

        if (userOpt.isEmpty()) {
            User newUser = User.builder()
                    .email(email)
                    .fullName(fullName)
                    .password(DEFAULT_HASH)
                    .phone(phone)
                    .isActive(true)
                    .roles(Set.of(role))
                    .build();
            userRepository.save(newUser);
            log.info("Created user: {}", email);
        } else {
            User existingUser = userOpt.get();
            boolean updated = false;

            if (forceReset && !existingUser.getPassword().equals(DEFAULT_HASH)) {
                existingUser.setPassword(DEFAULT_HASH);
                updated = true;
                log.info("Force reset password for user: {}", email);
            }

            if (!existingUser.getRoles().contains(role)) {
                existingUser.getRoles().add(role);
                updated = true;
                log.info("Added role {} to user: {}", roleName, email);
            }

            if (updated) {
                userRepository.save(existingUser);
            }
        }
    }
}
