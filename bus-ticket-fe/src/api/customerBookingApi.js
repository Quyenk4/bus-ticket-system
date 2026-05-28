import axiosClient from './axiosClient';

const customerBookingApi = {
  getTripSeats: (tripId) => axiosClient.get(`/customer/trips/${tripId}/seats`),

  createBooking: (data) => axiosClient.post('/customer/bookings', data),

  createVnpayPayment: (data) => axiosClient.post('/customer/payments/vnpay/create', data),
};

export default customerBookingApi;
