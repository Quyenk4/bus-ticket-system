package com.quyen.bus_ticket_be.entity;

public enum StaffPosition {
    TICKET_SELLER,
    OPERATOR,
    CHECKIN_STAFF,
    MANAGER;

    public String getLabel() {
        switch (this) {
            case TICKET_SELLER: return "Nhân viên bán vé";
            case OPERATOR: return "Nhân viên điều hành";
            case CHECKIN_STAFF: return "Nhân viên soát vé";
            case MANAGER: return "Quản lý";
            default: return this.name();
        }
    }
}
