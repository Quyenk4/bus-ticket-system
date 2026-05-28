-- Initial Schema for Bus Ticket System
-- Based on data-model.md

CREATE TABLE stations (
    id UNIQUEIDENTIFIER PRIMARY KEY DEFAULT NEWID(),
    name NVARCHAR(255) NOT NULL,
    address NVARCHAR(255) NOT NULL,
    latitude DECIMAL(18, 10),
    longitude DECIMAL(18, 10),
    created_at DATETIME2 DEFAULT GETDATE(),
    updated_at DATETIME2 DEFAULT GETDATE()
);

CREATE TABLE routes (
    id UNIQUEIDENTIFIER PRIMARY KEY DEFAULT NEWID(),
    departure_station_id UNIQUEIDENTIFIER NOT NULL,
    arrival_station_id UNIQUEIDENTIFIER NOT NULL,
    distance_km DECIMAL(10, 2),
    duration_minutes INT,
    created_at DATETIME2 DEFAULT GETDATE(),
    updated_at DATETIME2 DEFAULT GETDATE(),
    CONSTRAINT FK_Route_DepartureStation FOREIGN KEY (departure_station_id) REFERENCES stations(id),
    CONSTRAINT FK_Route_ArrivalStation FOREIGN KEY (arrival_station_id) REFERENCES stations(id)
);

CREATE TABLE buses (
    id UNIQUEIDENTIFIER PRIMARY KEY DEFAULT NEWID(),
    license_plate NVARCHAR(50) UNIQUE NOT NULL,
    total_seats INT NOT NULL,
    bus_type NVARCHAR(50),
    status NVARCHAR(50),
    created_at DATETIME2 DEFAULT GETDATE(),
    updated_at DATETIME2 DEFAULT GETDATE()
);

CREATE TABLE trips (
    id UNIQUEIDENTIFIER PRIMARY KEY DEFAULT NEWID(),
    route_id UNIQUEIDENTIFIER NOT NULL,
    bus_id UNIQUEIDENTIFIER NOT NULL,
    departure_time DATETIME2 NOT NULL,
    arrival_time DATETIME2 NOT NULL,
    base_price DECIMAL(18, 2) NOT NULL,
    status NVARCHAR(50),
    created_at DATETIME2 DEFAULT GETDATE(),
    updated_at DATETIME2 DEFAULT GETDATE(),
    CONSTRAINT FK_Trip_Route FOREIGN KEY (route_id) REFERENCES routes(id),
    CONSTRAINT FK_Trip_Bus FOREIGN KEY (bus_id) REFERENCES buses(id)
);

CREATE TABLE trip_seats (
    id UNIQUEIDENTIFIER PRIMARY KEY DEFAULT NEWID(),
    trip_id UNIQUEIDENTIFIER NOT NULL,
    seat_number NVARCHAR(10) NOT NULL,
    floor INT,
    status NVARCHAR(50),
    held_by_session_id NVARCHAR(255),
    held_by_user_id UNIQUEIDENTIFIER,
    expires_at DATETIME2,
    version INT DEFAULT 0,
    created_at DATETIME2 DEFAULT GETDATE(),
    updated_at DATETIME2 DEFAULT GETDATE(),
    CONSTRAINT FK_TripSeat_Trip FOREIGN KEY (trip_id) REFERENCES trips(id),
    CONSTRAINT UQ_TripSeat_Trip_Seat UNIQUE (trip_id, seat_number)
);

CREATE TABLE bookings (
    id UNIQUEIDENTIFIER PRIMARY KEY DEFAULT NEWID(),
    trip_id UNIQUEIDENTIFIER NOT NULL,
    customer_id UNIQUEIDENTIFIER,
    customer_name NVARCHAR(255),
    customer_phone NVARCHAR(50),
    channel NVARCHAR(50) NOT NULL,
    staff_id UNIQUEIDENTIFIER,
    total_amount DECIMAL(18, 2) NOT NULL,
    pickup_point NVARCHAR(255),
    pickup_latitude DECIMAL(18, 10),
    pickup_longitude DECIMAL(18, 10),
    dropoff_point NVARCHAR(255),
    dropoff_latitude DECIMAL(18, 10),
    dropoff_longitude DECIMAL(18, 10),
    status NVARCHAR(50),
    created_at DATETIME2 DEFAULT GETDATE(),
    CONSTRAINT FK_Booking_Trip FOREIGN KEY (trip_id) REFERENCES trips(id)
);

CREATE TABLE booking_seats (
    booking_id UNIQUEIDENTIFIER NOT NULL,
    trip_seat_id UNIQUEIDENTIFIER NOT NULL,
    price DECIMAL(18, 2) NOT NULL,
    PRIMARY KEY (booking_id, trip_seat_id),
    CONSTRAINT FK_BookingSeat_Booking FOREIGN KEY (booking_id) REFERENCES bookings(id),
    CONSTRAINT FK_BookingSeat_TripSeat FOREIGN KEY (trip_seat_id) REFERENCES trip_seats(id)
);

CREATE TABLE payments (
    id UNIQUEIDENTIFIER PRIMARY KEY DEFAULT NEWID(),
    booking_id UNIQUEIDENTIFIER NOT NULL UNIQUE,
    payment_method NVARCHAR(50),
    transaction_id NVARCHAR(255),
    idempotency_key NVARCHAR(255) UNIQUE,
    amount DECIMAL(18, 2) NOT NULL,
    status NVARCHAR(50),
    completed_at DATETIME2,
    created_at DATETIME2 DEFAULT GETDATE(),
    CONSTRAINT FK_Payment_Booking FOREIGN KEY (booking_id) REFERENCES bookings(id)
);
