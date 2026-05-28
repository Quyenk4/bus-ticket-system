import axiosClient from './axiosClient';

const myProfileApi = {
  // Get currently authenticated user profile
  getMyProfile: () => axiosClient.get('/me/profile'),

  // Update own fullName and phone numbers
  updateMyProfile: (data) => axiosClient.put('/me/profile', data),

  // Self-service change own password
  changePassword: (data) => axiosClient.patch('/me/change-password', data)
};

export default myProfileApi;
