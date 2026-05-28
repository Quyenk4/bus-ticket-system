import axiosClient from './axiosClient';

const reportApi = {
  getDashboard: () => {
    return axiosClient.get('/reports/dashboard');
  },
  getRevenueReport: (params) => {
    return axiosClient.get('/reports/revenue', { params });
  },
  getTripReport: (params) => {
    return axiosClient.get('/reports/trips', { params });
  },
  getTicketReport: (params) => {
    return axiosClient.get('/reports/tickets', { params });
  },
  getTopRoutes: (params) => {
    return axiosClient.get('/reports/top-routes', { params });
  }
};

export default reportApi;
