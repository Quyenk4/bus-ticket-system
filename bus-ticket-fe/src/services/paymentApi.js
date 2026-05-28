import axiosClient from '../api/axiosClient';

export const paymentApi = {
  verifyVnpayReturn: (params) => {
    return axiosClient.get('/public/payments/vnpay/return', { params });
  },
};
