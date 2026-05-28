package com.quyen.bus_ticket_be.dto.request;

import com.quyen.bus_ticket_be.entity.BookingType;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import lombok.*;

import java.util.List;
import java.util.UUID;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class BookingRequest {

    @NotNull(message = "Trip ID không được để trống")
    private UUID tripId;

    @NotEmpty(message = "Danh sách ghế không được để trống")
    private List<UUID> tripSeatIds;

    @NotBlank(message = "Tên khách hàng không được để trống")
    private String customerName;

    private String customerPhone;

    @Email(message = "Email không đúng định dạng")
    private String customerEmail;

    @NotNull(message = "Loại booking không được để trống")
    private BookingType bookingType;

    private String note;
}
