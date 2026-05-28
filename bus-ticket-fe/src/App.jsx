import React from 'react';
import { Toaster } from 'react-hot-toast';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/common/ProtectedRoute';
import "leaflet/dist/leaflet.css";

// Layouts
import InternalLayout from './layouts/InternalLayout';
import CustomerLayout from './layouts/CustomerLayout';

// Pages
import LoginPage from './pages/auth/LoginPage';
import RegisterPage from './pages/auth/RegisterPage';
import CustomerHomePage from './pages/customer/CustomerHomePage';
import CustomerSearchPage from './pages/customer/CustomerSearchPage';
import CustomerSeatSelectionPage from './pages/customer/CustomerSeatSelectionPage';
import CustomerPaymentReturnPage from './pages/customer/CustomerPaymentReturnPage';
import CustomerSupportPage from './pages/customer/CustomerSupportPage';
import CustomerDashboard from './pages/customer/Dashboard';
import CustomerTicketListPage from './pages/customer/CustomerTicketListPage';
import CustomerTicketDetailPage from './pages/customer/CustomerTicketDetailPage';
import CustomerProfilePage from './pages/customer/CustomerProfilePage';
import InternalDashboard from './pages/internal/Dashboard';
import StationManagementPage from './pages/internal/stations/StationManagementPage';
import StationDetailPage from './pages/internal/stations/StationDetailPage';
import RouteManagementPage from './pages/internal/routes/RouteManagementPage';
import RouteDetailPage from './pages/internal/routes/RouteDetailPage';
import BusManagementPage from './pages/internal/buses/BusManagementPage';
import BusDetailPage from './pages/internal/buses/BusDetailPage';
import DriverManagementPage from './pages/internal/drivers/DriverManagementPage';
import DriverDetailPage from './pages/internal/drivers/DriverDetailPage';
import TripManagementPage from './pages/internal/trips/TripManagementPage';
import TripDetailPage from './pages/internal/trips/TripDetailPage';
import FareManagementPage from './pages/internal/fares/FareManagementPage';
import FareDetailPage from './pages/internal/fares/FareDetailPage';
import BookingListPage from './pages/internal/bookings/BookingListPage';
import BookingDetailPage from './pages/internal/bookings/BookingDetailPage';
import CounterBookingPage from './pages/internal/bookings/CounterBookingPage';
import PaymentListPage from './pages/internal/payments/PaymentListPage';
import PaymentDetailPage from './pages/internal/payments/PaymentDetailPage';
import TicketListPage from './pages/internal/tickets/TicketListPage';
import TicketDetailPage from './pages/internal/tickets/TicketDetailPage';
import CheckInScannerPage from './pages/internal/check-in/CheckInScannerPage';
import CheckInLogsPage from './pages/internal/check-in/CheckInLogsPage';
import DriverPortalTripsPage from './pages/internal/driver-portal/DriverPortalTripsPage';
import DriverPortalTripDetailPage from './pages/internal/driver-portal/DriverPortalTripDetailPage';
import UserManagementPage from './pages/internal/users/UserManagementPage';
import UserDetailPage from './pages/internal/users/UserDetailPage';
import CreateUserPage from './pages/internal/users/CreateUserPage';
import EditUserPage from './pages/internal/users/EditUserPage';
import ReportDashboardPage from './pages/internal/reports/ReportDashboardPage';
import StaffManagementPage from './pages/internal/staff/StaffManagementPage';
import StaffDetailPage from './pages/internal/staff/StaffDetailPage';
import MyProfilePage from './pages/internal/profile/MyProfilePage';

const App = () => {
  return (
    <AuthProvider>
      <Toaster />
      <Router>
        <Routes>
          <Route path="/login" element={<LoginPage type="customer" />} />

          {/* Customer Public Routes */}
          <Route path="/customer/login" element={<LoginPage type="customer" />} />
          <Route path="/customer/register" element={<RegisterPage />} />

          {/* Internal Public Routes */}
          <Route path="/internal/login" element={<LoginPage type="internal" />} />

          {/* Customer Public Area */}
          <Route path="/customer" element={<CustomerLayout />}>
            <Route index element={<CustomerHomePage />} />
            <Route path="search" element={<CustomerSearchPage />} />
            <Route path="seats/:tripId" element={<CustomerSeatSelectionPage />} />
            <Route path="payment-return" element={<CustomerPaymentReturnPage />} />
            <Route path="support" element={<CustomerSupportPage />} />
          </Route>

          {/* Customer Protected Area */}
          <Route 
            path="/customer/me/*" 
            element={
              <ProtectedRoute allowedRoles={['CUSTOMER']} redirectTo="/customer/login">
                <Routes>
                  <Route element={<CustomerLayout />}>
                    <Route path="dashboard" element={<CustomerDashboard />} />
                    <Route path="tickets" element={<CustomerTicketListPage />} />
                    <Route path="tickets/:ticketId" element={<CustomerTicketDetailPage />} />
                    <Route path="profile" element={<CustomerProfilePage />} />
                  </Route>
                </Routes>
              </ProtectedRoute>
            } 
          />

          {/* Internal Protected Area */}
          <Route 
            path="/internal/*" 
            element={
              <ProtectedRoute allowedRoles={['ADMIN', 'STAFF', 'DRIVER']} redirectTo="/internal/login">
                <Routes>
                  <Route element={<InternalLayout />}>
                    <Route index element={<InternalDashboard />} />
                    
                    {/* Secure Station management routes to only ADMIN and STAFF */}
                    <Route 
                      path="admin/stations" 
                      element={
                        <ProtectedRoute allowedRoles={['ADMIN', 'STAFF']} redirectTo="/internal">
                          <StationManagementPage />
                        </ProtectedRoute>
                      } 
                    />
                    <Route 
                      path="admin/stations/:id" 
                      element={
                        <ProtectedRoute allowedRoles={['ADMIN', 'STAFF']} redirectTo="/internal">
                          <StationDetailPage />
                        </ProtectedRoute>
                      } 
                    />

                    {/* Secure Route management routes to only ADMIN and STAFF */}
                    <Route 
                      path="admin/routes" 
                      element={
                        <ProtectedRoute allowedRoles={['ADMIN', 'STAFF']} redirectTo="/internal">
                          <RouteManagementPage />
                        </ProtectedRoute>
                      } 
                    />
                    <Route 
                      path="admin/routes/:id" 
                      element={
                        <ProtectedRoute allowedRoles={['ADMIN', 'STAFF']} redirectTo="/internal">
                          <RouteDetailPage />
                        </ProtectedRoute>
                      } 
                    />

                    {/* Secure Bus management routes to only ADMIN and STAFF */}
                    <Route 
                      path="admin/buses" 
                      element={
                        <ProtectedRoute allowedRoles={['ADMIN', 'STAFF']} redirectTo="/internal">
                          <BusManagementPage />
                        </ProtectedRoute>
                      } 
                    />
                    <Route 
                      path="admin/buses/:id" 
                      element={
                        <ProtectedRoute allowedRoles={['ADMIN', 'STAFF']} redirectTo="/internal">
                          <BusDetailPage />
                        </ProtectedRoute>
                      } 
                    />

                    {/* Secure Driver management routes to only ADMIN and STAFF */}
                    <Route 
                      path="admin/drivers" 
                      element={
                        <ProtectedRoute allowedRoles={['ADMIN', 'STAFF']} redirectTo="/internal">
                          <DriverManagementPage />
                        </ProtectedRoute>
                      } 
                    />
                    <Route 
                      path="admin/drivers/:id" 
                      element={
                        <ProtectedRoute allowedRoles={['ADMIN', 'STAFF']} redirectTo="/internal">
                          <DriverDetailPage />
                        </ProtectedRoute>
                      } 
                    />

                    {/* Secure Trip management routes to only ADMIN and STAFF */}
                    <Route 
                      path="admin/trips" 
                      element={
                        <ProtectedRoute allowedRoles={['ADMIN', 'STAFF']} redirectTo="/internal">
                          <TripManagementPage />
                        </ProtectedRoute>
                      } 
                    />
                    <Route 
                      path="admin/trips/:id" 
                      element={
                        <ProtectedRoute allowedRoles={['ADMIN', 'STAFF']} redirectTo="/internal">
                          <TripDetailPage />
                        </ProtectedRoute>
                      } 
                    />
                    
                    {/* Secure Fare management routes to only ADMIN and STAFF */}
                    <Route 
                      path="admin/fares" 
                      element={
                        <ProtectedRoute allowedRoles={['ADMIN', 'STAFF']} redirectTo="/internal">
                          <FareManagementPage />
                        </ProtectedRoute>
                      } 
                    />
                    <Route 
                      path="admin/fares/:id" 
                      element={
                        <ProtectedRoute allowedRoles={['ADMIN', 'STAFF']} redirectTo="/internal">
                          <FareDetailPage />
                        </ProtectedRoute>
                      } 
                    />

                    {/* Secure Booking management routes to only ADMIN and STAFF */}
                    <Route 
                      path="admin/bookings" 
                      element={
                        <ProtectedRoute allowedRoles={['ADMIN', 'STAFF']} redirectTo="/internal">
                          <BookingListPage />
                        </ProtectedRoute>
                      } 
                    />
                    <Route 
                      path="admin/bookings/counter/new" 
                      element={
                        <ProtectedRoute allowedRoles={['ADMIN', 'STAFF']} redirectTo="/internal">
                          <CounterBookingPage />
                        </ProtectedRoute>
                      } 
                    />
                    <Route 
                      path="admin/bookings/:id" 
                      element={
                        <ProtectedRoute allowedRoles={['ADMIN', 'STAFF']} redirectTo="/internal">
                          <BookingDetailPage />
                        </ProtectedRoute>
                      } 
                    />
                    
                    {/* Secure Payment management routes to only ADMIN and STAFF */}
                    <Route 
                      path="admin/payments" 
                      element={
                        <ProtectedRoute allowedRoles={['ADMIN', 'STAFF']} redirectTo="/internal">
                          <PaymentListPage />
                        </ProtectedRoute>
                      } 
                    />
                    <Route 
                      path="admin/payments/:id" 
                      element={
                        <ProtectedRoute allowedRoles={['ADMIN', 'STAFF']} redirectTo="/internal">
                          <PaymentDetailPage />
                        </ProtectedRoute>
                      } 
                    />
                    {/* Secure Ticket management routes to only ADMIN and STAFF */}
                    <Route 
                      path="admin/tickets" 
                      element={
                        <ProtectedRoute allowedRoles={['ADMIN', 'STAFF']} redirectTo="/internal">
                          <TicketListPage />
                        </ProtectedRoute>
                      } 
                    />
                    <Route 
                      path="admin/tickets/:id" 
                      element={
                        <ProtectedRoute allowedRoles={['ADMIN', 'STAFF']} redirectTo="/internal">
                          <TicketDetailPage />
                        </ProtectedRoute>
                      } 
                    />

                    {/* QR Check-in & Scanner Page: ADMIN, STAFF, DRIVER */}
                    <Route 
                      path="check-in" 
                      element={
                        <ProtectedRoute allowedRoles={['ADMIN', 'STAFF', 'DRIVER']} redirectTo="/internal">
                          <CheckInScannerPage />
                        </ProtectedRoute>
                      } 
                    />

                    {/* Check-in Audit Logs: ADMIN, STAFF only */}
                    <Route 
                      path="check-in/logs" 
                      element={
                        <ProtectedRoute allowedRoles={['ADMIN', 'STAFF']} redirectTo="/internal">
                          <CheckInLogsPage />
                        </ProtectedRoute>
                      } 
                    />

                    {/* Driver Portal routes: ADMIN, STAFF, DRIVER */}
                    <Route 
                      path="driver/trips" 
                      element={
                        <ProtectedRoute allowedRoles={['ADMIN', 'STAFF', 'DRIVER']} redirectTo="/internal">
                          <DriverPortalTripsPage />
                        </ProtectedRoute>
                      } 
                    />
                    <Route 
                      path="driver/trips/:tripId" 
                      element={
                        <ProtectedRoute allowedRoles={['ADMIN', 'STAFF', 'DRIVER']} redirectTo="/internal">
                          <DriverPortalTripDetailPage />
                        </ProtectedRoute>
                      } 
                    />

                    {/* Report Dashboard Routes */}
                    <Route 
                      path="admin/reports" 
                      element={
                        <ProtectedRoute allowedRoles={['ADMIN', 'STAFF']} redirectTo="/internal">
                          <ReportDashboardPage />
                        </ProtectedRoute>
                      } 
                    />

                    {/* Staff Profile Management Routes */}
                    <Route 
                      path="admin/staff" 
                      element={
                        <ProtectedRoute allowedRoles={['ADMIN', 'STAFF']} redirectTo="/internal">
                          <StaffManagementPage />
                        </ProtectedRoute>
                      } 
                    />
                    <Route 
                      path="admin/staff/:id" 
                      element={
                        <ProtectedRoute allowedRoles={['ADMIN', 'STAFF']} redirectTo="/internal">
                          <StaffDetailPage />
                        </ProtectedRoute>
                      } 
                    />

                    {/* Current User Self-Service Profile Route */}
                    <Route 
                      path="me/profile" 
                      element={
                        <ProtectedRoute allowedRoles={['ADMIN', 'STAFF', 'DRIVER']} redirectTo="/internal/login">
                          <MyProfilePage />
                        </ProtectedRoute>
                      } 
                    />

                    {/* User Management Routes */}
                    <Route path="admin/users" element={<ProtectedRoute allowedRoles={['ADMIN']} redirectTo="/internal/login"><UserManagementPage /></ProtectedRoute>} />
                    <Route path="admin/users/create" element={<ProtectedRoute allowedRoles={['ADMIN']} redirectTo="/internal/login"><CreateUserPage /></ProtectedRoute>} />
                    <Route path="admin/users/:id" element={<ProtectedRoute allowedRoles={['ADMIN']} redirectTo="/internal/login"><UserDetailPage /></ProtectedRoute>} />
                    <Route path="admin/users/:id/edit" element={<ProtectedRoute allowedRoles={['ADMIN']} redirectTo="/internal/login"><EditUserPage /></ProtectedRoute>} />
                    {/* Other internal routes will go here */}
                  </Route>
                </Routes>
              </ProtectedRoute>
            } 
          />

          {/* Default Redirects */}
          <Route path="/" element={<Navigate to="/customer" replace />} />
          <Route path="*" element={<div className="p-20 text-center">404 - Không tìm thấy trang</div>} />
        </Routes>
      </Router>
    </AuthProvider>
  );
};

export default App;
