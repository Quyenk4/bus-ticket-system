import axiosClient from './axiosClient';

const paymentApi = {
  getAllPayments: (params) => {
    return axiosClient.get('/payments', { params });
  },

  getPaymentById: (id) => {
    return axiosClient.get(`/payments/${id}`);
  },

  getPaymentsByBooking: (bookingId) => {
    return axiosClient.get(`/payments/booking/${bookingId}`);
  },

  confirmCounterPayment: (data) => {
    return axiosClient.post('/payments/counter-confirm', data);
  },

  createVnpayPayment: (data) => {
    return axiosClient.post('/payments/vnpay/create', data);
  }
};

export default paymentApi;
