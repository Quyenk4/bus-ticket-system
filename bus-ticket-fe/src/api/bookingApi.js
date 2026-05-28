import axiosClient from './axiosClient';

const bookingApi = {
  getAllBookings: (params) => {
    return axiosClient.get('/bookings', { params });
  },

  getBookingById: (id) => {
    return axiosClient.get(`/bookings/${id}`);
  },

  createBooking: (data) => {
    return axiosClient.post('/bookings', data);
  },

  cancelBooking: (id) => {
    return axiosClient.patch(`/bookings/${id}/cancel`);
  },

  expireBooking: (id) => {
    return axiosClient.patch(`/bookings/${id}/expire`);
  },

  /**
   * @deprecated Use paymentApi.confirmCounterPayment instead after BT-PAYMENT-001-FE
   */
  markPaid: (id) => {
    return axiosClient.patch(`/bookings/${id}/mark-paid`);
  }
};

export default bookingApi;
