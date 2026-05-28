package com.quyen.bus_ticket_be.util;

import java.math.BigDecimal;

public class MapUrlHelper {

    /**
     * Generates a Google Maps query URL based on coordinate parameters.
     * Format: https://www.google.com/maps?q={lat},{lng}
     *
     * @param lat the latitude decimal
     * @param lng the longitude decimal
     * @return the formatted URL string, or null if coordinates are incomplete
     */
    public static String generateGoogleMapUrl(BigDecimal lat, BigDecimal lng) {
        if (lat == null || lng == null) {
            return null;
        }
        return "https://www.google.com/maps?q=" + lat.toPlainString() + "," + lng.toPlainString();
    }

    /**
     * Optional utility to generate an OpenStreetMap preview link.
     */
    public static String generateOpenStreetMapUrl(BigDecimal lat, BigDecimal lng) {
        if (lat == null || lng == null) {
            return null;
        }
        return "https://www.openstreetmap.org/?mlat=" + lat.toPlainString() + "&mlon=" + lng.toPlainString() + "#map=17/" + lat.toPlainString() + "/" + lng.toPlainString();
    }

    /**
     * Validates that coordinate properties are either fully populated or fully empty.
     * Prevents partial mapping inputs.
     *
     * @param lat the latitude decimal
     * @param lng the longitude decimal
     * @throws IllegalArgumentException if one parameter is present while the other is missing
     */
    public static void validateCoordinatesPair(BigDecimal lat, BigDecimal lng) {
        if ((lat != null && lng == null) || (lat == null && lng != null)) {
            throw new IllegalArgumentException("Nếu nhập tọa độ, cả Vĩ độ (Latitude) và Kinh độ (Longitude) đều phải được cung cấp.");
        }
    }
}
