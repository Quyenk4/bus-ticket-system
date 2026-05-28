package com.quyen.bus_ticket_be;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.jdbc.core.JdbcTemplate;

@SpringBootTest
public class FixDatabaseSchema {

    @Autowired
    private JdbcTemplate jdbcTemplate;

    @Test
    public void fixSchema() {
        try {
            System.out.println("Dropping check constraints on status column of trips...");
            String sql = "DECLARE @ConstraintName NVARCHAR(255);\n" +
                         "SELECT @ConstraintName = obj.name\n" +
                         "FROM sys.check_constraints obj\n" +
                         "INNER JOIN sys.columns col ON obj.parent_object_id = col.object_id AND obj.parent_column_id = col.column_id\n" +
                         "WHERE obj.parent_object_id = OBJECT_ID('trips') AND col.name = 'status';\n" +
                         "IF @ConstraintName IS NOT NULL\n" +
                         "BEGIN\n" +
                         "    EXEC('ALTER TABLE trips DROP CONSTRAINT ' + @ConstraintName);\n" +
                         "END;";
            jdbcTemplate.execute(sql);
            System.out.println("Check constraints on trips.status dropped successfully.");
        } catch (Exception e) {
            System.out.println("Failed to drop check constraints on trips.status: " + e.getMessage());
        }

        try {
            System.out.println("Dropping check constraints on status column of bookings...");
            String sqlBookings = "DECLARE @ConstraintName NVARCHAR(255);\n" +
                                 "SELECT @ConstraintName = obj.name\n" +
                                 "FROM sys.check_constraints obj\n" +
                                 "INNER JOIN sys.columns col ON obj.parent_object_id = col.object_id AND obj.parent_column_id = col.column_id\n" +
                                 "WHERE obj.parent_object_id = OBJECT_ID('bookings') AND col.name = 'status';\n" +
                                 "IF @ConstraintName IS NOT NULL\n" +
                                 "BEGIN\n" +
                                 "    EXEC('ALTER TABLE bookings DROP CONSTRAINT ' + @ConstraintName);\n" +
                                 "END;";
            jdbcTemplate.execute(sqlBookings);
            System.out.println("Check constraints on bookings.status dropped successfully.");
        } catch (Exception e) {
            System.out.println("Failed to drop check constraints on bookings.status: " + e.getMessage());
        }

        try {
            System.out.println("Dropping check constraints on status column of tickets...");
            String sqlTickets = "DECLARE @ConstraintName NVARCHAR(255);\n" +
                                "SELECT @ConstraintName = obj.name\n" +
                                "FROM sys.check_constraints obj\n" +
                                "INNER JOIN sys.columns col ON obj.parent_object_id = col.object_id AND obj.parent_column_id = col.column_id\n" +
                                "WHERE obj.parent_object_id = OBJECT_ID('tickets') AND col.name = 'status';\n" +
                                "IF @ConstraintName IS NOT NULL\n" +
                                "BEGIN\n" +
                                "    EXEC('ALTER TABLE tickets DROP CONSTRAINT ' + @ConstraintName);\n" +
                                "END;";
            jdbcTemplate.execute(sqlTickets);
            System.out.println("Check constraints on tickets.status dropped successfully.");
        } catch (Exception e) {
            System.out.println("Failed to drop check constraints on tickets.status: " + e.getMessage());
        }

        try {
            System.out.println("Dropping column arrival_time from trips...");
            jdbcTemplate.execute("ALTER TABLE trips DROP COLUMN arrival_time");
            System.out.println("Column arrival_time dropped.");
        } catch (Exception e) {
            System.out.println("Column arrival_time might already be dropped: " + e.getMessage());
        }

        try {
            System.out.println("Dropping column base_price from trips...");
            jdbcTemplate.execute("ALTER TABLE trips DROP COLUMN base_price");
            System.out.println("Column base_price dropped.");
        } catch (Exception e) {
            System.out.println("Column base_price might already be dropped: " + e.getMessage());
        }

        try {
            System.out.println("Dropping constraint UKicsfac781n7fv1ksb1n5282v5 from trip_seats...");
            jdbcTemplate.execute("ALTER TABLE trip_seats DROP CONSTRAINT UKicsfac781n7fv1ksb1n5282v5");
            System.out.println("Constraint dropped.");
        } catch (Exception e) {
            System.out.println("Constraint might already be dropped: " + e.getMessage());
        }
    }
}
