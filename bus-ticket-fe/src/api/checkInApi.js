import axiosClient from './axiosClient';

const checkInApi = {
  previewByQrPayload: (data) => {
    return axiosClient.post('/check-in/preview', data);
  },

  confirmByQrPayload: (data) => {
    return axiosClient.post('/check-in/confirm', data);
  },

  confirmByTicketCode: (data) => {
    return axiosClient.post('/check-in/confirm-code', data);
  },

  getLogs: (params) => {
    return axiosClient.get('/check-in/logs', { params });
  }
};

export default checkInApi;
