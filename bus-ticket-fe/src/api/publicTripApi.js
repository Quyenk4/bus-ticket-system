import axiosClient from './axiosClient';

const publicTripApi = {
  searchTrips(params) {
    return axiosClient.get('/public/trips/search', { params });
  }
};

export default publicTripApi;
