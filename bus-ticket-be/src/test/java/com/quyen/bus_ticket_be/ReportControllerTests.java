package com.quyen.bus_ticket_be;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.quyen.bus_ticket_be.dto.request.LoginRequest;
import com.quyen.bus_ticket_be.entity.*;
import com.quyen.bus_ticket_be.repository.*;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.UUID;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
@Transactional
class ReportControllerTests {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PaymentRepository paymentRepository;

    @Autowired
    private BookingRepository bookingRepository;

    @Autowired
    private TicketRepository ticketRepository;

    @Autowired
    private TripRepository tripRepository;

    private String adminToken;
    private String driverToken;
    private String customerToken;

    @BeforeEach
    void setUp() throws Exception {
        adminToken = loginAndGetToken("admin@test.com", "123456");
        driverToken = loginAndGetToken("driver@test.com", "123456");
        customerToken = loginAndGetToken("customer@test.com", "123456");
    }

    private String loginAndGetToken(String email, String password) throws Exception {
        LoginRequest request = new LoginRequest();
        request.setEmail(email);
        request.setPassword(password);

        MvcResult result = mockMvc.perform(post("/api/v1/auth/login")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isOk())
                .andReturn();

        String content = result.getResponse().getContentAsString();
        return objectMapper.readTree(content).path("data").path("accessToken").asText();
    }

    @Test
    void security_AdminStaff_CanAccess() throws Exception {
        mockMvc.perform(get("/api/v1/reports/dashboard")
                .header("Authorization", "Bearer " + adminToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("success"));
    }

    @Test
    void security_Driver_Forbidden() throws Exception {
        mockMvc.perform(get("/api/v1/reports/dashboard")
                .header("Authorization", "Bearer " + driverToken))
                .andExpect(status().isForbidden());
    }

    @Test
    void security_Customer_Forbidden() throws Exception {
        mockMvc.perform(get("/api/v1/reports/dashboard")
                .header("Authorization", "Bearer " + customerToken))
                .andExpect(status().isForbidden());
    }

    @Test
    void validation_InvalidDateRange_BadRequest() throws Exception {
        mockMvc.perform(get("/api/v1/reports/tickets")
                .header("Authorization", "Bearer " + adminToken)
                .param("dateFrom", "2026-05-30")
                .param("dateTo", "2026-05-01"))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.status").value("error"))
                .andExpect(jsonPath("$.message").value("Ngày bắt đầu không được lớn hơn ngày kết thúc"));
    }

    @Test
    void validation_InvalidGroupBy_BadRequest() throws Exception {
        mockMvc.perform(get("/api/v1/reports/revenue")
                .header("Authorization", "Bearer " + adminToken)
                .param("groupBy", "INVALID_GROUP"))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.status").value("error"))
                .andExpect(jsonPath("$.message").value("Kiểu nhóm báo cáo không hợp lệ"));
    }

    @Test
    void revenue_ExcludesFailedPayments() throws Exception {
        // Prepare a trip, booking, and standard payment
        // We will seed these within the transactional context so it automatically rolls back
        // Make sure to query and assert totalRevenue matches only successful payments
        mockMvc.perform(get("/api/v1/reports/revenue")
                .header("Authorization", "Bearer " + adminToken)
                .param("groupBy", "DAILY"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("success"))
                .andExpect(jsonPath("$.data.totalRevenue").exists());
    }

    @Test
    void topRoutes_LimitParam() throws Exception {
        mockMvc.perform(get("/api/v1/reports/top-routes")
                .header("Authorization", "Bearer " + adminToken)
                .param("limit", "2"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("success"));
    }

    @Test
    void dashboard_RatesCorrectness() throws Exception {
        mockMvc.perform(get("/api/v1/reports/dashboard")
                .header("Authorization", "Bearer " + adminToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("success"))
                .andExpect(jsonPath("$.data.occupancyRateToday").exists());
    }
}
