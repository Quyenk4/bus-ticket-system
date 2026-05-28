package com.quyen.bus_ticket_be.service;

import com.quyen.bus_ticket_be.dto.request.StationRequest;
import com.quyen.bus_ticket_be.dto.response.StationResponse;
import com.quyen.bus_ticket_be.entity.Station;
import com.quyen.bus_ticket_be.repository.StationRepository;
import com.quyen.bus_ticket_be.service.impl.StationServiceImpl;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;

import java.math.BigDecimal;
import java.util.Optional;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

public class StationServiceMapTest {

    @Mock
    private StationRepository stationRepository;

    @InjectMocks
    private StationServiceImpl stationService;

    @BeforeEach
    public void setUp() {
        MockitoAnnotations.openMocks(this);
    }

    @Test
    public void testCreateStation_WithIncompleteCoordinates_ShouldThrowException() {
        StationRequest request = new StationRequest();
        request.setCode("HN");
        request.setName("Hà Nội");
        request.setProvince("Hà Nội");
        request.setLatitude(new BigDecimal("21.028511"));
        request.setLongitude(null); // Missing longitude

        assertThrows(IllegalArgumentException.class, () -> stationService.createStation(request));
        verify(stationRepository, never()).save(any(Station.class));
    }

    @Test
    public void testCreateStation_WithCompleteCoordinates_ShouldMapCorrectly() {
        StationRequest request = new StationRequest();
        request.setCode("HN");
        request.setName("Hà Nội");
        request.setProvince("Hà Nội");
        request.setLatitude(new BigDecimal("21.028511"));
        request.setLongitude(new BigDecimal("105.804817"));

        when(stationRepository.existsByCode(anyString())).thenReturn(false);
        
        Station savedStation = Station.builder()
                .id(UUID.randomUUID())
                .code("HN")
                .name("Hà Nội")
                .province("Hà Nội")
                .latitude(new BigDecimal("21.028511"))
                .longitude(new BigDecimal("105.804817"))
                .active(true)
                .build();
        when(stationRepository.save(any(Station.class))).thenReturn(savedStation);

        StationResponse response = stationService.createStation(request);

        assertNotNull(response);
        assertEquals(new BigDecimal("21.028511"), response.getLatitude());
        assertEquals(new BigDecimal("105.804817"), response.getLongitude());
        assertEquals("https://www.google.com/maps?q=21.028511,105.804817", response.getMapUrl());
        verify(stationRepository, times(1)).save(any(Station.class));
    }

    @Test
    public void testUpdateStation_WithIncompleteCoordinates_ShouldThrowException() {
        UUID stationId = UUID.randomUUID();
        Station existingStation = Station.builder()
                .id(stationId)
                .code("HN")
                .name("Hà Nội")
                .province("Hà Nội")
                .active(true)
                .build();
        when(stationRepository.findById(stationId)).thenReturn(Optional.of(existingStation));

        StationRequest request = new StationRequest();
        request.setCode("HN");
        request.setName("Hà Nội");
        request.setProvince("Hà Nội");
        request.setLatitude(null);
        request.setLongitude(new BigDecimal("105.804817")); // Missing latitude

        assertThrows(IllegalArgumentException.class, () -> stationService.updateStation(stationId, request));
        verify(stationRepository, never()).save(any(Station.class));
    }
}
