import axiosClient from './axiosClient';

const busApi = {
  getAllBuses: (params) => {
    return axiosClient.get('/buses', { params });
  },

  getBusById: (id) => {
    return axiosClient.get(`/buses/${id}`);
  },
  
  getBusSeats: (id) => {
    return axiosClient.get(`/buses/${id}/seats`);
  },

  createBus: (data) => {
    return axiosClient.post('/buses', data);
  },

  updateBus: (id, data) => {
    return axiosClient.put(`/buses/${id}`, data);
  },

  updateBusStatus: (id, active) => {
    return axiosClient.patch(`/buses/${id}/status`, null, {
      params: { active }
    });
  },

  changeSeatStatus: (busId, seatId, active) => {
    return axiosClient.patch(`/buses/${busId}/seats/${seatId}/status`, null, {
      params: { active }
    });
  }
};

export default busApi;
