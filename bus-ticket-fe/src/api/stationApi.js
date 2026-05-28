import axiosClient from './axiosClient';

const stationApi = {
  // --- STATIONS ---
  getAllStations: (params) => {
    return axiosClient.get('/stations', { params });
  },

  getStationById: (id) => {
    return axiosClient.get(`/stations/${id}`);
  },

  createStation: (data) => {
    return axiosClient.post('/stations', data);
  },

  updateStation: (id, data) => {
    return axiosClient.put(`/stations/${id}`, data);
  },

  updateStationStatus: (id, status) => {
    const active = status === 'ACTIVE' || status === true;
    return axiosClient.patch(`/stations/${id}/status`, null, {
      params: { active }
    });
  },

  // --- PICKUP POINTS ---
  getPickupPoints: (stationId) => {
    return axiosClient.get(`/stations/${stationId}/pickup-points`);
  },

  createPickupPoint: (stationId, data) => {
    return axiosClient.post(`/stations/${stationId}/pickup-points`, data);
  },

  updatePickupPoint: (id, data) => {
    return axiosClient.put(`/pickup-points/${id}`, data);
  },

  updatePickupPointStatus: (id, status) => {
    const active = status === 'ACTIVE' || status === true;
    return axiosClient.patch(`/pickup-points/${id}/status`, null, {
      params: { active }
    });
  },

  // --- DROPOFF POINTS ---
  getDropoffPoints: (stationId) => {
    return axiosClient.get(`/stations/${stationId}/dropoff-points`);
  },

  createDropoffPoint: (stationId, data) => {
    return axiosClient.post(`/stations/${stationId}/dropoff-points`, data);
  },

  updateDropoffPoint: (id, data) => {
    return axiosClient.put(`/dropoff-points/${id}`, data);
  },

  updateDropoffPointStatus: (id, status) => {
    const active = status === 'ACTIVE' || status === true;
    return axiosClient.patch(`/dropoff-points/${id}/status`, null, {
      params: { active }
    });
  }
};

export default stationApi;
