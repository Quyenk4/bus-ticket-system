package com.quyen.bus_ticket_be.seeder;

import com.quyen.bus_ticket_be.entity.*;
import com.quyen.bus_ticket_be.repository.*;
import com.quyen.bus_ticket_be.service.BusSeatGenerationService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.core.annotation.Order;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Component
@RequiredArgsConstructor
@Slf4j
@Order(2)
@ConditionalOnProperty(name = "app.seed.enabled", havingValue = "true")
public class DemoDataSeeder implements CommandLineRunner {

    private final StationRepository stationRepository;
    private final RouteRepository routeRepository;
    private final BusRepository busRepository;
    private final BusSeatRepository busSeatRepository;
    private final DriverRepository driverRepository;
    private final FareRepository fareRepository;
    private final TripRepository tripRepository;
    private final TripSeatRepository tripSeatRepository;
    private final BookingRepository bookingRepository;
    private final BookingSeatRepository bookingSeatRepository;
    private final BusSeatGenerationService busSeatGenerationService;

    @Override
    @Transactional
    public void run(String... args) throws Exception {
        log.info("Starting DemoDataSeeder...");

        seedStations();
        seedRoutes();
        seedBuses();
        seedDrivers();
        seedFares();
        seedTrips();
        seedBookings();

        log.info("DemoDataSeeder completed successfully.");
    }

    private void seedStations() {
        log.info("Seeding stations...");
        createStationIfNotExist("BX-MDONG", "Bến xe Miền Đông", "292 Đinh Bộ Lĩnh, Phường 26, Bình Thạnh", "Hồ Chí Minh", 10.8122, 106.7121);
        createStationIfNotExist("BX-MTAY", "Bến xe Miền Tây", "395 Kinh Dương Vương, An Lạc, Bình Tân", "Hồ Chí Minh", 10.7412, 106.6083);
        createStationIfNotExist("BX-TTDN", "Bến xe Trung tâm Đà Nẵng", "Tôn Đức Thắng, Hòa Minh, Liên Chiểu", "Đà Nẵng", 16.0612, 108.1724);
        createStationIfNotExist("BX-PNH", "Bến xe phía Nam Huế", "97 An Dương Vương, An Đông", "Huế", 16.4423, 107.5982);
        createStationIfNotExist("BX-MD", "Bến xe Mỹ Đình", "20 Phạm Hùng, Mỹ Đình 2, Nam Từ Liêm", "Hà Nội", 21.0282, 105.7784);
        createStationIfNotExist("BX-DL", "Bến xe Đà Lạt", "01 Tô Hiến Thành, Phường 3", "Đà Lạt", 11.9254, 108.4452);
        createStationIfNotExist("BX-NT", "Bến xe Nha Trang", "Đường 23/10, Vĩnh Trung", "Nha Trang", 12.2472, 109.1554);
        createStationIfNotExist("BX-CT", "Bến xe Cần Thơ", "Đường 91B, Hưng Thạnh, Cái Răng", "Cần Thơ", 10.0124, 105.7482);
    }

    private void createStationIfNotExist(String code, String name, String address, String province, Double lat, Double lng) {
        if (!stationRepository.existsByCode(code)) {
            Station station = Station.builder()
                    .code(code)
                    .name(name)
                    .address(address)
                    .province(province)
                    .latitude(lat != null ? BigDecimal.valueOf(lat) : null)
                    .longitude(lng != null ? java.math.BigDecimal.valueOf(lng) : null)
                    .active(true)
                    .build();
            stationRepository.save(station);
            log.info("Created station: {}", name);
        }
    }

    private void seedRoutes() {
        log.info("Seeding routes...");
        createRouteIfNotExist("R-SG-DL", "TP.HCM → Đà Lạt", "BX-MDONG", "BX-DL", new BigDecimal("310"), 360);
        createRouteIfNotExist("R-SG-NT", "TP.HCM → Nha Trang", "BX-MDONG", "BX-NT", new BigDecimal("430"), 480);
        createRouteIfNotExist("R-DN-HUE", "Đà Nẵng → Huế", "BX-TTDN", "BX-PNH", new BigDecimal("100"), 150);
        createRouteIfNotExist("R-HUE-HN", "Huế → Hà Nội", "BX-PNH", "BX-MD", new BigDecimal("670"), 780);
        createRouteIfNotExist("R-HN-HUE", "Hà Nội → Huế", "BX-MD", "BX-PNH", new BigDecimal("670"), 780);
        createRouteIfNotExist("R-CT-SG", "Cần Thơ → TP.HCM", "BX-CT", "BX-MTAY", new BigDecimal("170"), 210);
        createRouteIfNotExist("R-SG-CT", "TP.HCM → Cần Thơ", "BX-MTAY", "BX-CT", new BigDecimal("170"), 210);
    }

    private void createRouteIfNotExist(String code, String name, String depCode, String arrCode, BigDecimal distance, Integer duration) {
        if (!routeRepository.existsByCode(code)) {
            Station dep = stationRepository.findByCode(depCode)
                    .orElseThrow(() -> new RuntimeException("Dep station not found for code: " + depCode));
            Station arr = stationRepository.findByCode(arrCode)
                    .orElseThrow(() -> new RuntimeException("Arr station not found for code: " + arrCode));

            Route route = Route.builder()
                    .code(code)
                    .name(name)
                    .departureStation(dep)
                    .arrivalStation(arr)
                    .distanceKm(distance)
                    .estimatedDurationMinutes(duration)
                    .active(true)
                    .build();
            routeRepository.save(route);
            log.info("Created route: {}", name);
        }
    }

    private void seedBuses() {
        log.info("Seeding buses...");
        createBusIfNotExist("B-16", "Xe ghế ngồi 16 chỗ", "29F-161.61", BusType.SEAT_16, 16);
        createBusIfNotExist("B-29", "Xe ghế ngồi 29 chỗ", "29F-292.92", BusType.SEAT_29, 29);
        createBusIfNotExist("B-45", "Xe ghế ngồi 45 chỗ", "29F-454.54", BusType.SEAT_45, 45);
        createBusIfNotExist("B-S34", "Xe giường nằm 34 chỗ", "29F-343.43", BusType.SLEEPER_34, 34);
        createBusIfNotExist("B-S40", "Xe giường nằm 40 chỗ", "29F-404.04", BusType.SLEEPER_40, 40);
        createBusIfNotExist("B-V22", "Xe VIP 22 chỗ", "29F-222.22", BusType.VIP_22, 22);
    }

    private void createBusIfNotExist(String code, String name, String license, BusType type, int seatsCount) {
        if (!busRepository.existsByCodeAndDeletedAtIsNull(code)) {
            Bus bus = Bus.builder()
                    .code(code)
                    .name(name)
                    .licensePlate(license)
                    .busType(type)
                    .seatCount(seatsCount)
                    .active(true)
                    .build();

            List<BusSeat> seats = busSeatGenerationService.generateSeats(bus);
            bus.setSeats(seats);
            busRepository.save(bus);
            log.info("Created bus: {} ({}) with seats", name, license);
        }
    }

    private void seedDrivers() {
        log.info("Seeding drivers...");
        createDriverIfNotExist("D-001", "Nguyễn Văn Hùng", "0911000001", "driver1@test.com", "111222333", "TX-11111", LicenseClass.E);
        createDriverIfNotExist("D-002", "Lê Hoàng Nam", "0911000002", "driver2@test.com", "111222334", "TX-11112", LicenseClass.E);
        createDriverIfNotExist("D-003", "Trần Quốc Bảo", "0911000003", "driver3@test.com", "111222335", "TX-11113", LicenseClass.E);
        createDriverIfNotExist("D-004", "Phạm Minh Hải", "0911000004", "driver4@test.com", "111222336", "TX-11114", LicenseClass.E);
        createDriverIfNotExist("D-005", "Đỗ Hữu Phước", "0911000005", "driver5@test.com", "111222337", "TX-11115", LicenseClass.E);
        createDriverIfNotExist("D-006", "Vũ Đình Trọng", "0911000006", "driver6@test.com", "111222338", "TX-11116", LicenseClass.E);
        createDriverIfNotExist("D-007", "Ngô Xuân Mạnh", "0911000007", "driver7@test.com", "111222339", "TX-11117", LicenseClass.E);
        createDriverIfNotExist("D-008", "Bùi Văn Thái", "0911000008", "driver8@test.com", "111222340", "TX-11118", LicenseClass.E);
    }

    private void createDriverIfNotExist(String code, String fullName, String phone, String email, String nationalId, String licenseNum, LicenseClass licenseClass) {
        if (!driverRepository.existsByCodeAndDeletedAtIsNull(code)) {
            Driver driver = Driver.builder()
                    .code(code)
                    .fullName(fullName)
                    .phone(phone)
                    .email(email)
                    .dateOfBirth(LocalDate.of(1985, 5, 20))
                    .gender("Nam")
                    .address("Huế/Đà Nẵng/TP.HCM")
                    .nationalId(nationalId)
                    .licenseNumber(licenseNum)
                    .licenseClass(licenseClass)
                    .licenseExpiryDate(LocalDate.now().plusYears(5))
                    .yearsOfExperience(8)
                    .active(true)
                    .available(true)
                    .build();
            driverRepository.save(driver);
            log.info("Created driver: {}", fullName);
        }
    }

    private void seedFares() {
        log.info("Seeding fares...");
        createFareIfNotExist("F-HUE-HN-S40", "R-HUE-HN", BusType.SLEEPER_40, new BigDecimal("350000"));
        createFareIfNotExist("F-HUE-HN-V22", "R-HUE-HN", BusType.VIP_22, new BigDecimal("520000"));
        createFareIfNotExist("F-HN-HUE-S40", "R-HN-HUE", BusType.SLEEPER_40, new BigDecimal("350000"));
        createFareIfNotExist("F-SG-DL-V22", "R-SG-DL", BusType.VIP_22, new BigDecimal("450000"));
        createFareIfNotExist("F-SG-NT-S40", "R-SG-NT", BusType.SLEEPER_40, new BigDecimal("320000"));
        createFareIfNotExist("F-DN-HUE-S29", "R-DN-HUE", BusType.SEAT_29, new BigDecimal("120000"));
        createFareIfNotExist("F-CT-SG-S45", "R-CT-SG", BusType.SEAT_45, new BigDecimal("180000"));
    }

    private void createFareIfNotExist(String code, String routeCode, BusType busType, BigDecimal price) {
        if (!fareRepository.findByCode(code).isPresent()) {
            Route route = routeRepository.findByCode(routeCode)
                    .orElseThrow(() -> new RuntimeException("Route not found for code: " + routeCode));

            Fare fare = Fare.builder()
                    .code(code)
                    .route(route)
                    .busType(busType)
                    .price(price)
                    .currency("VND")
                    .active(true)
                    .build();
            fareRepository.save(fare);
            log.info("Created fare: {} - {} - {}", route.getName(), busType, price);
        }
    }

    private void seedTrips() {
        log.info("Seeding trips...");

        // Dates: Today, Tomorrow (T+1), T+2, T+3
        LocalDate today = LocalDate.now();
        LocalDate tomorrow = today.plusDays(1);
        LocalDate dayAfterTomorrow = today.plusDays(2);
        LocalDate threeDaysLater = today.plusDays(3);

        LocalDate[] dates = {today, tomorrow, dayAfterTomorrow, threeDaysLater};

        int tripCounter = 1;
        for (LocalDate date : dates) {
            boolean isTomorrow = date.equals(tomorrow);

            // 1. Route: Huế → Hà Nội (R-HUE-HN)
            // Trip 1: Sleeper 40, departing at 08:00 AM, duration 11h
            createTripIfNotExist(
                    String.format("T-HUEHN-S40-%03d", tripCounter++),
                    "R-HUE-HN",
                    "B-S40",
                    "D-001",
                    LocalDateTime.of(date, LocalTime.of(8, 0)),
                    LocalDateTime.of(date, LocalTime.of(19, 0)),
                    350000L
            );

            // Trip 2: VIP 22, departing at 07:00 PM, duration 11h
            createTripIfNotExist(
                    String.format("T-HUEHN-V22-%03d", tripCounter++),
                    "R-HUE-HN",
                    "B-V22",
                    "D-002",
                    LocalDateTime.of(date, LocalTime.of(19, 0)),
                    LocalDateTime.of(date.plusDays(1), LocalTime.of(6, 0)),
                    520000L
            );

            // 2. Route: TP.HCM → Đà Lạt (R-SG-DL)
            // Trip 1: VIP 22, departing at 09:00 AM, duration 6.5h
            createTripIfNotExist(
                    String.format("T-SGDL-V22-%03d", tripCounter++),
                    "R-SG-DL",
                    "B-V22",
                    "D-003",
                    LocalDateTime.of(date, LocalTime.of(9, 0)),
                    LocalDateTime.of(date, LocalTime.of(15, 30)),
                    450000L
            );

            // Trip 2: Sleeper 40 (or different bus) at 10:00 PM, duration 7h
            createTripIfNotExist(
                    String.format("T-SGDL-S40-%03d", tripCounter++),
                    "R-SG-DL",
                    "B-S40",
                    "D-004",
                    LocalDateTime.of(date, LocalTime.of(22, 0)),
                    LocalDateTime.of(date.plusDays(1), LocalTime.of(5, 0)),
                    350000L // Let's use 350000 or custom price
            );

            // 3. Route: Đà Nẵng → Huế (R-DN-HUE)
            // Trip 1: Seat 29, departing at 07:00 AM, duration 2.5h
            createTripIfNotExist(
                    String.format("T-DNHUE-S29-%03d", tripCounter++),
                    "R-DN-HUE",
                    "B-29",
                    "D-005",
                    LocalDateTime.of(date, LocalTime.of(7, 0)),
                    LocalDateTime.of(date, LocalTime.of(9, 30)),
                    120000L
            );

            // Trip 2: Seat 29, departing at 02:00 PM, duration 2.5h
            createTripIfNotExist(
                    String.format("T-DNHUE-S29B-%03d", tripCounter++),
                    "R-DN-HUE",
                    "B-29",
                    "D-006",
                    LocalDateTime.of(date, LocalTime.of(14, 0)),
                    LocalDateTime.of(date, LocalTime.of(16, 30)),
                    120000L
            );
        }
    }

    private void createTripIfNotExist(String code, String routeCode, String busCode, String driverCode, LocalDateTime dep, LocalDateTime arr, Long price) {
        if (!tripRepository.existsByCode(code)) {
            Route route = routeRepository.findByCode(routeCode)
                    .orElseThrow(() -> new RuntimeException("Route not found: " + routeCode));
            Bus bus = busRepository.findByCodeAndDeletedAtIsNull(busCode)
                    .orElseThrow(() -> new RuntimeException("Bus not found: " + busCode));
            Driver driver = driverRepository.findByCodeAndDeletedAtIsNull(driverCode)
                    .orElseThrow(() -> new RuntimeException("Driver not found: " + driverCode));

            // Check overlaps to keep scheduling clean and error-free
            if (tripRepository.existsOverlappingBus(bus.getId(), null, dep, arr)) {
                log.warn("Bus {} has overlapping trips for time {} - {}. Skipping trip creation.", busCode, dep, arr);
                return;
            }
            if (tripRepository.existsOverlappingDriver(driver.getId(), null, dep, arr)) {
                log.warn("Driver {} has overlapping trips for time {} - {}. Skipping trip creation.", driverCode, dep, arr);
                return;
            }

            Trip trip = Trip.builder()
                    .code(code)
                    .route(route)
                    .bus(bus)
                    .driver(driver)
                    .departureTime(dep)
                    .estimatedArrivalTime(arr)
                    .ticketPrice(price)
                    .status(TripStatus.SCHEDULED)
                    .active(true)
                    .build();

            Trip savedTrip = tripRepository.save(trip);
            log.info("Created trip: {} - Route: {} - Dep: {}", code, route.getName(), dep);

            // Generate TripSeats snapshots
            List<BusSeat> busSeats = busSeatRepository.findAllByBus_IdOrderByFloorNoAscRowIndexAscColumnIndexAscSeatNumberAsc(bus.getId());
            List<TripSeat> tripSeats = new ArrayList<>();
            
            int seatIdx = 0;
            for (BusSeat bs : busSeats) {
                // To support testing all color schemes:
                // Let's set some seats to BLOCKED, BOOKED, or HOLDING for the FIRST seeded trip of each route
                TripSeatStatus status = TripSeatStatus.AVAILABLE;
                
                if (code.endsWith("001") || code.endsWith("002")) {
                    if (seatIdx == 1) status = TripSeatStatus.BOOKED;   // Red
                    else if (seatIdx == 2) status = TripSeatStatus.HOLDING; // Yellow
                    else if (seatIdx == 3) status = TripSeatStatus.BLOCKED; // Grey
                }
                
                tripSeats.add(TripSeat.builder()
                        .trip(savedTrip)
                        .busSeat(bs)
                        .seatNumber(bs.getSeatNumber())
                        .floorNo(bs.getFloorNo())
                        .rowIndex(bs.getRowIndex())
                        .columnIndex(bs.getColumnIndex())
                        .seatType(bs.getSeatType())
                        .status(status)
                        .price(price)
                        .active(true)
                        .build());
                seatIdx++;
            }
            tripSeatRepository.saveAll(tripSeats);
        }
    }

    private void seedBookings() {
        log.info("Seeding bookings...");
        // Look up the first trip to seed bookings
        List<Trip> trips = tripRepository.findAll();
        if (trips.isEmpty()) {
            log.warn("No trips available to seed bookings.");
            return;
        }

        Trip testTrip = trips.get(0);
        
        // Seed 3 test bookings for search filters testing: PAID, PENDING_PAYMENT, CANCELLED
        createBookingIfNotExist("BOOK-20260522-0001", testTrip, "Khách hàng Đã Thanh Toán", "0901234561", "paid@test.com", BookingStatus.PAID, new BigDecimal("350000"), "A01");
        createBookingIfNotExist("BOOK-20260522-0002", testTrip, "Khách hàng Chờ Thanh Toán", "0901234562", "pending@test.com", BookingStatus.PENDING_PAYMENT, new BigDecimal("350000"), "A02");
        createBookingIfNotExist("BOOK-20260522-0003", testTrip, "Khách hàng Đã Hủy", "0901234563", "cancelled@test.com", BookingStatus.CANCELLED, new BigDecimal("350000"), "A03");
    }

    private void createBookingIfNotExist(String code, Trip trip, String name, String phone, String email, BookingStatus status, BigDecimal amount, String seatNum) {
        if (!bookingRepository.existsByCode(code)) {
            Booking booking = Booking.builder()
                    .code(code)
                    .trip(trip)
                    .customerName(name)
                    .customerPhone(phone)
                    .customerEmail(email)
                    .bookingType(BookingType.COUNTER)
                    .status(status)
                    .totalAmount(amount)
                    .expiresAt(LocalDateTime.now().plusHours(1))
                    .note("Dữ liệu mẫu seeder")
                    .build();

            // Find matching TripSeat and book it
            Optional<TripSeat> tsOpt = tripSeatRepository.findByTripIdOrderByFloorNoAscRowIndexAscColumnIndexAscSeatNumberAsc(trip.getId())
                    .stream()
                    .filter(ts -> ts.getSeatNumber().equals(seatNum))
                    .findFirst();

            if (tsOpt.isPresent()) {
                TripSeat ts = tsOpt.get();
                // Set seat status based on booking status
                if (status == BookingStatus.PAID) {
                    ts.setStatus(TripSeatStatus.BOOKED);
                } else if (status == BookingStatus.PENDING_PAYMENT) {
                    ts.setStatus(TripSeatStatus.HOLDING);
                } else {
                    ts.setStatus(TripSeatStatus.AVAILABLE);
                }
                tripSeatRepository.save(ts);

                Booking savedBooking = bookingRepository.save(booking);

                BookingSeat bs = BookingSeat.builder()
                        .booking(savedBooking)
                        .tripSeat(ts)
                        .seatNumber(seatNum)
                        .price(amount)
                        .build();
                bookingSeatRepository.save(bs);

                log.info("Created booking: {} (Status: {}) for seat: {}", code, status, seatNum);
            }
        }
    }
}
