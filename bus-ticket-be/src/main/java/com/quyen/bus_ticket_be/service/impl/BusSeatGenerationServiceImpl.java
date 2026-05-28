package com.quyen.bus_ticket_be.service.impl;

import com.quyen.bus_ticket_be.entity.Bus;
import com.quyen.bus_ticket_be.entity.BusSeat;
import com.quyen.bus_ticket_be.entity.BusType;
import com.quyen.bus_ticket_be.entity.SeatType;
import com.quyen.bus_ticket_be.service.BusSeatGenerationService;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class BusSeatGenerationServiceImpl implements BusSeatGenerationService {

    @Override
    public List<BusSeat> generateSeats(Bus bus) {
        List<BusSeat> seats = new ArrayList<>();
        BusType type = bus.getBusType();
        int seatCount = bus.getSeatCount();

        if (type == BusType.SEAT_16 || type == BusType.SEAT_29 || type == BusType.SEAT_45) {
            int cols = 4;
            if (type == BusType.SEAT_16) cols = 3; // Maybe 16 seats have 3 cols, or just use 4. Let's use 4.
            for (int i = 1; i <= seatCount; i++) {
                String seatNumber = String.format("A%02d", i);
                int rowIndex = ((i - 1) / 4) + 1;
                int columnIndex = ((i - 1) % 4) + 1;
                seats.add(BusSeat.builder()
                        .bus(bus)
                        .seatNumber(seatNumber)
                        .floorNo(1)
                        .rowIndex(rowIndex)
                        .columnIndex(columnIndex)
                        .seatType(SeatType.NORMAL)
                        .active(true)
                        .build());
            }
        } else if (type == BusType.SLEEPER_34 || type == BusType.SLEEPER_40) {
            int floor1Seats = seatCount / 2;
            int floor2Seats = seatCount - floor1Seats;
            int cols = 3; 
            
            // Floor 1 (A)
            for (int i = 1; i <= floor1Seats; i++) {
                String seatNumber = String.format("A%02d", i);
                int rowIndex = ((i - 1) / cols) + 1;
                int columnIndex = ((i - 1) % cols) + 1;
                seats.add(BusSeat.builder()
                        .bus(bus)
                        .seatNumber(seatNumber)
                        .floorNo(1)
                        .rowIndex(rowIndex)
                        .columnIndex(columnIndex)
                        .seatType(SeatType.BED)
                        .active(true)
                        .build());
            }

            // Floor 2 (B)
            for (int i = 1; i <= floor2Seats; i++) {
                String seatNumber = String.format("B%02d", i);
                int rowIndex = ((i - 1) / cols) + 1;
                int columnIndex = ((i - 1) % cols) + 1;
                seats.add(BusSeat.builder()
                        .bus(bus)
                        .seatNumber(seatNumber)
                        .floorNo(2)
                        .rowIndex(rowIndex)
                        .columnIndex(columnIndex)
                        .seatType(SeatType.BED)
                        .active(true)
                        .build());
            }
        } else if (type == BusType.VIP_22) {
            int floor1Seats = seatCount / 2;
            int floor2Seats = seatCount - floor1Seats;
            int cols = 2;

            for (int i = 1; i <= floor1Seats; i++) {
                String seatNumber = String.format("L1-%02d", i);
                int rowIndex = ((i - 1) / cols) + 1;
                int columnIndex = ((i - 1) % cols) + 1;
                seats.add(BusSeat.builder()
                        .bus(bus)
                        .seatNumber(seatNumber)
                        .floorNo(1)
                        .rowIndex(rowIndex)
                        .columnIndex(columnIndex)
                        .seatType(SeatType.VIP)
                        .active(true)
                        .build());
            }

            for (int i = 1; i <= floor2Seats; i++) {
                String seatNumber = String.format("L2-%02d", i);
                int rowIndex = ((i - 1) / cols) + 1;
                int columnIndex = ((i - 1) % cols) + 1;
                seats.add(BusSeat.builder()
                        .bus(bus)
                        .seatNumber(seatNumber)
                        .floorNo(2)
                        .rowIndex(rowIndex)
                        .columnIndex(columnIndex)
                        .seatType(SeatType.VIP)
                        .active(true)
                        .build());
            }
        }

        return seats;
    }
}
