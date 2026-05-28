import axiosClient from './axiosClient';

const driverApi = {
  // Get list of drivers with pagination and filters
  getAllDrivers: (params) => {
    return axiosClient.get('/drivers', { params });
  },

  // Get single driver by ID
  getDriverById: (id) => {
    return axiosClient.get(`/drivers/${id}`);
  },

  // Create new driver
  createDriver: (data) => {
    return axiosClient.post('/drivers', data);
  },

  // Update existing driver
  updateDriver: (id, data) => {
    return axiosClient.put(`/drivers/${id}`, data);
  },

  // Toggle active status (soft delete)
  updateDriverStatus: (id, active) => {
    return axiosClient.patch(`/drivers/${id}/status`, null, {
      params: { active }
    });
  },

  // Toggle availability status
  updateDriverAvailability: (id, available) => {
    return axiosClient.patch(`/drivers/${id}/availability`, null, {
      params: { available }
    });
  }
};

export default driverApi;
