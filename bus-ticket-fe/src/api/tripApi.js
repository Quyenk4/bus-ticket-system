import axiosClient from './axiosClient';

const tripApi = {
  getAllTrips: (params) => {
    return axiosClient.get('/trips', { params });
  },

  getTripById: (id) => {
    return axiosClient.get(`/trips/${id}`);
  },

  createTrip: (data) => {
    return axiosClient.post('/trips', data);
  },

  updateTrip: (id, data) => {
    return axiosClient.put(`/trips/${id}`, data);
  },

  updateTripStatus: (id, status) => {
    return axiosClient.patch(`/trips/${id}/status`, null, {
      params: { status }
    });
  },

  updateTripActive: (id, active) => {
    return axiosClient.patch(`/trips/${id}/active`, null, {
      params: { active }
    });
  },

  getTripSeats: (id) => {
    return axiosClient.get(`/trips/${id}/seats`);
  }
};

export default tripApi;
