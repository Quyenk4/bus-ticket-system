package com.quyen.bus_ticket_be.entity;

public enum TicketStatus {
    ISSUED,       // Vé mới được phát hành thành công
    CHECKED_IN,   // Vé đã được soát/check-in lên xe
    CANCELLED     // Vé đã bị hủy
}
