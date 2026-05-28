import axiosClient from './axiosClient';

const fareApi = {
  getAllFares: (params) => {
    return axiosClient.get('/fares', { params });
  },

  getFareById: (id) => {
    return axiosClient.get(`/fares/${id}`);
  },

  createFare: (data) => {
    return axiosClient.post('/fares', data);
  },

  updateFare: (id, data) => {
    return axiosClient.put(`/fares/${id}`, data);
  },

  updateFareStatus: (id, active) => {
    return axiosClient.patch(`/fares/${id}/status`, null, {
      params: { active }
    });
  },

  suggestFare: (params) => {
    return axiosClient.get('/fares/suggest', { params });
  }
};

export default fareApi;
