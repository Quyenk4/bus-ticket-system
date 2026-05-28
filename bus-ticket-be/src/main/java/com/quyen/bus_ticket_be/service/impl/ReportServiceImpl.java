package com.quyen.bus_ticket_be.service.impl;

import com.quyen.bus_ticket_be.dto.response.*;
import com.quyen.bus_ticket_be.entity.*;
import com.quyen.bus_ticket_be.exception.AppException;
import com.quyen.bus_ticket_be.exception.ErrorCode;
import com.quyen.bus_ticket_be.repository.*;
import com.quyen.bus_ticket_be.service.ReportService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.time.format.DateTimeFormatter;
import java.time.temporal.TemporalAdjusters;
import java.util.*;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class ReportServiceImpl implements ReportService {

    private final PaymentRepository paymentRepository;
    private final BookingRepository bookingRepository;
    private final TicketRepository ticketRepository;
    private final TripRepository tripRepository;

    @Override
    public DashboardReportResponse getDashboard() {
        LocalDate today = LocalDate.now();
        LocalDateTime startOfToday = startOfDay(today);
        LocalDateTime endOfToday = endOfDay(today);

        LocalDateTime startOfMonth = today.withDayOfMonth(1).atStartOfDay();
        LocalDateTime endOfMonth = today.with(TemporalAdjusters.lastDayOfMonth()).atTime(LocalTime.MAX);

        // 1. Revenue Today & This Month
        BigDecimal revToday = paymentRepository.sumSuccessPaymentsAmountBetween(startOfToday, endOfToday);
        if (revToday == null) revToday = BigDecimal.ZERO.setScale(2, RoundingMode.HALF_UP);
        else revToday = revToday.setScale(2, RoundingMode.HALF_UP);

        BigDecimal revThisMonth = paymentRepository.sumSuccessPaymentsAmountBetween(startOfMonth, endOfMonth);
        if (revThisMonth == null) revThisMonth = BigDecimal.ZERO.setScale(2, RoundingMode.HALF_UP);
        else revThisMonth = revThisMonth.setScale(2, RoundingMode.HALF_UP);

        // 2. Booking, Ticket and Trip tallies today
        long bookingsToday = bookingRepository.countBookingsCreatedBetween(startOfToday, endOfToday);

        long issuedToday = ticketRepository.countByStatusAndCreatedAtBetween(TicketStatus.ISSUED, startOfToday, endOfToday);
        long checkedInTodayTicket = ticketRepository.countByStatusAndCreatedAtBetween(TicketStatus.CHECKED_IN, startOfToday, endOfToday);
        long ticketsSoldToday = issuedToday + checkedInTodayTicket; // Ticket.status IN (ISSUED, CHECKED_IN)

        long tripsToday = tripRepository.countTripsDepartingBetween(startOfToday, endOfToday);
        long completedTripsToday = tripRepository.countTripsDepartingByStatusBetween(TripStatus.COMPLETED, startOfToday, endOfToday);
        
        // Ticket.status = CHECKED_IN and checkedInAt within today
        long checkedInToday = ticketRepository.countCheckedInTicketsBetween(startOfToday, endOfToday);

        // 3. System status totals
        long pendingPayments = bookingRepository.countAllPendingPaymentBookings();
        long activeTrips = tripRepository.countAllActiveTrips();

        // 4. Occupancy Rate Today
        Long totalSeatsToday = tripRepository.sumTotalSeatsDepartingBetween(startOfToday, endOfToday);
        Long bookedSeatsToday = ticketRepository.countBookedTicketsForTripsDepartingBetween(startOfToday, endOfToday);

        long totalSeats = totalSeatsToday != null ? totalSeatsToday : 0L;
        long bookedSeats = bookedSeatsToday != null ? bookedSeatsToday : 0L;

        double occupancyRateToday = 0.0;
        if (totalSeats > 0) {
            occupancyRateToday = roundTo2Decimals(((double) bookedSeats / totalSeats) * 100.0);
        }

        return DashboardReportResponse.builder()
                .totalRevenueToday(revToday)
                .totalRevenueThisMonth(revThisMonth)
                .totalBookingsToday(bookingsToday)
                .totalTicketsSoldToday(ticketsSoldToday)
                .totalTripsToday(tripsToday)
                .totalCompletedTripsToday(completedTripsToday)
                .totalCheckedInToday(checkedInToday)
                .totalPendingPayments(pendingPayments)
                .totalActiveTrips(activeTrips)
                .occupancyRateToday(occupancyRateToday)
                .build();
    }

    @Override
    public RevenueReportResponse getRevenueReport(LocalDate dateFrom, LocalDate dateTo, ReportGroupBy groupBy) {
        LocalDate finalizedFrom = defaultDateFrom(dateFrom);
        LocalDate finalizedTo = defaultDateTo(dateTo);
        validateDateRange(finalizedFrom, finalizedTo);

        LocalDateTime start = startOfDay(finalizedFrom);
        LocalDateTime end = endOfDay(finalizedTo);

        List<Object[]> projections = paymentRepository.findSuccessPaymentsProjectionBetween(start, end);

        BigDecimal totalRevenue = BigDecimal.ZERO.setScale(2, RoundingMode.HALF_UP);
        long totalPayments = projections.size();

        Map<String, List<Object[]>> grouped = new LinkedHashMap<>();

        DateTimeFormatter dailyFormatter = DateTimeFormatter.ofPattern("yyyy-MM-dd");
        DateTimeFormatter monthlyFormatter = DateTimeFormatter.ofPattern("yyyy-MM");

        for (Object[] proj : projections) {
            LocalDateTime paidAt = (LocalDateTime) proj[0];
            BigDecimal amount = (BigDecimal) proj[1];
            String routeName = (String) proj[2];

            totalRevenue = totalRevenue.add(amount);

            String groupLabel;
            if (groupBy == ReportGroupBy.DAILY) {
                groupLabel = paidAt.format(dailyFormatter);
            } else if (groupBy == ReportGroupBy.MONTHLY) {
                groupLabel = paidAt.format(monthlyFormatter);
            } else {
                groupLabel = routeName != null ? routeName : "Không xác định";
            }

            grouped.computeIfAbsent(groupLabel, k -> new ArrayList<>()).add(proj);
        }

        List<RevenueReportItem> items = new ArrayList<>();
        for (Map.Entry<String, List<Object[]>> entry : grouped.entrySet()) {
            BigDecimal groupRev = BigDecimal.ZERO.setScale(2, RoundingMode.HALF_UP);
            for (Object[] proj : entry.getValue()) {
                groupRev = groupRev.add((BigDecimal) proj[1]);
            }
            items.add(RevenueReportItem.builder()
                    .label(entry.getKey())
                    .revenue(groupRev)
                    .paymentCount(entry.getValue().size())
                    .build());
        }

        // Sort items
        if (groupBy == ReportGroupBy.DAILY || groupBy == ReportGroupBy.MONTHLY) {
            items.sort(Comparator.comparing(RevenueReportItem::getLabel));
        } else {
            // Sort routes by revenue DESC
            items.sort((a, b) -> b.getRevenue().compareTo(a.getRevenue()));
        }

        return RevenueReportResponse.builder()
                .totalRevenue(totalRevenue)
                .totalPayments(totalPayments)
                .items(items)
                .build();
    }

    @Override
    public TripReportResponse getTripReport(LocalDate dateFrom, LocalDate dateTo, TripStatus status) {
        LocalDate finalizedFrom = defaultDateFrom(dateFrom);
        LocalDate finalizedTo = defaultDateTo(dateTo);
        validateDateRange(finalizedFrom, finalizedTo);

        LocalDateTime start = startOfDay(finalizedFrom);
        LocalDateTime end = endOfDay(finalizedTo);

        // Fetch counts for summary cards
        long totalTrips = tripRepository.countTripsDepartingBetween(start, end);
        long scheduledTrips = tripRepository.countTripsDepartingByStatusBetween(TripStatus.SCHEDULED, start, end);
        long boardingTrips = tripRepository.countTripsDepartingByStatusBetween(TripStatus.BOARDING, start, end);
        long runningTrips = tripRepository.countTripsDepartingByStatusBetween(TripStatus.RUNNING, start, end);
        long completedTrips = tripRepository.countTripsDepartingByStatusBetween(TripStatus.COMPLETED, start, end);
        long cancelledTrips = tripRepository.countTripsDepartingByStatusBetween(TripStatus.CANCELLED, start, end);

        List<Object[]> rawItems = tripRepository.findTripReportItemsBetween(start, end, status);
        List<TripReportItem> items = rawItems.stream().map(row -> {
            Trip trip = (Trip) row[0];
            long bookedSeats = (Long) row[1];
            long checkedInCount = (Long) row[2];

            int totalSeats = trip.getBus().getSeatCount();
            double occupancyRate = 0.0;
            if (totalSeats > 0) {
                occupancyRate = roundTo2Decimals(((double) bookedSeats / totalSeats) * 100.0);
            }

            return TripReportItem.builder()
                    .tripId(trip.getId())
                    .tripCode(trip.getCode())
                    .routeName(trip.getRoute().getName())
                    .departureTime(trip.getDepartureTime())
                    .status(trip.getStatus())
                    .statusLabel(getTripStatusLabel(trip.getStatus()))
                    .totalSeats(totalSeats)
                    .bookedSeats((int) bookedSeats)
                    .checkedInCount((int) checkedInCount)
                    .occupancyRate(occupancyRate)
                    .build();
        }).collect(Collectors.toList());

        return TripReportResponse.builder()
                .totalTrips(totalTrips)
                .scheduledTrips(scheduledTrips)
                .boardingTrips(boardingTrips)
                .runningTrips(runningTrips)
                .completedTrips(completedTrips)
                .cancelledTrips(cancelledTrips)
                .items(items)
                .build();
    }

    @Override
    public TicketReportResponse getTicketReport(LocalDate dateFrom, LocalDate dateTo) {
        LocalDate finalizedFrom = defaultDateFrom(dateFrom);
        LocalDate finalizedTo = defaultDateTo(dateTo);
        validateDateRange(finalizedFrom, finalizedTo);

        LocalDateTime start = startOfDay(finalizedFrom);
        LocalDateTime end = endOfDay(finalizedTo);

        long issued = ticketRepository.countByStatusAndCreatedAtBetween(TicketStatus.ISSUED, start, end);
        long checkedIn = ticketRepository.countByStatusAndCreatedAtBetween(TicketStatus.CHECKED_IN, start, end);
        long cancelled = ticketRepository.countByStatusAndCreatedAtBetween(TicketStatus.CANCELLED, start, end);

        long totalTickets = issued + checkedIn + cancelled;

        double checkInRate = 0.0;
        long activeTickets = issued + checkedIn;
        if (activeTickets > 0) {
            checkInRate = roundTo2Decimals(((double) checkedIn / activeTickets) * 100.0);
        }

        return TicketReportResponse.builder()
                .totalTickets(totalTickets)
                .issuedTickets(issued)
                .checkedInTickets(checkedIn)
                .cancelledTickets(cancelled)
                .checkInRate(checkInRate)
                .build();
    }

    @Override
    public TopRouteReportResponse getTopRoutes(LocalDate dateFrom, LocalDate dateTo, int limit) {
        LocalDate finalizedFrom = defaultDateFrom(dateFrom);
        LocalDate finalizedTo = defaultDateTo(dateTo);
        validateDateRange(finalizedFrom, finalizedTo);

        LocalDateTime start = startOfDay(finalizedFrom);
        LocalDateTime end = endOfDay(finalizedTo);

        int finalLimit = limit <= 0 ? 5 : limit;

        // 1. Fetch tickets sold grouped by Route
        List<Object[]> ticketsProj = ticketRepository.countTicketsSoldGroupByRouteBetween(start, end);
        Map<UUID, Long> routeTicketsMap = new HashMap<>();
        Map<UUID, String> routeNameMap = new HashMap<>();
        for (Object[] proj : ticketsProj) {
            UUID routeId = (UUID) proj[0];
            String routeName = (String) proj[1];
            Long count = (Long) proj[2];
            routeTicketsMap.put(routeId, count);
            routeNameMap.put(routeId, routeName);
        }

        // 2. Fetch revenue grouped by Route
        List<Object[]> revenueProj = paymentRepository.sumRevenueGroupByRouteBetween(start, end);
        Map<UUID, BigDecimal> routeRevenueMap = new HashMap<>();
        for (Object[] proj : revenueProj) {
            UUID routeId = (UUID) proj[0];
            String routeName = (String) proj[1];
            BigDecimal revenue = (BigDecimal) proj[2];
            routeRevenueMap.put(routeId, revenue);
            if (!routeNameMap.containsKey(routeId)) {
                routeNameMap.put(routeId, routeName);
            }
        }

        // 3. Fetch total seats grouped by Route
        List<Object[]> seatsProj = tripRepository.sumSeatsGroupByRouteBetween(start, end);
        Map<UUID, Long> routeSeatsMap = new HashMap<>();
        for (Object[] proj : seatsProj) {
            UUID routeId = (UUID) proj[0];
            Long totalSeats = (Long) proj[1];
            routeSeatsMap.put(routeId, totalSeats);
        }

        // Combine all unique routes found
        Set<UUID> allRouteIds = new HashSet<>();
        allRouteIds.addAll(routeTicketsMap.keySet());
        allRouteIds.addAll(routeRevenueMap.keySet());

        List<TopRouteReportItem> items = new ArrayList<>();
        for (UUID routeId : allRouteIds) {
            String routeName = routeNameMap.getOrDefault(routeId, "Không xác định");
            long ticketsSold = routeTicketsMap.getOrDefault(routeId, 0L);
            BigDecimal revenue = routeRevenueMap.getOrDefault(routeId, BigDecimal.ZERO).setScale(2, RoundingMode.HALF_UP);
            long totalSeats = routeSeatsMap.getOrDefault(routeId, 0L);

            double occupancyRate = 0.0;
            if (totalSeats > 0) {
                occupancyRate = roundTo2Decimals(((double) ticketsSold / totalSeats) * 100.0);
            }

            items.add(TopRouteReportItem.builder()
                    .routeId(routeId)
                    .routeName(routeName)
                    .ticketsSold(ticketsSold)
                    .revenue(revenue)
                    .occupancyRate(occupancyRate)
                    .build());
        }

        // 4. Sort Top Routes
        // Priority:
        // 1. ticketsSold DESC
        // 2. revenue DESC
        // 3. routeName ASC
        items.sort((a, b) -> {
            int comp = Long.compare(b.getTicketsSold(), a.getTicketsSold());
            if (comp == 0) {
                comp = b.getRevenue().compareTo(a.getRevenue());
                if (comp == 0) {
                    comp = a.getRouteName().compareTo(b.getRouteName());
                }
            }
            return comp;
        });

        // Limit results
        List<TopRouteReportItem> limitedItems = items.stream().limit(finalLimit).collect(Collectors.toList());

        return TopRouteReportResponse.builder()
                .items(limitedItems)
                .build();
    }

    private String getTripStatusLabel(TripStatus status) {
        if (status == null) return "";
        switch (status) {
            case SCHEDULED: return "Đã lên lịch";
            case BOARDING: return "Đang đón khách";
            case RUNNING: return "Đang chạy";
            case COMPLETED: return "Hoàn thành";
            case CANCELLED: return "Đã hủy";
            default: return status.name();
        }
    }

    private double roundTo2Decimals(double value) {
        return Math.round(value * 100.0) / 100.0;
    }

    private void validateDateRange(LocalDate dateFrom, LocalDate dateTo) {
        if (dateFrom.isAfter(dateTo)) {
            throw new AppException(ErrorCode.INVALID_REPORT_DATE_RANGE);
        }
    }

    private LocalDateTime startOfDay(LocalDate date) {
        return date.atStartOfDay();
    }

    private LocalDateTime endOfDay(LocalDate date) {
        return date.atTime(LocalTime.MAX);
    }

    private LocalDate defaultDateFrom(LocalDate dateFrom) {
        return dateFrom != null ? dateFrom : LocalDate.now().withDayOfMonth(1);
    }

    private LocalDate defaultDateTo(LocalDate dateTo) {
        return dateTo != null ? dateTo : LocalDate.now().with(TemporalAdjusters.lastDayOfMonth());
    }
}
