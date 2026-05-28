package com.quyen.bus_ticket_be.service;

import com.quyen.bus_ticket_be.util.MapUrlHelper;
import org.junit.jupiter.api.Test;

import java.math.BigDecimal;

import static org.junit.jupiter.api.Assertions.*;

public class MapUrlHelperTest {

    @Test
    public void testGenerateGoogleMapUrl_ValidCoordinates() {
        BigDecimal lat = new BigDecimal("16.0677800");
        BigDecimal lng = new BigDecimal("108.2208300");

        String url = MapUrlHelper.generateGoogleMapUrl(lat, lng);
        assertEquals("https://www.google.com/maps?q=16.0677800,108.2208300", url);
    }

    @Test
    public void testGenerateGoogleMapUrl_NegativeCoordinates() {
        BigDecimal lat = new BigDecimal("-12.3456789");
        BigDecimal lng = new BigDecimal("-110.1234567");

        String url = MapUrlHelper.generateGoogleMapUrl(lat, lng);
        assertEquals("https://www.google.com/maps?q=-12.3456789,-110.1234567", url);
    }

    @Test
    public void testGenerateGoogleMapUrl_NullCoordinates() {
        assertNull(MapUrlHelper.generateGoogleMapUrl(null, new BigDecimal("108.2208300")));
        assertNull(MapUrlHelper.generateGoogleMapUrl(new BigDecimal("16.0677800"), null));
        assertNull(MapUrlHelper.generateGoogleMapUrl(null, null));
    }

    @Test
    public void testValidateCoordinatesPair_IncompleteCoordinates() {
        BigDecimal lat = new BigDecimal("16.0677800");
        BigDecimal lng = new BigDecimal("108.2208300");

        // Should succeed: both provided
        assertDoesNotThrow(() -> MapUrlHelper.validateCoordinatesPair(lat, lng));

        // Should succeed: both null
        assertDoesNotThrow(() -> MapUrlHelper.validateCoordinatesPair(null, null));

        // Should fail: only latitude provided
        IllegalArgumentException ex1 = assertThrows(IllegalArgumentException.class,
                () -> MapUrlHelper.validateCoordinatesPair(lat, null));
        assertEquals("Nếu nhập tọa độ, cả Vĩ độ (Latitude) và Kinh độ (Longitude) đều phải được cung cấp.", ex1.getMessage());

        // Should fail: only longitude provided
        IllegalArgumentException ex2 = assertThrows(IllegalArgumentException.class,
                () -> MapUrlHelper.validateCoordinatesPair(null, lng));
        assertEquals("Nếu nhập tọa độ, cả Vĩ độ (Latitude) và Kinh độ (Longitude) đều phải được cung cấp.", ex2.getMessage());
    }
}
