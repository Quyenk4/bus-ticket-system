package com.quyen.bus_ticket_be;

import com.quyen.bus_ticket_be.dto.request.TripRequest;
import com.quyen.bus_ticket_be.entity.Bus;
import com.quyen.bus_ticket_be.entity.Driver;
import com.quyen.bus_ticket_be.entity.Route;
import com.quyen.bus_ticket_be.repository.BusRepository;
import com.quyen.bus_ticket_be.repository.DriverRepository;
import com.quyen.bus_ticket_be.repository.RouteRepository;
import com.quyen.bus_ticket_be.service.TripService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

import java.time.LocalDateTime;

@SpringBootTest
public class CreateTripDebug {

    @Autowired
    private TripService tripService;

    @Autowired
    private RouteRepository routeRepository;

    @Autowired
    private BusRepository busRepository;

    @Autowired
    private DriverRepository driverRepository;

    @Test
    public void debugCreateTrip() {
        try {
            Route route = routeRepository.findAll().stream().filter(Route::getActive).findFirst().orElse(null);
            Bus bus = busRepository.findAll().stream().filter(Bus::getActive).findFirst().orElse(null);
            Driver driver = driverRepository.findAll().stream().filter(Driver::getActive).findFirst().orElse(null);
            
            if (route == null || bus == null || driver == null) {
                System.out.println("Missing route, bus, or driver in DB to test");
                return;
            }
            
            TripRequest request = new TripRequest();
            request.setCode("TEST-TRIP-" + System.currentTimeMillis());
            request.setRouteId(route.getId());
            request.setBusId(bus.getId());
            request.setDriverId(driver.getId());
            request.setDepartureTime(LocalDateTime.now().plusDays(1));
            request.setEstimatedArrivalTime(LocalDateTime.now().plusDays(1).plusHours(2));
            request.setTicketPrice(150000L);
            
            tripService.createTrip(request);
            System.out.println("Trip created successfully!");
            
            // Try second trip to trigger duplicate constraint if any
            request.setCode("TEST-TRIP-2-" + System.currentTimeMillis());
            request.setDepartureTime(LocalDateTime.now().plusDays(2));
            request.setEstimatedArrivalTime(LocalDateTime.now().plusDays(2).plusHours(2));
            tripService.createTrip(request);
            System.out.println("Trip 2 created successfully!");
            
        } catch (Exception e) {
            System.out.println("====== CAUGHT EXCEPTION ======");
            e.printStackTrace();
            System.out.println("==============================");
        }
    }
}
