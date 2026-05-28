package com.quyen.bus_ticket_be.service;

import com.quyen.bus_ticket_be.entity.Bus;
import com.quyen.bus_ticket_be.entity.BusSeat;

import java.util.List;

public interface BusSeatGenerationService {
    List<BusSeat> generateSeats(Bus bus);
}
