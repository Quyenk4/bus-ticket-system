package com.quyen.bus_ticket_be.entity;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.GenericGenerator;
import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "ticket_check_in_logs", indexes = {
    @Index(name = "idx_checkin_logs_ticket_code", columnList = "ticketCode"),
    @Index(name = "idx_checkin_logs_trip_code", columnList = "tripCode"),
    @Index(name = "idx_checkin_logs_result", columnList = "result"),
    @Index(name = "idx_checkin_logs_checked_at", columnList = "checkedInAt")
})
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class TicketCheckInLog {

    @Id
    @GeneratedValue(generator = "UUID")
    @GenericGenerator(name = "UUID", strategy = "org.hibernate.id.UUIDGenerator")
    private UUID id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "ticket_id")
    private Ticket ticket;

    @Column(length = 50)
    private String ticketCode;

    @Column(length = 50)
    private String tripCode;

    @Column(length = 10)
    private String seatNumber;

    @Column(length = 200)
    private String qrPayload;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private CheckInResult result;

    @Column(length = 250)
    private String message;

    private UUID checkedInByUserId;

    @Column(length = 100)
    private String checkedInByName;

    @Column(length = 50)
    private String checkedInByRole;

    @Column(nullable = false)
    private LocalDateTime checkedInAt;

    @CreationTimestamp
    @Column(updatable = false)
    private LocalDateTime createdAt;
}
