package com.quyen.bus_ticket_be.repository;

import com.quyen.bus_ticket_be.entity.TicketCheckInLog;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import java.util.UUID;

public interface TicketCheckInLogRepository extends JpaRepository<TicketCheckInLog, UUID>, JpaSpecificationExecutor<TicketCheckInLog> {
}
