package com.quyen.bus_ticket_be;

import com.quyen.bus_ticket_be.repository.TripRepository;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

import java.time.LocalDateTime;
import java.util.UUID;

@SpringBootTest
public class TripRepositoryTest {

    @Autowired
    private TripRepository tripRepository;

    @Test
    public void testExistsOverlappingBusWithNullTripId() {
        try {
            boolean result = tripRepository.existsOverlappingBus(
                UUID.randomUUID(), null, LocalDateTime.now(), LocalDateTime.now().plusHours(1));
            System.out.println("Result: " + result);
        } catch (Exception e) {
            e.printStackTrace();
        }
    }
}
