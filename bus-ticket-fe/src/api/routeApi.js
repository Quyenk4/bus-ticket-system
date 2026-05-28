import axiosClient from './axiosClient';

const routeApi = {
  getAllRoutes: (params) => {
    return axiosClient.get('/routes', { params });
  },

  getRouteById: (id) => {
    return axiosClient.get(`/routes/${id}`);
  },

  createRoute: (data) => {
    return axiosClient.post('/routes', data);
  },

  updateRoute: (id, data) => {
    return axiosClient.put(`/routes/${id}`, data);
  },

  updateRouteStatus: (id, active) => {
    return axiosClient.patch(`/routes/${id}/status`, null, {
      params: { active }
    });
  }
};

export default routeApi;
