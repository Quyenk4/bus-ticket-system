import axiosClient from './axiosClient';

const driverPortalApi = {
  getTodayTrips: () => {
    return axiosClient.get('/driver-portal/trips/today');
  },

  getUpcomingTrips: () => {
    return axiosClient.get('/driver-portal/trips/upcoming');
  },

  getTripDetail: (tripId) => {
    return axiosClient.get(`/driver-portal/trips/${tripId}`);
  },

  getPassengerManifest: (tripId) => {
    return axiosClient.get(`/driver-portal/trips/${tripId}/passengers`);
  },

  getTripSummary: (tripId) => {
    return axiosClient.get(`/driver-portal/trips/${tripId}/summary`);
  },

  startBoarding: (tripId) => {
    return axiosClient.patch(`/driver-portal/trips/${tripId}/boarding`);
  },

  startRunning: (tripId) => {
    return axiosClient.patch(`/driver-portal/trips/${tripId}/running`);
  },

  completeTrip: (tripId) => {
    return axiosClient.patch(`/driver-portal/trips/${tripId}/completed`);
  }
};

export default driverPortalApi;
